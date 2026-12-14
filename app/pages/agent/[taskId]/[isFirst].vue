<template>
<main class="main-content">
    <div class="loadcenter" v-if="show"><n-spin size="large" /></div>

    <!-- 聊天滚动区域 -->
    <div id="chat_container" class="markdown"></div>

    <!-- 底部固定输入框 -->
    <div class="input-area-wrapper">
        <div class="input-card">
            <textarea class="input-placeholder" rows="3" 
                      :placeholder="$t('startTask')"  
                      v-model="prompt" :disabled='clickFlag'
                      @keydown.enter="handleEnterEvent"
            ></textarea>
            <div class="input-actions">
                <div class="tool-icons">
                    <!-- 切换模型 -->
                    <AgentType ref="AgentRef" class="agenttype"></AgentType>
                    <!-- <span class="tool-icon">➕</span>
                    <span class="tool-icon">🌐</span>
                    <span class="tool-icon">💡</span>
                    <span class="tool-icon">🎨</span> -->
                </div>
                <div class="agentbutton">
                    <button class="send-btn" :title="$t('submit')" @click="submit" :disabled='clickFlag'>
                      <img src="@/assets/img/send.svg" h-7 alt="send" />
                    </button>
                </div>
            </div>
        </div>
    </div>
</main>
</template>

<script setup>
import { renderHtml } from '@comark/html'
import { NButton, createDiscreteApi, NSpin } from "naive-ui"
let { message } = createDiscreteApi(["message"])
// import user from "@/assets/img/user.svg"
// import bot from "@/assets/img/bot.png"
const token = useCookie('token')
const useTitle = useState('useTitle')
// console.log(123, "useTitle", useTitle.value)

useHead({
  title:"智能助手"
})

const loadingStripe = (uniqueId) => {
    return (
        `<span style='font-size: 25px;color: #191970;' id=${uniqueId}></span>`
    )
}

const chatStripe = (isAi, value, uniqueId) => {
  return (
    `
      <div class="wrapper ${isAi && 'ai'}">
          <div class="chat">
              <div class="message" id=${uniqueId}>${value} </div>
          </div>
      </div>
    `
  )
}

// 复制按键
const copyButton = (text) => {
  return (
   `<div class="copyButton">
      <button data-copy-id="${text}" title="${$t('copy')}">
        <div class="i-mdi-content-copy" />
      </button>
    </div>`
  )
}

// 切换agent
const AgentRef = ref(null)

const route = useRoute()
// console.log(256, "task route", route)
const taskId = route.params.taskId
const isFirst = route.params.isFirst

let show = ref(true)
let clickFlag = ref(true)
let prompt = ref(null)

let content = `可以，但先提醒一句：**失眠的原因很多**

下面是一些中医常用于“安神助眠”的中药/方药方向：

## 常见中药
### 1）酸枣仁
- **用途**：养心安神，常用于入睡困难、多梦易醒、心烦。
- **特点**：比较常见，很多安神类中成药里都有。
- **注意**：可能有轻微嗜睡；孕期、慢病用药者先咨询医生。

---

## 基本命令和操作


### 2）柏子仁
- **用途**：养心安神、润燥，适合心悸、健忘、睡不安稳。
- **注意**：偏滋润，**容易腹泻/便溏**的人要慎用。

### 3）远志
- **用途**：宁心安神、化痰开窍，适合健忘、心神不宁、痰多胸闷的人。
- **注意**：有些人会胃部不适，胃弱者慎用。

### 4）夜交藤
- **用途**：养血安神，适合失眠、肢体酸麻、夜间烦躁。
- **特点**：相对平和，常用于长期睡不好的人。

### 5）茯神
- **用途**：健脾宁心安神，适合焦虑、心悸、睡不踏实。
- **特点**：比单纯安神更偏“脾虚、思虑多”的情况。

### 6）合欢皮 / 合欢花
- **用途**：解郁安神，适合情绪郁闷、压力大、胸闷叹气导致的失眠。
- **特点**：偏“情志”型失眠常见。

---

## 常见中成药/方剂方向
不同证型对应不同方子，常见有：

- **酸枣仁汤**：偏“血虚/阴虚”型失眠，睡不着、心烦、口干。
- **归脾汤**：心脾两虚，常见于思虑过度、疲倦、健忘、梦多。
- **天王补心丹**：阴虚火旺，心烦、口干、盗汗、睡眠浅。
- **安神补脑液**：偏神经衰弱、疲劳、记忆力差、睡眠浅。
- **朱砂安神丸**：心火亢盛、烦躁失眠（但含朱砂，**不建议自行长期使用**）。
- **加味逍遥丸/逍遥丸**：情绪郁结、烦躁、经期前后失眠等。
`


