<script setup lang="ts">
import { computed } from 'vue'
import type { MusicianEndorsement } from '@/models/models'

const props = defineProps<{
  endorsements: MusicianEndorsement[]
  label: string
  emptyLabel: string
}>()

const endorsementsWithDetails = computed(() =>
  props.endorsements.filter((endorsement) => endorsement.name || endorsement.iconUrl),
)
</script>

<template>
  <div class="musician-card-footer">
    <h3 class="musician-card-footer__title">{{ label }}</h3>
    <ul v-if="endorsementsWithDetails.length" class="musician-card-footer__list">
      <li
        v-for="(endorsement, index) in endorsementsWithDetails"
        :key="`${endorsement.name ?? ''}-${endorsement.iconUrl ?? ''}-${index}`"
      >
        <img v-if="endorsement.iconUrl" :src="endorsement.iconUrl" :alt="endorsement.name ?? ''" aria-hidden="true" />
        <span v-if="endorsement.name">{{ endorsement.name }}</span>
      </li>
    </ul>
    <p v-else class="musician-card-footer__empty">{{ emptyLabel }}</p>
  </div>
</template>

<style scoped>
.musician-card-footer {
  width: 100%;
}

.musician-card-footer__title {
  color: var(--color-muted);
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.musician-card-footer__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  padding: 0;
  list-style: none;
}

.musician-card-footer__list li {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.musician-card-footer__list img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.musician-card-footer__empty {
  margin-top: var(--space-xs);
  color: var(--color-muted);
}
</style>
