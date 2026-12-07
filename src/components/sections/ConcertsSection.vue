<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'
import { concerts } from '@/data/concerts'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseHeader from '@/components/ui/BaseHeader.vue'
import BaseToggler from '@/components/ui/BaseToggler.vue'
import BaseLink from '@/components/ui/BaseLink.vue'
import BaseParagraph from '@/components/ui/BaseParagraph.vue'

const { language, t } = useLanguage()
const formatDate = (date: string) => new Intl.DateTimeFormat(language.value, { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${date}T12:00:00`))
</script>

<template>
  <section id="concerts" class="concerts-section">
    <BaseContainer>
      <BaseHeader :title="t.concerts.title" :subtitle="t.concerts.subtitle" />
      <p class="concerts-section__demo">{{ t.concerts.demoLabel }}</p>
      <div class="concerts-section__list">
        <BaseToggler v-for="concert in concerts" :key="concert.id">
          <template #trigger>
            <span class="concerts-section__summary">
              <time :datetime="concert.date">{{ formatDate(concert.date) }}</time>
              <strong>{{ concert.city[language] }}</strong>
              <span>{{ concert.venue[language] }} · {{ concert.country[language] }}</span>
            </span>
          </template>
          <template #default>
            <div class="concerts-section__details">
              <BaseParagraph size="sm" color="muted">{{ concert.description[language] }}</BaseParagraph>
              <BaseLink :href="concert.ticketUrl" variant="accent">{{ t.concerts.tickets }}</BaseLink>
            </div>
          </template>
        </BaseToggler>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.concerts-section { padding-block: var(--space-3xl); background: #0d0d0e; }
.concerts-section__demo { margin: var(--space-md) 0 var(--space-xl); color: var(--color-accent-hover); font-size: .75rem; letter-spacing: .12em; text-transform: uppercase; }
.concerts-section__list { display: grid; }
.concerts-section__summary { flex: 1; display: grid; grid-template-columns: 110px 1fr; gap: var(--space-xs) var(--space-md); }
.concerts-section__summary time { color: var(--color-muted); }
.concerts-section__summary span { grid-column: 1 / -1; color: var(--color-muted); }
.concerts-section__details { display: grid; gap: var(--space-md); }
@media (min-width: 768px) { .concerts-section__summary { grid-template-columns: 160px 180px 1fr; align-items: center; } .concerts-section__summary span { grid-column: auto; } .concerts-section__details { grid-template-columns: 1fr auto; align-items: center; } }
</style>
