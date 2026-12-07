<script setup lang="ts">
import bandLogo from '@/assets/images/band/białe - transparent.png'

defineProps<{
  number: string
  name: string
  role: string
}>()
</script>

<template>
  <article class="musician-card">
    <h4 class="musician-card__name">{{ name }}</h4>
    <p class="musician-card__role">{{ role }}</p>
    <img class="musician-card__mark" :src="bandLogo" alt="Cane Corso" aria-hidden="true" />
  </article>
</template>

<style scoped>
.musician-card {
  position: relative;
  min-height: 142px;
  display: grid;
  align-content: end;
  gap: var(--space-xs);
  overflow: hidden;
  padding: var(--space-md);
  background: var(--color-surface);
}

.musician-card__name {
  position: relative;
  z-index: 1;
  font-size: clamp(1.05rem, 3vw, 1.4rem);
}

.musician-card__role {
  position: relative;
  z-index: 1;
  color: var(--color-muted);
  font-size: 0.75rem;
}

.musician-card__mark {
  position: absolute;
  top: 0;
  right: 0;
  width: 45%;
  height: 100%;
  object-fit: contain;
  opacity: 0.08;
}

@media (min-width: 768px) {
  .musician-card { min-height: 168px; padding: var(--space-lg); }
}
</style>