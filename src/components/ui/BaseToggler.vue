<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{ defaultOpen?: boolean }>(), { defaultOpen: false })
const open = ref(props.defaultOpen)
const toggle = () => { open.value = !open.value }
</script>

<template>
  <div class="base-toggler">
    <button type="button" class="base-toggler__trigger" :aria-expanded="open" @click="toggle">
      <slot name="trigger" :open="open" :toggle="toggle" />
      <span aria-hidden="true">{{ open ? '−' : '+' }}</span>
    </button>
    <Transition name="toggler">
      <div v-if="open" class="base-toggler__content"><slot :open="open" /></div>
    </Transition>
  </div>
</template>

<style scoped>
.base-toggler { border-block: 1px solid var(--color-border); }
.base-toggler__trigger { width: 100%; min-height: 44px; display: flex; align-items: center; justify-content: space-between; gap: var(--space-md); border: 0; background: transparent; color: var(--color-text); cursor: pointer; text-align: left; }
.base-toggler__content { overflow: hidden; padding: 0 var(--space-md) var(--space-lg); }
.toggler-enter-active, .toggler-leave-active { transition: opacity var(--transition), transform var(--transition); }
.toggler-enter-from, .toggler-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
