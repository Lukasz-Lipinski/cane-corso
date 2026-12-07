<script setup lang="ts">
withDefaults(defineProps<{ href: string; variant?: 'default' | 'accent'; external?: boolean }>(), { variant: 'default', external: false })
</script>

<template>
  <a :href="href" :class="['base-link', `base-link--${variant}`]" :target="external ? '_blank' : undefined" :rel="external ? 'noopener noreferrer' : undefined"><slot /></a>
</template>

<style scoped>
.base-link { display: inline-flex; min-height: 44px; align-items: center; border-bottom: 1px solid var(--color-border); text-decoration: none; transition: var(--transition); }
.base-link--accent { color: var(--color-accent-hover); border-bottom-color: var(--color-accent); }
.base-link:hover { border-bottom-color: currentColor; opacity: .85; }
</style>
