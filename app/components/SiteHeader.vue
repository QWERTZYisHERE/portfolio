<script setup lang="ts">
defineProps<{
  rows: Array<{ text: string; size: 'small' | 'tall' }>
  /** Visually hidden heading for assistive tech (the marquee is decorative). */
  label: string
}>()
</script>

<template>
  <header class="site-header">
    <h1 class="sr-only">{{ label }}</h1>
    <Marquee v-for="(row, i) in rows" :key="i" :text="row.text" :size="row.size" />
  </header>
</template>
