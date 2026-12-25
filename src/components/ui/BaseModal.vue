<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'

const props = defineProps<{ modelValue: boolean; title: string; subtitle?: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
const panel = ref<HTMLElement>()
let opener: HTMLElement | null = null

const close = () => emit('update:modelValue', false)
const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') close()
  if (event.key !== 'Tab' || !panel.value) return
  const focusable = panel.value.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])')
  if (!focusable.length) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
}

watch(() => props.modelValue, async (open) => {
  if (open) {
    opener = document.activeElement as HTMLElement
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    panel.value?.querySelector<HTMLElement>('button')?.focus()
  } else {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
    opener?.focus()
  }
})
onUnmounted(() => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeydown) })
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="base-modal" role="presentation" @mousedown.self="close">
        <section ref="panel" class="base-modal__panel" role="dialog" aria-modal="true" :aria-label="title">
          <header class="base-modal__header">
            <div class="base-modal__heading">
              <h2>{{ title }}</h2>
              <p v-if="subtitle" class="base-modal__subtitle">{{ subtitle }}</p>
            </div>
            <button type="button" class="base-modal__close" :aria-label="$attrs['aria-close-label'] as string || 'Close'" @click="close">×</button>
          </header>
          <div class="base-modal__body"><slot /></div>
          <footer v-if="$slots.footer" class="base-modal__footer"><slot name="footer" /></footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.base-modal { position: fixed; z-index: 100; inset: 0; display: grid; place-items: center; padding: var(--space-md); background: rgb(0 0 0 / .78); }
.base-modal__panel { width: min(640px, 100%); max-height: 85svh; overflow-y: auto; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface); }
.base-modal__header, .base-modal__footer { display: flex; align-items: center; justify-content: space-between; gap: var(--space-md); padding: var(--space-lg); }
.base-modal__header { border-bottom: 1px solid var(--color-border); }
.base-modal__header h2 { font-size: clamp(1.5rem, 5vw, 2.25rem); }
.base-modal__heading { display: grid; gap: var(--space-xs); }
.base-modal__subtitle { color: var(--color-muted); font-size: 0.75rem; }
.base-modal__close { width: 44px; height: 44px; border: 1px solid var(--color-border); background: transparent; color: var(--color-text); cursor: pointer; }
.base-modal__body { padding: var(--space-lg); }
.modal-enter-active, .modal-leave-active { transition: opacity var(--transition); }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
