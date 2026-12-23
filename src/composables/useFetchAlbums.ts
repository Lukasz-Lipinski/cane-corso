import { createClient } from '@sanity/client'
import { computed, ref } from 'vue'
import { albumsQuery } from '@/config/config'
import { toFetchAlbumsError } from '@/helpers/helpers'
import type { Album, FetchAlbumsError, FetchAlbumsState } from '@/models/models'

export function useFetchAlbums(): FetchAlbumsState {
  const data = ref<Album[] | null>(null)
  const error = ref<FetchAlbumsError | null>(null)
  const loading = computed(() => data.value === null && error.value === null)
  const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
  const dataset = import.meta.env.VITE_SANITY_DATASET

  if (!projectId || !dataset) {
    error.value = toFetchAlbumsError(
      new Error('Missing VITE_SANITY_PROJECT_ID or VITE_SANITY_DATASET environment variable.'),
    )
    return { loading, data, error }
  }

  const fetchAlbums = async (): Promise<void> => {
    try {
      const client = createClient({
        projectId,
        dataset,
        apiVersion: '2021-10-21',
        useCdn: true,
      })

      data.value = await client.fetch<Album[]>(albumsQuery)
    } catch (fetchError: unknown) {
      error.value = toFetchAlbumsError(fetchError)
    }
  }

  fetchAlbums()

  return { loading, data, error }
}
