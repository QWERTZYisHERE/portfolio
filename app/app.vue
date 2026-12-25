<script setup lang="ts">
const { active } = useActiveSlideshow()

// Left/right arrows drive whichever slideshow was last hovered or touched.
function onKeydown(e: KeyboardEvent) {
  if (!active.value) return
  if (e.key === 'ArrowLeft') active.value.prev()
  else if (e.key === 'ArrowRight') active.value.next()
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <NuxtPage />
</template>
