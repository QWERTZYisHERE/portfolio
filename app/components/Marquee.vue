<script setup lang="ts">
/**
 * Infinite horizontal ticker. The text is rendered twice inside a
 * `width: max-content` track and the track animates from 0 to -50%, so the
 * loop point lands exactly on the start of the second copy. The duration is
 * derived from the measured width (same px/s for every row, whatever its
 * font size) and only measured once the real webfont is in, so a late font
 * swap can't leave the loop with a stale speed.
 */
const props = withDefaults(
  defineProps<{
    text: string
    size?: 'small' | 'tall'
    pixelsPerSecond?: number
  }>(),
  { size: 'small', pixelsPerSecond: 130 },
)

const track = ref<HTMLElement | null>(null)
const running = ref(false)
const duration = ref('30s')

onMounted(async () => {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  try {
    await document.fonts?.ready
  } catch {
    /* fall through and measure anyway */
  }
  const el = track.value
  if (!el) return
  const oneCopy = el.scrollWidth / 2
  if (oneCopy > 0) {
    duration.value = `${(oneCopy / props.pixelsPerSecond).toFixed(3)}s`
    running.value = true
  }
})
</script>

<template>
  <div class="marquee" :class="`marquee--${size}`" aria-hidden="true">
    <div
      ref="track"
      class="marquee__track"
      :class="{ 'is-running': running }"
      :style="{ '--marquee-duration': duration }"
    >
      <span class="marquee__copy">{{ text }}</span>
      <span class="marquee__copy">{{ text }}</span>
    </div>
  </div>
</template>
