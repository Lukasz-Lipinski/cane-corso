<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import { useFetchGigs } from '@/composables/useFetchGigs'
import { formatDate } from '@/helpers/helpers'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseHeader from '@/components/ui/BaseHeader.vue'
import BaseToggler from '@/components/ui/BaseToggler.vue'
import BaseLink from '@/components/ui/BaseLink.vue'
import BaseParagraph from '@/components/ui/BaseParagraph.vue'

const { t } = useLanguage()
const { data, error, loading } = useFetchGigs()
const gigs = computed(() => data.value ?? [])
</script>

<template>
  <section id="concerts" class="concerts-section scroll-reveal">
    <BaseContainer>
      <BaseHeader :title="t.concerts.title" :subtitle="t.concerts.subtitle" />
      <p v-if="loading" class="concerts-section__state" role="status">
        {{ t.concerts.loadingMessage }}
      </p>
      <p v-else-if="error" class="concerts-section__state" role="alert">
        {{ t.concerts.errorMessage }} {{ error.message }}
      </p>
      <p v-else-if="gigs.length === 0" class="concerts-section__state" role="status">
        {{ t.concerts.emptyMessage }}
      </p>
      <div v-else class="concerts-section__list">
        <BaseToggler v-for="gig in gigs" :key="gig._id">
          <template #trigger>
            <span class="concerts-section__summary">
              <time :datetime="gig.date">{{ formatDate(gig.date) }}</time>
              <strong>{{ gig.city }}</strong>
              <span>{{ gig.location }} · {{ gig.country }}</span>
            </span>
          </template>
          <template #default>
            <div class="concerts-section__details">
              <BaseParagraph size="sm" color="muted">{{ gig.description }}</BaseParagraph>
              <BaseLink v-if="gig.ticketUrl" :href="gig.ticketUrl" variant="accent" external>
                {{ t.concerts.tickets }}
              </BaseLink>
            </div>
          </template>
        </BaseToggler>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.concerts-section { padding-block: var(--space-3xl); background: #0d0d0e; }
.concerts-section__state { margin-top: var(--space-xl); color: var(--color-muted); }
.concerts-section__list { display: grid; }
.concerts-section__summary { flex: 1; display: grid; grid-template-columns: 110px 1fr; gap: var(--space-xs) var(--space-md); }
.concerts-section__summary time { color: var(--color-muted); }
.concerts-section__summary span { grid-column: 1 / -1; color: var(--color-muted); }
.concerts-section__details { display: grid; gap: var(--space-md); }
@media (min-width: 768px) { .concerts-section__summary { grid-template-columns: 160px 180px 1fr; align-items: center; } .concerts-section__summary span { grid-column: auto; } .concerts-section__details { grid-template-columns: 1fr auto; align-items: center; } }
</style>
