<template>
<main class="image-content"> 
    <div v-for="(item, index) in messages" :key="index">
      <div v-if="item.role == 'human'" class="wrapper chat message">
        {{ item.content }}
      </div>
      <div v-else class="imagebox">
        <div v-for="(item2, index2) in item.content" :key="index2" class="ai-img">
           <n-image
              height="300"
              :src="item2"
              rounded-4
              alt="ai joe"
            />
        </div>
      </div>
    </div>

    <div class="loadtop" v-if="show"><n-spin size="large" /></div>

    <h1 class="welcome-title" m-auto v-if="welcomeFlag" > 
      {{ $t('imageSlogan')}}
    </h1>

    <!-- 底部固定输入框 -->
    <div class="input-area-wrapper">
        <div class="input-card">
            <textarea class="input-placeholder" rows="3" 
                      :placeholder="$t('imagePrompt')"
                      v-model="prompt" :disabled='clickFlag'
                      @keydown.enter="handleEnterEvent"
            ></textarea>
            <div class="input-actions">
                <div class="tool-icons">
                    <!-- 切换模型 -->
                    <ImageType ref="ImageRef" class="agenttype"></ImageType>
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
import { NButton, NImage, createDiscreteApi, NSpin } from "naive-ui"
let { message } = createDiscreteApi(["message"])

const token = useCookie('token')

useHead({
  title:"图像生成"
})

const welcomeFlag = ref(true)
const messages = ref(null)
let temp = []

// 切换图片模型
const ImageRef = ref(null)

let show = ref(false)
let clickFlag = ref(false)
let prompt = ref(null)
let img_url = ref(null)
let img_before = ref(null)


const submit = async() => {	
  if(!token.value){
    message.error("您尚未登录， 呜呜~~", { duration: 3e3 })
    return
  }
  if(prompt.value == null){
    message.error("文本不能为空！", { duration: 5e3 })
    return
  }
  welcomeFlag.value = false
  //更新imageModel默认值
  let imgmodel = ImageRef.value.defaultImage
  let setImage = localStorage.getItem(imageType)
  if(imgmodel != setImage){
    localStorage.setItem(imageType, imgmodel)
  } 
  show.value = true
  clickFlag.value = true

  let human = {
    "role": "human",
    "content": prompt.value
  }
  temp.push(human)
  messages.value = temp

  let body = {
    imgmodel: imgmodel,
    num: 2,
    prompt: prompt.value
  }
  let { data,  error } = await postHttp('/imageapi', body, token.value)
  show.value = false
  clickFlag.value = false
  //清除输入框 textarea input 
  prompt.value = null
  if(error.value) {
    message.error("失败！\n"+error.value, { duration: 3e3 })
    return
  }
  if(data.value){
    let imgs = data.value.imgurl

    let ai = {
      "role": "ai",
      "content": imgs
    }
    temp.push(ai)
    messages.value = temp   
  }
}

// 监听回车事件
const handleEnterEvent = (e) => {
    if (e.key === "Enter" && prompt.value) {
       console.log(5689, e.key, prompt.value)
       e.preventDefault() // 阻止换行
        submit()
    }
}

</script>