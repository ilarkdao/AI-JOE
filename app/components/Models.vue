<template>
  <n-space vertical>
    <n-select v-model:value="defaultModel" size="small" :options="options"/>
  </n-space> 
</template>

<script setup>
import { NSpace, NSelect } from "naive-ui"
const options = [
  {
    label: "DeepSeek V4 Flash",
    value: "deepseek-v4-flash",
  },
  {
    label: "DeepSeek V4 Pro",
    value: "deepseek-v4-pro",
  },
  {
    label: "Qwen3 Max",
    value: "qwen3-max",
  },
  {
    label: "xAI Grok 4.3",
    value: "x-ai/grok-4.3",
  },
  {
    label: "OpenAI GPT-5.5",
    value: "gpt-5.5",
  },
  {
    label: "OpenAI GPT-5.4 Mini",
    value: "gpt-5.4-mini",
  }]

const defaultModel = ref("deepseek-v4-flash")
if(process.client){
  // console.log("111, llms", llms)
  let setModel = localStorage.getItem(llms)
  if(setModel != "undefined"){
    defaultModel.value = setModel
  }
}  

defineExpose({
  defaultModel
})
</script>
