import { onBeforeUnmount, onMounted, type Ref } from 'vue'

let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
  )
  return observer
}

/** Adds `.is-visible` to the element the first time it scrolls into view. */
export function useReveal(el: Ref<HTMLElement | null>) {
  onMounted(() => {
    const node = el.value
    if (!node) return
    if (!('IntersectionObserver' in window)) {
      node.classList.add('is-visible')
      return
    }
    getObserver().observe(node)
  })
  onBeforeUnmount(() => {
    if (el.value) observer?.unobserve(el.value)
  })
}
