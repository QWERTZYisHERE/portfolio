import { shallowRef } from 'vue'

export interface SlideshowControls {
  prev: () => void
  next: () => void
}

/**
 * The slideshow the arrow keys should drive: whichever one was most recently
 * hovered or touched, falling back to the first one that registers.
 */
const active = shallowRef<SlideshowControls | null>(null)

export function useActiveSlideshow() {
  return {
    active,
    setActive(controls: SlideshowControls) {
      active.value = controls
    },
    registerFallback(controls: SlideshowControls) {
      if (!active.value) active.value = controls
    },
    release(controls: SlideshowControls) {
      if (active.value === controls) active.value = null
    },
  }
}