const submit = async() => {	
  let agent = AgentRef.value.defaultAgent
  //更新agent默认值
  let setAgent = localStorage.getItem(agentTypes)
  if(agent != setAgent){
    localStorage.setItem(agentTypes, agent)
  }

  if(prompt.value == null){
    message.error("文本不能为空！", { duration: 5e3 })
    return
  }
  clickFlag.value = true

  // user's chatstripe
  let chatContainer = document.querySelector('#chat_container')
  chatContainer.innerHTML += chatStripe(false, prompt.value)
  
  //bot's chatstripe
  const uniqueId = generateUniqueId()
  chatContainer.innerHTML += chatStripe(true, " ", uniqueId)

  //loading
  const uniqueIdX = generateUniqueId()
  chatContainer.innerHTML += loadingStripe(uniqueIdX)
 
  //ai message
  const messageDiv = document.getElementById(uniqueId)
  messageDiv.innerHTML = ""

  const loading = document.getElementById(uniqueIdX)
  loading.textContent = ''
  let loadInterval = setInterval(() => {
      // Update the text content of the loading indicator
      loading.textContent += '...'
        
      // If the loading indicator has reached 15 dots, reset it
      if (loading.textContent === '...............') {
          loading.textContent = '...'
      }
  }, 300)
  
  // to focus scroll to the bottom
  chatContainer.scrollTop = chatContainer.scrollHeight

  let body = JSON.stringify({
      ask: prompt.value,
      taskId: taskId
  })
   let response
  // 不同的agent对应不同的路由：
  switch (agent) {
    case "assistant":
      console.log('assistant')
      response = await fetchUrlPost(baseUrlPy+'/assistant/chat', token.value, body)
      break
    case "deepresearch":
      console.log('deepresearch')
      response = await fetchUrlPost(baseUrlPy+'/deepresearch/chat', token.value, body)
      break
    default:
      console.log('请选择正确的Agent!')
      message.error("请选择正确的Agent!", { duration: 3e3 })
      return
  }
  
  //清除输入框 textarea input 
  prompt.value = null
  
  if (response.ok) {
    // —— 累积区 ——
    let rawText = ''          // 累积的全部原始 markdown
    let renderTimer = null    // 渲染节流
    let lastSafeLength = 0    // 上次安全渲染到的长度
   
    /** 节流渲染：避免每个 chunk 都触发一次完整解析 */
    function scheduleRender() {
      if (renderTimer) return
      renderTimer = setTimeout(async () => {
        renderTimer = null
        messageDiv.innerHTML = await renderPipeline(rawText)
        chatContainer.scrollTop = chatContainer.scrollHeight
      }, 300) // 0.3s 节流
    }

    /**  处理推流，主要处理函数 */
    let decoder = new TextDecoder()  //文本编译

    const reader = response.body.getReader()
    while (true) {
      const { value, done } = await reader.read()

      if (done) {
        // console.log(126, "is done! 传输完成！")
        clickFlag.value = false
        clearInterval(loadInterval)
        loading.textContent = ''
        if (renderTimer) { 
          clearTimeout(renderTimer) 
          renderTimer = null 
        }
        messageDiv.innerHTML = await renderPipeline(rawText)  // 最终完整渲染

        // add copy button
        chatContainer.innerHTML += copyButton(rawText)
        // 父容器一次绑定
        chatContainer.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-copy-id]')
          if (btn) {
            copyText(btn.dataset.copyId)
          }
        })
        chatContainer.scrollTop = chatContainer.scrollHeight

        break
      }

      let text = decoder.decode(value, { stream: true })
      // console.log(123, "text", text)
      rawText += text       // 关键：累积而不是直接 innerHTML +=
      scheduleRender()
    }

  } else {
      const err = await response.json()
      console.log(4589, "err", err)
      clickFlag.value = false
      clearInterval(loadInterval)  
      loading.textContent = ''
      messageDiv.innerHTML = "Something went wrong"
      message.error("Error  \n"+err.error, { duration: 3e3 })
  } 
}

const copyText = (text) => {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      console.log("Text copied to clipboard")
    })
    .catch((error) => {
      console.error("Failed to copy text: ", error)
    })
}

// 监听回车事件
const handleEnterEvent = (e) => {
    if (e.key === "Enter" && prompt.value) {
       e.preventDefault() // 阻止换行
       submit()
    }
}

onMounted(async() => {
  // 判断是否首次进入，首次则直接提交，不是，就先查找历史并装填
  // console.log(236, "taskId", taskId, "isfirst", isFirst) 
  if(isFirst == 1 && useTitle.value != null) {
    show.value = false
    prompt.value = useTitle.value
    submit()
  } else {
    //查找历史并装填
    // console.log(3222)
    const response = await fetchUrlGet(baseUrlPy+'/taskhistory/gethistory?taskId='+taskId, token.value)
    show.value = false
    clickFlag.value = false
    if (response.ok){
      const chats = await response.json()
      // console.log(569, "chats", chats)
      let chatContainer = document.querySelector('#chat_container')
      for(let i = 0; i < chats.length; i++){
        if(chats[i].type == "human") {
          // 人的提问
          chatContainer.innerHTML += chatStripe(false, chats[i].data.content)
        }  else if (chats[i].type == "ai") {
          //bot's chatstripe
          const uniqueId = generateUniqueId()
          const textX = extractFinalText(chats[i].data.content)
          const htmlx = await renderPipeline(textX)
          chatContainer.innerHTML += chatStripe(true, htmlx, uniqueId)
        }
      }
    } else {
      console.log(444, "没有数据！")
      message.error("没有数据！", { duration: 3e3 })
    }
  }
})

</script>