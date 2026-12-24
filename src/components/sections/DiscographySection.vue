<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import { formatDate } from '@/helpers/helpers'
import type { Album, AlbumLink, DisplayAlbum } from '@/models/models'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseHeader from '@/components/ui/BaseHeader.vue'
import BaseContent from '@/components/ui/BaseContent.vue'
import BaseLink from '@/components/ui/BaseLink.vue'
import BaseParagraph from '@/components/ui/BaseParagraph.vue'

const props = defineProps<{
  albums: Album[]
}>()

const { language, t } = useLanguage()

const displayAlbums = computed<DisplayAlbum[]>(() =>
  props.albums.map((album) => ({
    id: album._id,
    publishedAt: album.publishedAt,
    formattedPublishedAt: formatDate(album.publishedAt),
    title: getAlbumTitle(album),
    songs: getAlbumSongs(album),
    imageUrl: getAlbumImageUrl(album),
    links: getAlbumLinks(album).map((link) => ({
      ...link,
      label: `${t.value.discography.listen} · ${link.type}`,
    })),
  })),
)

function getAlbumTitle(album: Album): string {
  return language.value === 'pl' ? album.titlePl : album.titleEn
}

function getAlbumSongs(album: Album): string[] {
  return language.value === 'pl' ? album.songsPl : album.songsEn
}

function getAlbumImageUrl(album: Album): string | undefined {
  return album.body?.find((image) => typeof image.asset?.url === 'string')?.asset?.url
}

function getAlbumLinks(album: Album): Required<AlbumLink>[] {
  return (album.links ?? []).filter(isDisplayableAlbumLink)
}

function isDisplayableAlbumLink(link: AlbumLink): link is Required<AlbumLink> {
  return typeof link.url === 'string' && link.url.trim() !== '' && link.type !== undefined
}
</script>

<template>
  <section id="discography" class="discography-section scroll-reveal">
    <BaseContainer>
      <BaseHeader :title="t.discography.title" :subtitle="t.discography.subtitle" />
      <p v-if="albums.length === 0" class="discography-section__state" role="status">
        {{ t.discography.emptyMessage }}
      </p>
      <div v-else class="discography-section__grid">
        <BaseContent v-for="album in displayAlbums" :key="album.id" variant="bordered" padding="none">
          <div class="discography-section__card">
            <img
              v-if="album.imageUrl"
              class="discography-section__cover"
              :src="album.imageUrl"
              :alt="album.title"
              loading="lazy"
            >
            <BaseParagraph size="sm" color="muted">
              <time :datetime="album.publishedAt">{{ album.formattedPublishedAt }}</time>
            </BaseParagraph>
            <h3>{{ album.title }}</h3>
            <ul class="discography-section__songs">
              <li v-for="song in album.songs" :key="song">
                {{ song }}
              </li>
            </ul>
            <div class="discography-section__links">
              <BaseLink
                v-for="link in album.links"
                :key="`${link.type}-${link.url}`"
                :href="link.url"
                variant="accent"
                external
              >
                {{ link.label }}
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
.discography-section__state { margin-top: var(--space-xl); color: var(--color-muted); }
.discography-section__grid { display: grid; gap: var(--space-lg); margin-top: var(--space-xl); }
.discography-section__card { display: grid; gap: var(--space-sm); padding: var(--space-lg); }
.discography-section__cover { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: var(--radius-sm); }
.discography-section__songs { display: grid; gap: var(--space-xs); padding-left: var(--space-lg); color: var(--color-muted); }
.discography-section__links { display: flex; flex-wrap: wrap; gap: var(--space-sm) var(--space-md); margin-top: var(--space-sm); }
@media (min-width: 768px) { .discography-section__grid { grid-template-columns: repeat(2,1fr); } }
@media (min-width: 1024px) { .discography-section__grid { grid-template-columns: repeat(3,1fr); } }
</style>
