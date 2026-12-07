import type { Album } from '@/types/album.types'

export const albums: Album[] = [
  { id: 'demo-01', title: 'Black Iron', year: 2026, cover: '/images/album-black-iron.svg', description: { pl: 'Album demonstracyjny — ciężkie riffy i industrialne tekstury.', en: 'Demonstration album — heavy riffs and industrial textures.' }, streamingLinks: { spotify: 'https://open.spotify.com/', bandcamp: 'https://bandcamp.com/', youtube: 'https://youtube.com/' } },
  { id: 'demo-02', title: 'Foundry', year: 2024, cover: '/images/album-foundry.svg', description: { pl: 'Album demonstracyjny — mechaniczna energia i mroczna melodia.', en: 'Demonstration album — mechanical energy and dark melody.' }, streamingLinks: { spotify: 'https://open.spotify.com/', youtube: 'https://youtube.com/' } },
  { id: 'demo-03', title: 'Nocturne', year: 2022, cover: '/images/album-nocturne.svg', description: { pl: 'Album demonstracyjny — atmosferyczny, surowy i przestrzenny.', en: 'Demonstration album — atmospheric, raw and spacious.' }, streamingLinks: { bandcamp: 'https://bandcamp.com/', youtube: 'https://youtube.com/' } },
]

