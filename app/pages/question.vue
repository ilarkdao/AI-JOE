<template>
<div class="main-wrapper">
  <!-- 页面内容 -->
  <main class="content-container">
    <!-- 标题区 -->
    <div class="page-header">
      <h1 class="page-title">简介</h1>
      <p class="page-desc">AI·Joe, 以用户为中心、基于任务驱动和Agents编排的智能助手设计。
       开箱即用，对具体的应用场景和参数都做了调优。在不断升级的过程中，将迎来更加智能化的未来。</p>
    </div>

    <div class="page-header">
      <h1 class="page-title">智能助手</h1>
      <p class="page-desc">基于DeepAgents开发，集成了大模型、网络搜索、爬虫、代码解释器和沙箱等功能，擅长解决一些复杂的任务。
        </p>
    </div>

    <div class="page-header">
      <h1 class="page-title">技能书</h1>
      <p class="page-desc">技能(Skills)把模型本身做不了的事包装成标准化接口，比如查资料、调用工具、读写文件、发请求、调用业务流程，Agent 直接按协议调用，不用重复写逻辑。
        技能(Skills) 是 Agent 拓展的工具、方法和流程，是可复用的解决方法。Skills 本质是Agent的「工作手册」。
        </p>
    </div>

    <div class="page-header">
      <h1 class="page-title">积分制度</h1>
      <p class="page-desc">AI·Joe的消耗都用积分进行计算，采用预付费机制，用多少花多少。每个新用户都会赠送800的体验分，用完即需充值。具体参看
        <nuxt-link to="/user/price"  text-orange-900>
            价格表
       </nuxt-link>
      </p>
    </div>

    <div class="page-header">
      <h1 class="page-title">记忆 / 上下文语境</h1>
      <p class="page-desc">AI·Joe拥有记忆功能，会记住每个点的上下文语境，这使得Agent更有智能。
     这样做的好处是优化了用户体验和增强了交互性，但缺点是会有重复的系统提示词注入以致损耗token。
     </p>
    </div>

    <div class="page-header">
      <h1 class="page-title">响应式设计</h1>
      <p class="page-desc">电脑端和手机端都做了适配，打开即用！</p>
    </div>

    <div class="page-header">
      <h1 class="page-title">联系</h1>
      <p>官网:  <a target="_blank" href="https://ilark.io">https://ilark.io</a></p> 
      <p>文档:  <a target="_blank" href="https://doc.ilark.io">https://doc.ilark.io</a></p> 
      <p>Github: <a target="_blank" href="https://github.com/ilarkdao">https://github.com/ilarkdao</a></p>  
      <p>Discord:  <a target="_blank" href="https://discord.gg/p9KTdmVrfb">https://discord.gg/p9KTdmVrfb</a></p> 
      <p>Medium:  <a target="_blank" href="https://medium.com/@ilark_dao">https://medium.com/@ilark_dao</a></p>
      <p>X: <a target="_blank" href="https://twitter.com/ilark_dao">@ilark_dao</a></p>
      <p>Gmail:  larkio2021@gmail.com  </p>
      <p>AI工具集:  <a target="_blank" href="https://github.com/lemooljiang/Awesome-AI">Awesome AI</a></p>

    </div>


  </main>
</div>
</template>
<script setup>
useHead({
  title:"简介"
})
</script>

