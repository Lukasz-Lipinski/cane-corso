<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{ variant?: 'primary' | 'secondary' | 'outline'; size?: 'sm' | 'md' | 'lg'; disabled?: boolean; type?: 'button' | 'submit' | 'reset' }>(), {
  variant: 'primary', size: 'md', disabled: false, type: 'button',
})

defineEmits<{ click: [event: MouseEvent] }>()
const classes = computed(() => ['base-button', `base-button--${props.variant}`, `base-button--${props.size}`])
</script>

<template>
  <button :class="classes" :disabled="disabled" :type="type" @click="$emit('click', $event)">
    <slot />
  </button>
</template>

<style scoped>
.base-button { display: inline-flex; min-height: 44px; align-items: center; justify-content: center; border: 1px solid transparent; border-radius: var(--radius-sm); cursor: pointer; font-family: var(--font-heading); font-weight: 700; letter-spacing: .12em; text-transform: uppercase; transition: var(--transition); }
.base-button--sm { padding: 8px 12px; font-size: .75rem; }
.base-button--md { padding: 12px 20px; font-size: .875rem; }
.base-button--lg { padding: 16px 28px; font-size: 1rem; }
.base-button--primary { background: var(--color-accent); color: #fff; }
.base-button--primary:hover { background: var(--color-accent-hover); }
.base-button--secondary { background: var(--color-surface-hover); color: var(--color-text); }
.base-button--outline { border-color: var(--color-border); background: transparent; color: var(--color-text); }
.base-button--outline:hover { border-color: var(--color-accent); }
.base-button:active { transform: translateY(1px); }
.base-button:disabled { cursor: not-allowed; opacity: .5; }
</style>
