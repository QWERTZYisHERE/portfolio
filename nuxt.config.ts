// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Fully pre-rendered static site: `nuxt generate` writes plain HTML into
  // .output/public, which GitHub Pages serves from the custom domain.
  ssr: true,
  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: ['/', '/about_me', '/dig_playthings'],
    },
  },

  modules: ['@nuxt/fonts'],

  // Self-host the two Google fonts so there is no third-party round-trip and
  // the marquee can be measured against the real font on first paint.
  fonts: {
    families: [
      { name: 'VT323', provider: 'google', weights: [400], styles: ['normal'], global: true },
      { name: 'Tomorrow', provider: 'google', weights: [400, 500], styles: ['normal'], global: true },
    ],
    defaults: {
      preload: { subsets: ['latin'] },
      subsets: ['latin', 'latin-ext'],
    },
  },

  css: ['~/assets/css/main.css'],

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: (title) => (title ? `${title} · Senem Arkaz` : "Senem's Portfolio"),
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#000000' },
        { property: 'og:description', content: 'Portfolio from Senem Arkaz' },
        { name: 'description', content: 'Portfolio from Senem Arkaz: animation, programming and digital design.' },
      ],
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }],
      script: [
        {
          // Runs before first paint. `data-js` lets the CSS hold the body at
          // opacity 0 only when JS is available (no-JS visitors see the page
          // immediately), and `data-loaded` skips the fade-in entirely when
          // this tab has already been on the site, so moving between pages
          // never replays the intro.
          innerHTML:
            "(function(){var d=document.documentElement;d.setAttribute('data-js','');try{if(sessionStorage.getItem('siteVisited'))d.setAttribute('data-loaded','')}catch(e){}})();",
          tagPosition: 'head',
        },
      ],
    },
  },
})
