<script setup lang="ts">
defineProps<{
  to: string
  side?: 'left' | 'right'
}>()
</script>

<template>
  <NuxtLink :to="to" class="corner-link" :class="{ 'corner-link--left': side === 'left' }">
    <slot />
  </NuxtLink>
</template>
