<template>
  <n-space vertical>
    <n-select v-model:value="defaultAgent" size="small" :options="options"/>
  </n-space> 
</template>

<script setup>
import { NSpace, NSelect } from "naive-ui"
const options = [
  {
    label: $t('assistant'),  
    value: "assistant",
  },
  {
    label: $t('deepResearch'),
    value: "deepresearch",
  }]

const defaultAgent = ref("assistant")
if(process.client){
  // console.log("111, agentTypes", agentTypes)
  let setAgent = localStorage.getItem(agentTypes)
  if(setAgent){
    defaultAgent.value = setAgent
  }
}  

defineExpose({
  defaultAgent
})
</script>
