<script setup lang="ts">
defineProps<{ open: boolean }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <div v-if="open" class="the-mobile-menu" role="dialog" aria-modal="true">
    <slot />
  </div>
</template>
