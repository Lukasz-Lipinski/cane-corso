export interface StreamingLinks {
  spotify?: string
  bandcamp?: string
  youtube?: string
}

export interface Album {
  id: string
  title: string
  year: number
  cover: string
  description: Record<'pl' | 'en', string>
  streamingLinks: StreamingLinks
}

