<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{
  project: Project
  eager?: boolean
}>()

const el = ref<HTMLElement | null>(null)
useReveal(el)
</script>

<template>
  <section :id="project.id" ref="el" class="project reveal">
    <h2 class="project__title">{{ project.title }}</h2>

    <Slideshow class="project__media" :slides="project.slides" :eager="eager" />

    <div class="project__body">
      <!-- eslint-disable-next-line vue/no-v-html -- trusted content from app/data/projects.ts -->
      <p class="project__desc" v-html="project.description" />
      <ul class="project__meta">
        <li v-for="row in project.meta" :key="row.label">
          <span class="meta-label">{{ row.label }}:</span>
          <template v-for="(item, i) in row.items" :key="item.text">
            {{ ' ' }}<a v-if="item.href" :href="item.href" target="_blank" rel="noopener">{{ item.text }}</a>
            <template v-else>{{ item.text }}</template>
            <template v-if="i < row.items.length - 1">,</template>
          </template>
        </li>
      </ul>
    </div>
  </section>
</template>
