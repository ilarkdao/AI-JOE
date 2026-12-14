<template>
<div class="main-wrapper">
  <main class="content-container">
    <NuxtPage /> 
  </main>
</div>
</template>

<script setup>
// import { NDrawer, NDrawerContent, NGrid, NGridItem } from "naive-ui"
definePageMeta({
    layout:"usertem",
    middleware:["auth"]
})

useHead({
  title:"用户中心"
})

</script>
