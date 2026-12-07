<script setup lang="ts">
withDefaults(defineProps<{ maxWidth?: string; padding?: boolean }>(), { maxWidth: '1200px', padding: true })
</script>

<template>
  <div :class="['base-container', { 'base-container--padding': padding }]" :style="{ '--container-max': maxWidth }"><slot /></div>
</template>

<style scoped>
.base-container { width: 100%; max-width: var(--container-max); margin-inline: auto; }
.base-container--padding { padding-inline: var(--space-md); }
@media (min-width: 768px) { .base-container--padding { padding-inline: var(--space-xl); } }
</style>
