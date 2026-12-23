import type { ComputedRef, Ref } from 'vue'

export type AlbumLinkType = 'youtube' | 'spotify' | 'apple-music' | 'instagram'

export interface AlbumLink {
  url?: string
  type?: AlbumLinkType
}

export interface AlbumImage {
  asset?: {
    url?: string
  }
}

export interface Album {
  _id: string
  titlePl: string
  titleEn: string
  songsPl: string[]
  songsEn: string[]
  links?: AlbumLink[]
  publishedAt: string
  body?: AlbumImage[]
}

export interface DisplayAlbumLink {
  url: string
  type: AlbumLinkType
  label: string
}

export interface DisplayAlbum {
  id: string
  publishedAt: string
  formattedPublishedAt: string
  title: string
  songs: string[]
  links: DisplayAlbumLink[]
  imageUrl?: string
}

export interface FetchAlbumsError {
  message: string
  statusCode: string
}

export interface FetchAlbumsState {
  loading: ComputedRef<boolean>
  data: Ref<Album[] | null>
  error: Ref<FetchAlbumsError | null>
}
