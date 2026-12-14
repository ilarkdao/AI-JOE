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
                    <SkillType ref="SkillRef" class="agenttype"></SkillType>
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
import { NPopover, createDiscreteApi, NSpin } from "naive-ui"
let { message } = createDiscreteApi(["message"])
// import user from "@/assets/img/user.svg"
// import bot from "@/assets/img/bot.png"
const token = useCookie('token')
const useTitle = useState('useTitle')
// console.log(123, "useTitle", useTitle.value, useTitle.value == null)

useHead({
  title:"技能书"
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

// 切换skill
const SkillRef = ref(null)

const route = useRoute()
const taskId = route.params.taskId
const isFirst = route.params.isFirst

let show = ref(true)
let clickFlag = ref(true)
let prompt = ref(null)

const submit = async() => {	
  let skill = SkillRef.value.defaultSkill 
  //更新skill默认值
  let setSkill = localStorage.getItem(skillTypes)
  if(skill != setSkill){
    localStorage.setItem(skillTypes, skill)
    // console.log(463, "set skill", skill)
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
 
  // 调用专门的skill 
  switch (skill) {
    case "autoskill":
      console.log('autoskill')
      break
    default:
      console.log('其它Skill!')
      prompt.value = `Use this skill '${skill}', ` + prompt.value
      break
  }
  
  let body = JSON.stringify({
      ask: prompt.value,
      taskId: taskId
  })
  let response = await fetchUrlPost(baseUrlPy+'/skills/chat', token.value, body)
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
      const err = await response.text()
      clickFlag.value = false
      clearInterval(loadInterval)  
      loading.textContent = ''
      messageDiv.innerHTML = "Something went wrong"
      message.error("错误！\n"+err, { duration: 3e3 })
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
    // console.log(6222)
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