<script setup lang="ts">
useHead({ title: 'About me' })

const ticker = 'About me '.repeat(10).trimEnd()
</script>

<template>
  <div class="about">
    <SiteHeader label="About me" :rows="[{ text: ticker, size: 'tall' }]" />

    <main class="about__layout">
      <img
        class="about__photo"
        src="/pictures/profile.jpeg"
        alt="Portrait of Senem Arkaz"
        width="508"
        height="508"
        decoding="async"
      />

      <div class="about__body">
        <p class="project__desc">
          Based in Switzerland, I am a passionate digital designer and developer with a strong focus on web
          development and game design.
        </p>
        <p class="project__desc">
          I practice a user-centered design approach, ensuring that every project I work on is not only visually
          appealing but also intuitive and user-friendly. My expertise spans across various domains, including
          digital design, interaction design, web development, and motion design.
          <br />
          If you have any questions or would like to get in touch, feel free to email me
          <a href="mailto:arkazsenem@gmail.com">here</a>.
        </p>
        <ul class="project__meta about__services">
          <li>Services:</li>
          <li>Digital Design</li>
          <li>Interaction Design</li>
          <li>Web Development</li>
          <li>Motion Design</li>
        </ul>
      </div>
    </main>

    <CornerLink to="/" side="left">Main Page</CornerLink>
  </div>
</template>

<style scoped>
.about__layout {
  display: flex;
  align-items: flex-start;
  gap: clamp(16px, 3vw, 48px);
  padding: 40px var(--gutter) 120px;
}

.about__photo {
  flex: 1 1 0;
  min-width: 0;
  max-width: 490px;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.about__body {
  flex: 2 1 0;
  min-width: 0;
  font-family: var(--font-body);
}

.about__services {
  margin-top: 8px;
}

@media (max-width: 1200px) {
  .about__layout {
    flex-direction: column;
    gap: 24px;
  }

  .about__photo {
    width: 70%;
    max-width: 420px;
  }

  .about__body {
    width: 100%;
  }
}

@media (max-width: 600px) {
  .about__layout {
    padding: 24px 40px 120px;
  }

  .about__photo {
    width: 100%;
  }
}
</style>
