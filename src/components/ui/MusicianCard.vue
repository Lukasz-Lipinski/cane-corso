<script setup lang="ts">
import { computed, ref } from 'vue'
import bandLogo from '@/assets/images/band/białe - transparent.png'
import BaseModal from '@/components/ui/BaseModal.vue'
import MusicianCardFooter from '@/components/ui/MusicianCardFooter.vue'
import type { Language } from '@/types/common.types'
import type { Musician } from '@/models/models'

const props = defineProps<{
  musician: Musician
  language: Language
  unknownName: string
  endorsementLabel: string
  noEndorsementsLabel: string
}>()

const role = computed(() =>
  props.language === 'pl' ? props.musician.rolePl : props.musician.roleEn,
)
const bio = computed(() =>
  props.language === 'pl' ? props.musician.bioPl : props.musician.bioEn,
)
const displayName = computed(() => props.musician.name ?? props.unknownName)
const isOpen = ref(false)
const openModal = () => {
  isOpen.value = true
}
</script>

<template>
  <article class="musician-card">
    <button
      class="musician-card__trigger"
      type="button"
      :class="{ 'musician-card__trigger--open': isOpen }"
      :aria-label="displayName"
      aria-haspopup="dialog"
      @click.stop="openModal"
    >
      <h4 class="musician-card__name">{{ displayName }}</h4>
      <p v-if="role" class="musician-card__role">{{ role }}</p>
      <img class="musician-card__mark" :src="bandLogo" alt="Cane Corso" aria-hidden="true" />
    </button>
    <BaseModal v-model="isOpen" :title="displayName" :subtitle="role ?? undefined">
      <p v-if="bio" class="musician-card__bio">{{ bio }}</p>
      <template #footer>
        <MusicianCardFooter
          :endorsements="musician.endorsements"
          :label="endorsementLabel"
          :empty-label="noEndorsementsLabel"
        />
      </template>
    </BaseModal>
  </article>
</template>

<style scoped>
.musician-card {
  min-width: 0;
  background: var(--color-surface);
}

.musician-card__trigger {
  position: relative;
  width: 100%;
  min-height: 142px;
  display: grid;
  align-content: end;
  gap: var(--space-xs);
  overflow: hidden;
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.musician-card__trigger::after {
  position: absolute;
  inset: 0;
  border: 1px solid var(--color-accent-hover);
  content: '';
  pointer-events: none;
  clip-path: inset(0 0 100% 0);
  transition:
    clip-path 100ms linear,
    border-color 100ms linear;
}

.musician-card__trigger:hover::after {
  clip-path: inset(0);
  transition-duration: 500ms;
}

.musician-card__trigger:active::after,
.musician-card__trigger.musician-card__trigger--open::after {
  border-color: var(--color-accent);
  clip-path: inset(0);
}

.musician-card__trigger:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.musician-card__name {
  position: relative;
  z-index: 1;
  font-size: clamp(1.05rem, 3vw, 1.4rem);
}

.musician-card__role {
  position: relative;
  z-index: 1;
  color: var(--color-muted);
  font-size: 0.75rem;
}

.musician-card__mark {
  position: absolute;
  top: 0;
  right: 0;
  width: 45%;
  height: 100%;
  object-fit: contain;
  opacity: 0.08;
}

.musician-card__bio {
  line-height: 1.7;
}

@media (min-width: 768px) {
  .musician-card__trigger { min-height: 168px; padding: var(--space-lg); }
}
</style>