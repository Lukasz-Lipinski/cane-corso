<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import { albums } from '@/data/albums'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseHeader from '@/components/ui/BaseHeader.vue'
import BaseContent from '@/components/ui/BaseContent.vue'
import BaseLink from '@/components/ui/BaseLink.vue'
import BaseParagraph from '@/components/ui/BaseParagraph.vue'

const { language, t } = useLanguage()
const streamingEntries = computed(() =>
  albums.map((album) => [
    album.id,
    Object.entries(album.streamingLinks).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
  ] as const),
)
</script>

<template>
  <section id="discography" class="discography-section">
    <BaseContainer>
      <BaseHeader :title="t.discography.title" :subtitle="t.discography.subtitle" />
      <p class="discography-section__demo">{{ t.discography.demoLabel }}</p>
      <div class="discography-section__grid">
        <BaseContent v-for="album in albums" :key="album.id" variant="bordered" padding="none">
          <template #image>
            <img class="discography-section__cover" :src="album.cover" :alt="`${album.title} — ${album.year}`" loading="lazy" />
          </template>
          <div class="discography-section__card">
            <p class="discography-section__year">{{ album.year }}</p>
            <h3>{{ album.title }}</h3>
            <BaseParagraph size="sm" color="muted">{{ album.description[language] }}</BaseParagraph>
            <div class="discography-section__links">
              <BaseLink
                v-for="entry in streamingEntries.find(([id]) => id === album.id)?.[1] ?? []"
                :key="entry[0]"
                :href="entry[1]"
                variant="accent"
                external
              >
                {{ t.discography.listen }} · {{ entry[0] }}
              </BaseLink>
            </div>
          </div>
        </BaseContent>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.discography-section { padding-block: var(--space-3xl); }
.discography-section__demo { margin-top: var(--space-md); color: var(--color-accent-hover); font-size: .75rem; letter-spacing: .12em; text-transform: uppercase; }
.discography-section__grid { display: grid; gap: var(--space-lg); margin-top: var(--space-xl); }
.discography-section__cover { width: 100%; aspect-ratio: 1; object-fit: cover; }
.discography-section__card { display: grid; gap: var(--space-sm); padding: var(--space-lg); }
.discography-section__year { color: var(--color-muted); }
.discography-section__links { display: flex; flex-wrap: wrap; gap: var(--space-sm) var(--space-md); margin-top: var(--space-sm); }
@media (min-width: 768px) { .discography-section__grid { grid-template-columns: repeat(2,1fr); } }
@media (min-width: 1024px) { .discography-section__grid { grid-template-columns: repeat(3,1fr); } }
</style>
