import type { ComputedRef, Ref } from 'vue'

export interface MusicianEndorsement {
  name?: string | null
  iconUrl?: string | null
}

export interface Musician {
  _id: string
  name?: string | null
  rolePl?: string | null
  roleEn?: string | null
  bioPl?: string | null
  bioEn?: string | null
  endorsements: MusicianEndorsement[]
}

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

export interface Gig {
  _id: string
  date: string
  city: string
  location: string
  country: string
  description: string
  ticketUrl?: string
}

export interface News {
  _id: string
  publishedAt: string
  link: string
  title: string
  description: string
  body: unknown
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

export type FetchError = FetchAlbumsError

export interface FetchAlbumsState {
  loading: ComputedRef<boolean>
  data: Ref<Album[] | null>
  error: Ref<FetchAlbumsError | null>
}

export interface FetchGigsState {
  loading: ComputedRef<boolean>
  data: Ref<Gig[] | null>
  error: Ref<FetchError | null>
}

export interface FetchMusiciansState {
  loading: ComputedRef<boolean>
  data: Ref<Musician[] | null>
  error: Ref<FetchError | null>
}

export interface FetchNewsState {
  loading: ComputedRef<boolean>
  data: Ref<News[] | null>
  error: Ref<FetchError | null>
}
