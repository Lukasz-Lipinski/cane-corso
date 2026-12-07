<script setup lang="ts">
withDefaults(defineProps<{ size?: 'sm' | 'md' | 'lg'; color?: 'default' | 'muted'; align?: 'left' | 'center' | 'right' }>(), { size: 'md', color: 'default', align: 'left' })
</script>

<template>
  <p :class="['base-paragraph', `base-paragraph--${size}`, `base-paragraph--${color}`, `base-paragraph--${align}`]"><slot /></p>
</template>

<style scoped>
.base-paragraph { margin: 0; }
.base-paragraph--sm { font-size: clamp(.875rem, 2vw, 1rem); }
.base-paragraph--md { font-size: clamp(1rem, 2.5vw, 1.125rem); }
.base-paragraph--lg { font-size: clamp(1.125rem, 3vw, 1.35rem); }
.base-paragraph--muted { color: var(--color-muted); }
.base-paragraph--center { text-align: center; }
.base-paragraph--right { text-align: right; }
</style>
