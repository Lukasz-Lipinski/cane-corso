<script setup lang="ts">
withDefaults(defineProps<{ title: string; subtitle?: string; align?: 'left' | 'center' }>(), { subtitle: '', align: 'left' })
</script>

<template>
  <header :class="['base-header', `base-header--${align}`]">
    <h2 class="base-header__title">{{ title }}</h2>
    <p v-if="subtitle" class="base-header__subtitle">{{ subtitle }}</p>
    <div class="base-header__slot"><slot /></div>
  </header>
</template>

<style scoped>
.base-header { display: grid; gap: var(--space-sm); }
.base-header--center { text-align: center; }
.base-header__subtitle { max-width: 640px; color: var(--color-muted); font-size: clamp(1rem, 2.5vw, 1.25rem); }
.base-header--center .base-header__subtitle { margin-inline: auto; }
</style>
