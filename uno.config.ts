// uno.config.ts
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetWebFonts,
  presetWind3,
  transformerDirectives,
  transformerVariantGroup
} from 'unocss'

  
export default defineConfig({
  content: {
    filesystem: [
      'pages/**/*.vue',
      'components/**/*.vue',
      'layouts/**/*.vue',
      'composables/**/*.js',
    ]
  },
  // 可选：per-module 模式，部分 HMR 异常场景改善
  mode: 'per-module',
  rules: [
    //
  ],
  shortcuts: {
   
  },
  theme: {
    colors: {
      // ...
    }
  },
  presets: [
    presetWind3(),
    presetAttributify(),
    presetIcons(),
    presetTypography(),
    presetWebFonts({
      fonts: {
        // ...
      },
    }),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ]
})