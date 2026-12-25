<script setup lang="ts">
import type { Slide } from '~/data/projects'
import { posterFor } from '~/data/projects'

const props = withDefaults(
  defineProps<{
    slides: Slide[]
    /** First slide starts buffering immediately (for the project above the fold). */
    eager?: boolean
  }>(),
  { eager: false },
)

const root = ref<HTMLElement | null>(null)
const rail = ref<HTMLElement | null>(null)
const index = ref(0)
const nearViewport = ref(false)
const total = computed(() => props.slides.length)
const hasMany = computed(() => total.value > 1)

function go(n: number) {
  index.value = ((n % total.value) + total.value) % total.value
}
const controls = { prev: () => go(index.value - 1), next: () => go(index.value + 1) }

const { setActive, registerFallback, release } = useActiveSlideshow()

// Swipe (pointer events so mouse drag and touch behave the same). A short tap
// doubles as a manual play button for browsers that refuse autoplay.
let startX: number | null = null
function onPointerDown(e: PointerEvent) {
  startX = e.clientX
  rail.value?.setPointerCapture(e.pointerId)
  setActive(controls)
}
function onPointerUp(e: PointerEvent) {
  if (startX === null) return
  const dx = e.clientX - startX
  startX = null
  if (hasMany.value && Math.abs(dx) > 40) {
    go(dx < 0 ? index.value + 1 : index.value - 1)
    return
  }
  const video = rail.value?.querySelectorAll('video')[index.value]
  if (video?.paused) video.play().catch(() => {})
}
function onPointerCancel() {
  startX = null
}

let observer: IntersectionObserver | null = null
onMounted(() => {
  registerFallback(controls)
  if (!('IntersectionObserver' in window)) {
    nearViewport.value = true
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) nearViewport.value = entry.isIntersecting
    },
    { rootMargin: '300px 0px' },
  )
  if (root.value) observer.observe(root.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  release(controls)
})
</script>

<template>
  <div ref="root" class="slideshow" @pointerenter="setActive(controls)">
    <div class="slideshow__viewport">
      <div
        ref="rail"
        class="slideshow__rail"
        :style="{ transform: `translate3d(-${index * 100}%, 0, 0)` }"
        @pointerdown="onPointerDown"
        @pointerup="onPointerUp"
        @pointercancel="onPointerCancel"
      >
        <figure
          v-for="(slide, i) in slides"
          :key="slide.src"
          class="slide"
          :aria-hidden="i !== index"
        >
          <span v-if="hasMany" class="slide__count">{{ i + 1 }} / {{ total }}</span>
          <ClipVideo
            v-if="slide.type === 'video'"
            :src="slide.src"
            :poster="posterFor(slide.src)"
            managed
            :active="i === index && nearViewport"
            :eager="eager && i === 0"
          />
          <img
            v-else
            class="slide__media"
            :src="slide.src"
            :alt="slide.alt"
            width="1000"
            height="1000"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
          <figcaption class="slide__caption">{{ slide.caption || ' ' }}</figcaption>
        </figure>
      </div>
    </div>

    <template v-if="hasMany">
      <button class="slideshow__nav slideshow__nav--prev" type="button" aria-label="Previous slide" @click="controls.prev">
        &#10094;
      </button>
      <button class="slideshow__nav slideshow__nav--next" type="button" aria-label="Next slide" @click="controls.next">
        &#10095;
      </button>
    </template>
  </div>
</template>
