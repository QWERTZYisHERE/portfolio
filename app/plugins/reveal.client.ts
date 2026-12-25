/**
 * First-paint gate. The CSS keeps <body> at opacity 0 while <html> carries
 * `data-js` but not `data-loaded`; the inline head script already set
 * `data-loaded` if this tab has visited the site before. Otherwise we wait for
 * the self-hosted fonts and the window load event, capped at 2.5 s so a slow
 * asset can never leave the page blank, then fade the page in once.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const root = document.documentElement
  if (root.hasAttribute('data-loaded')) return

  let done = false
  const reveal = () => {
    if (done) return
    done = true
    root.setAttribute('data-loaded', '')
    try {
      sessionStorage.setItem('siteVisited', '1')
    } catch {
      /* private mode: fade in on every load, which is fine */
    }
  }

  nuxtApp.hook('app:mounted', () => {
    const fonts = document.fonts?.ready ?? Promise.resolve()
    const loaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }))
    const cap = new Promise<void>((resolve) => setTimeout(resolve, 2500))

    Promise.race([Promise.all([fonts, loaded]), cap]).then(() => {
      requestAnimationFrame(reveal)
    })
  })
})
