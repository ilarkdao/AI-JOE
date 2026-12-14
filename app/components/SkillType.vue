<template>
  <n-space vertical>
    <n-select v-model:value="defaultSkill" size="small" :options=skillOptions />
  </n-space> 
</template>

<script setup>
import { NSpace, NSelect } from "naive-ui"

const skillOptions = [
  {
    label: $t('automatic'), 
    value: "autoskill"
  },
  {
    label: $t('frontendDesign'), 
    value: "frontend-design"
  },
  {
    label: $t('xiaohongshu'), 
    value: "xiaohongshu"
  },
  {
    label: $t('marketingAssistant'), 
    value: "lead-research-assistant" 
  },
  {
    label: $t('skillCreator'),
    value: "skill-creator"
  },
  {
    label: $t('themeFactory'),
    value: "theme-factory"
  }]

const defaultSkill = ref("autoskill")
if(process.client){
  console.log("1223, skillTypes", skillTypes)
  let setSkill = localStorage.getItem(skillTypes)
    console.log(11256, "setSkill", setSkill)

  if(setSkill){
    console.log(256, "setSkill", setSkill)
    defaultSkill.value = setSkill
  }
}  

defineExpose({
  defaultSkill
})
</script>
