import { renderHtml } from '@comark/html'
import { createHighlighterCore } from 'shiki/core'
import { createOnigurumaEngine } from 'shiki/engine/oniguruma'

/**  markdown解析  */
/**
* 保护性截断：把末尾可能"半截"的 markdown 结构留给下一段
* 返回可安全渲染的文本长度
*/
const getSafeLength = (text) => {
  const tail = text.slice(-200)  // 只检查末尾 200 字符，够覆盖围栏/表格/强调

  // 1. 未闭合的代码围栏 ```：找到最后一个 ``` 之后都不渲染
  const fenceIdx = tail.lastIndexOf('```')
  if (fenceIdx !== -1) {
    // 统计该围栏之前 tail 中围栏数量的奇偶，奇数 = 未闭合
    const before = tail.slice(0, fenceIdx)
    const count = (before.match(/```/g) || []).length
    if (count % 2 === 0) {
      return text.length - (tail.length - fenceIdx)
    }
  }

  // 2. 未闭合的行内代码 `（奇数个反引号）
  const backticks = (tail.match(/(?<!`)`(?!`)/g) || []).length
  if (backticks % 2 === 1) {
    const idx = tail.lastIndexOf('`')
    return text.length - (tail.length - idx)
  }

  // 3. 未闭合的表格行（| ... | 结尾没有换行，可能行还没收齐）
  const lastNl = text.lastIndexOf('\n')
  const lastLine = text.slice(lastNl + 1)
  if (lastLine.includes('|') && /^\s*\|?.*\|?\s*$/.test(lastLine) && !lastLine.endsWith('\n')) {
    // 表格行通常以 | 结尾才完整；先保守不渲染末行
    if (!lastLine.trimEnd().endsWith('|')) {
      return lastNl + 1
    }
  }

  return text.length
}


const escapeHtml = (str) => {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}


/** 代码高亮  */ 
// ————————————————————————————————
// 1. 创建按需加载的高亮器（比全量 shiki 小很多）
// ————————————————————————————————
const highlighter = await createHighlighterCore({
  engine: createOnigurumaEngine(import('shiki/wasm')),
  themes: [import('@shikijs/themes/github-light-default')],
  // 语言：只打包你用到的
  langs: [
    import('@shikijs/langs/javascript'),
    import('@shikijs/langs/typescript'),
    import('@shikijs/langs/python'),
    import('@shikijs/langs/go'),
    import('@shikijs/langs/rust'),
    import('@shikijs/langs/java'),
    import('@shikijs/langs/c'),
    import('@shikijs/langs/ruby'),
    import('@shikijs/langs/php'),
    import('@shikijs/langs/solidity'),
    import('@shikijs/langs/dockerfile'),
    import('@shikijs/langs/sql'),
    import('@shikijs/langs/json'),
    import('@shikijs/langs/bash'),
    import('@shikijs/langs/markdown'),
    import('@shikijs/langs/css'),
    import('@shikijs/langs/html'),
  ],
})

/** 高亮一段代码，未知语言回退为纯文本，结果带缓存 */
const highlightCache = new Map()
async function highlightCode(code, lang) {
  const key = lang + '�' + code
  if (highlightCache.has(key)) return highlightCache.get(key)

  const loaded = highlighter.getLoadedLanguages()
  let html
  try {
    if (lang && loaded.includes(lang)) {
      html = highlighter.codeToHtml(code, {
        lang,
        theme: 'github-light-default',
      })
    } else {
      html = `<pre><code>${escapeHtml(code)}</code></pre>`
    }
  } catch {
    html = `<pre><code>${escapeHtml(code)}</code></pre>`
  }
  highlightCache.set(key, html)
  return html
}

// ————————————————————————————————
// 2. 抽取已闭合的代码块 → 占位符
// ————————————————————————————————
const CODE_BLOCK_RE = /```([\w+-]*)\n?([\s\S]*?)```/g

/**
 * 把 rawText 中"已闭合"的围栏代码块替换为占位符
 * 返回 { md, blocks: [{ placeholder, lang, code }] }
 * 未闭合的尾巴保持原样（由保护性截断逻辑兜底）
 */
function extractCodeBlocks(text) {
  const blocks = []
  const md = text.replace(CODE_BLOCK_RE, (match, lang, code) => {
    const placeholder = `�CODE_BLOCK_${blocks.length}�`
    blocks.push({ placeholder, lang: lang.trim(), code })
    return placeholder
  })
  return { md, blocks }
}

// ————————————————————————————————
// 3. 完整的"渲染 + 高亮"流水线
// ————————————————————————————————
export const renderPipeline = async (text) => {
  // 3.1 保护性截断（同上一版，避免半截结构）
  const safeLen = getSafeLength(text)
  const safe = text.slice(0, safeLen)
  const tail = text.slice(safeLen)

  // 3.2 抽出已闭合代码块
  const { md, blocks } = extractCodeBlocks(safe)

  // 3.3 comark 只解析 markdown 骨架（占位符不会被转义，但要做点防护）
  const skeleton = await renderHtml(
    md.replace(/�CODE_BLOCK_(\d+)�/g, 'CODEBLOCK$1PLACEHOLDER') // 用合法文本占位
  )

  // 3.4 高亮所有代码块（有缓存，增量推流时只高亮新增的）
  const highlighted = await Promise.all(
    blocks.map(b => highlightCode(b.code, b.lang))
  )

  // 3.5 回填高亮 HTML（占位符在 comark 输出中仍是纯文本，直接替换）
  let html = skeleton
  blocks.forEach((b, i) => {
    html = html.replace(`CODEBLOCK${i}PLACEHOLDER`, highlighted[i])
  })

  // 3.6 未渲染的尾巴以纯文本追加，避免内容跳变
  return html + escapeHtml(tail)
}
