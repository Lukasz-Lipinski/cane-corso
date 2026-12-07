<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'default' | 'bordered' | 'transparent'; padding?: 'none' | 'sm' | 'md' | 'lg' }>(), { variant: 'default', padding: 'md' })
</script>

<template>
  <article :class="['base-content', `base-content--${variant}`, `base-content--padding-${padding}`]">
    <slot name="image" />
    <div class="base-content__body"><slot /></div>
    <footer v-if="$slots.footer" class="base-content__footer"><slot name="footer" /></footer>
  </article>
</template>

<style scoped>
.base-content { height: 100%; overflow: hidden; background: var(--color-surface); border-radius: var(--radius-md); }
.base-content--bordered { border: 1px solid var(--color-border); }
.base-content--transparent { background: transparent; }
.base-content--padding-sm { padding: var(--space-sm); }
.base-content--padding-md { padding: var(--space-lg); }
.base-content--padding-lg { padding: var(--space-xl); }
.base-content--padding-none { padding: 0; }
.base-content__body { display: grid; gap: var(--space-md); }
.base-content__footer { margin-top: var(--space-lg); }
</style>
