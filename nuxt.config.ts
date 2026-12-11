const SITE_URL = process.env.NUXT_PUBLIC_SITE_URL ?? 'https://unsaid-liard.vercel.app'
const OG_DESCRIPTION = '1日1枚の名画をじっくり見て、400字で描写する。AIが講評し、提出したあとにだけ模範文がひらく。'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  modules: ['@nuxtjs/supabase'],
  css: ['~/assets/css/main.css'],

  // SUPABASE_URL / SUPABASE_KEY / SUPABASE_SERVICE_KEY は環境変数から読まれる
  supabase: {
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      exclude: [],
    },
  },

  // NUXT_ANTHROPIC_API_KEY などで上書きされる（サーバー側だけで使う秘密値）
  runtimeConfig: {
    anthropicApiKey: '',
    anthropicModel: 'claude-sonnet-5-5',
    cronSecret: process.env.CRON_SECRET ?? '',
  },

  app: {
    head: {
      title: 'Unsaid',
      htmlAttrs: { lang: 'ja' },
      // リンクカード（OGP）。ログインしなくても取得できる固定画像を使う
      meta: [
        { name: 'description', content: OG_DESCRIPTION },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Unsaid' },
        { property: 'og:title', content: 'Unsaid — 1日1枚の絵を、言葉にする。' },
        { property: 'og:description', content: OG_DESCRIPTION },
        { property: 'og:url', content: SITE_URL },
        { property: 'og:image', content: `${SITE_URL}/og.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;600&display=swap',
        },
      ],
    },
  },
})
