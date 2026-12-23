<script setup lang="ts">
import bandLogo from '@/assets/images/band/czarne - transparent.png'

defineProps<{
  loading: boolean
}>()
</script>

<template>
  <div v-if="loading" class="loading-spinner" role="status" aria-label="Ładowanie Cane Corso">
    <div class="loading-spinner__content">
      <img class="loading-spinner__logo" :src="bandLogo" alt="" />
      <span class="loading-spinner__indicator" aria-hidden="true"></span>
    </div>
  </div>
</template>

<style scoped>
.loading-spinner {
  position: fixed;
  z-index: 1000;
  inset: 0;
  display: grid;
  place-items: center;
  background: var(--color-bg);
}

.loading-spinner__content {
  display: grid;
  justify-items: center;
  gap: var(--space-lg);
}

.loading-spinner__logo {
  width: min(64vw, 280px);
  max-height: 180px;
  object-fit: contain;
}

.loading-spinner__indicator {
  width: 40px;
  aspect-ratio: 1;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: loading-spinner-rotate 800ms linear infinite;
}

@keyframes loading-spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loading-spinner__indicator {
    animation-duration: 2s;
  }
}
</style>
