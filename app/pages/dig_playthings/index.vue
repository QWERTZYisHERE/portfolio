<script setup lang="ts">
import { playthings, posterFor } from '~/data/projects'

useHead({ title: 'Digital Playthings' })

const ticker = 'Digital Playthings '.repeat(6).trimEnd()
</script>

<template>
  <div>
    <SiteHeader label="Digital Playthings" :rows="[{ text: ticker, size: 'tall' }]" />

    <main class="playthings">
      <ClipVideo v-for="src in playthings" :key="src" class="playthings__clip" :src="src" :poster="posterFor(src)" />
    </main>

    <CornerLink to="/" side="left">Main Page</CornerLink>
  </div>
</template>

<style scoped>
.playthings {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 20px 20px 100px;
}

@media (max-width: 600px) {
  .playthings {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
