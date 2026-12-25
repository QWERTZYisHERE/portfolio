<script setup lang="ts">
import { projects } from '~/data/projects'

const skills = 'Animation * Programming * Digital Design * '.repeat(4).trimEnd()
const name = 'Senem Arkaz * '.repeat(6).trimEnd()
</script>

<template>
  <div>
    <SiteHeader
      label="Senem Arkaz — Animation, Programming, Digital Design"
      :rows="[
        { text: skills, size: 'small' },
        { text: name, size: 'tall' },
        { text: skills, size: 'small' },
      ]"
    />

    <main class="projects">
      <ProjectSection v-for="(project, i) in projects" :key="project.id" :project="project" :eager="i === 0" />
    </main>

    <footer class="site-footer">© Senem Arkaz</footer>

    <CornerLink to="/about_me">About</CornerLink>
  </div>
</template>
