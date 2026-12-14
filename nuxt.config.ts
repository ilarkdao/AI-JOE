// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      titleTemplate: "%s - AI·Joe",
      title: "AI·Joe, 好帮手",
      charset: "utf-8",
      htmlAttrs: {
          lang: "zh-cn"
      },
      meta: [
          { name: "description", content: "AI·Joe, 以用户为中心、基于任务驱动和Agents编排的智能助手设计。" },
          { name: "keywords", content: "AI·Joe, 辅助工作流, 人工智能,技能书, Agents, Skills, Assistants,  DeepAgents, LangChain, LangGraph, Nuxt" },
          { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ]
    }
  },
  modules: ['@unocss/nuxt', '@nuxtjs/i18n'],
  css: [
    '~/assets/style.css', 
    '~/assets/chat.css', 
    '~/assets/markdown.css', 
    '~/assets/content.css', 
  ],
  i18n: {
    defaultLocale: 'zh',
    strategy: 'no_prefix',
    locales: [
      { code: 'en', name: 'English', file: 'en.json' },
      { code: 'zh', name: 'Chinese', file: 'zh.json' }
    ]
  },
  build: { transpile: ['naive-ui', "vueuc"] },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false }
})
