<template>
  <n-space vertical>
    <n-select v-model:value="defaultImage" size="small" :options="options"/>
  </n-space> 
</template>

<script setup>
import { NSpace, NSelect } from "naive-ui"

const options = [
  {
    label: "千问图像 2.1 Pro",
    value: "qwenimg"
  },
  {
    label: "Stable Diffusion XL 1.0",
    value: "stable"
  }]

const defaultImage = ref("qwenimg")
if(process.client){
  // console.log("111, agentTypes", agentTypes)
  let setImage = localStorage.getItem(imageType)
  if(setImage){
    defaultImage.value = setImage
  }
}  

defineExpose({
  defaultImage
})
</script>
