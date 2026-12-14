<template>
<main class="main-content">
  <!-- Central Hero/Chat Area -->
  <section class="chat-container">
    <h1 class="welcome-title">
      {{ $t('slogan')}}
    </h1>

    <div class="input-box-wrapper">
      <div class="input-carda">
        <textarea class="chat-input" rows="2" 
                  :placeholder="$t('startTask')" 
                  v-model="prompt" :disabled='clickFlag'
                  @keydown.enter="handleEnterEvent"
        ></textarea>
        
        <div class="input-actions">
          <div class="tool-icons">
            <!-- 切换agent -->
            <AgentType ref="AgentRef" class="agenttype"></AgentType>
            <!-- <button class="icon-btn" title="添加附件">➕</button>
            <button class="icon-btn" title="网络搜索">🌐</button>
            <button class="icon-btn" title="深度思考">🧠</button>
            <button class="icon-btn" title="提示词">💡</button> -->
          </div>
          
          <div class="agentbutton"> 
            <button class="send-btn" :title="$t('submit')" @click="submit" :disabled='clickFlag'>
              <img src="@/assets/img/send.svg" h-7 alt="send" />
            </button>
          </div>

        </div>
      </div>
    </div>
  </section>
</main>
</template>
 
<script setup>
import { NButton } from 'naive-ui'
import { createDiscreteApi } from "naive-ui"
let { message } = createDiscreteApi(["message"])

const prompt = ref(null)
const token = useCookie('token')
const useTitle = useState('useTitle')
const clickFlag = ref(false)

// 切换agent
const AgentRef = ref(null)


const submit = async() => {
  if(!token.value){
    message.error("您尚未登录， 呜呜~~", { duration: 3e3 })
    return
  }
  if(prompt.value == null){
    message.error("文本不能为空！", { duration: 3e3 })
    return
  }

  const title = prompt.value.substring(0, 10)
  const taskId = crypto.randomUUID()
  clickFlag.value = true
  useTitle.value = prompt.value
  console.log(236, "taskId:", taskId, title) //14bc502b-3d63-45cf-9d52-e8a692392d8a

  let agent = AgentRef.value.defaultAgent 
  //更新agent默认值
  let setAgent = localStorage.getItem(agentTypes)
  if(agent != setAgent){
    localStorage.setItem(agentTypes, agent)
    // console.log(263, "set agent", agent)
  }
  
  let body = {
    taskId: taskId,
    title: title,
    type: "agent"
  }
  let { data,  error } = await postHttp('/taskapi/createtask', body, token.value)
  if(error.value) {
    message.error("失败！\n"+error.value, { duration: 3e3 })
    clickFlag.value = false
    return
  }
   
  let isFirst = 1  //是否首次进入，1 - 2
  navigateTo({ path: '/agent/'+taskId+'/'+isFirst})
}

// 监听回车事件
const handleEnterEvent = (e) => {
    if (e.key === "Enter" && prompt.value) {
      //  console.log(5689, e.key, prompt.value)
       e.preventDefault() // 阻止换行
        submit()
    }
}
</script>