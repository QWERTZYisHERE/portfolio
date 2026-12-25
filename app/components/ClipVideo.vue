<script setup lang="ts">
/**
 * A muted, looping clip that only downloads and plays when it should.
 *
 * - `managed`: a parent (the slideshow) decides via `active` when this video
 *   is the current slide and near the viewport.
 * - otherwise the video observes itself and plays while on screen.
 *
 * Every clip has a poster, so the slot paints instantly; `preload="none"`
 * keeps off-screen clips at zero bytes until they are needed.
 */
const props = withDefaults(
  defineProps<{
    src: string
    poster?: string
    managed?: boolean
    active?: boolean
    eager?: boolean
  }>(),
  { poster: undefined, managed: false, active: false, eager: false },
)

const el = ref<HTMLVideoElement | null>(null)
const inView = ref(false)

function tryPlay(video: HTMLVideoElement) {
  const attempt = video.play()
  if (attempt && typeof attempt.catch === 'function') {
    attempt.catch(() => {
      // Safari rejects play() until it has buffered a little; retry once it
      // reports it can play. If the browser blocks autoplay outright the
      // click handler below still lets the visitor start it by hand.
      video.addEventListener('canplay', () => video.play().catch(() => {}), { once: true })
    })
  }
}

function sync() {
  const video = el.value
  if (!video) return
  const shouldPlay = props.managed ? props.active : inView.value
  if (shouldPlay) {
    if (video.paused) tryPlay(video)
  } else if (!video.paused) {
    video.pause()
  }
}

function onClick() {
  const video = el.value
  if (video?.paused) video.play().catch(() => {})
}

watch(() => props.active, sync)

let observer: IntersectionObserver | null = null

onMounted(() => {
  if (props.managed) {
    sync()
    return
  }
  if (!('IntersectionObserver' in window)) {
    inView.value = true
    sync()
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) inView.value = entry.isIntersecting
      sync()
    },
    { rootMargin: '300px 0px' },
  )
  if (el.value) observer.observe(el.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  el.value?.pause()
})
</script>

<template>
  <video
    ref="el"
    class="slide__media"
    :src="src"
    :poster="poster"
    :preload="eager ? 'auto' : 'none'"
    width="1000"
    height="1000"
    muted
    loop
    playsinline
    disablepictureinpicture
    @click="onClick"
  />
</template>
