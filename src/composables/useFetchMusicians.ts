import { createClient } from '@sanity/client'
import { computed, ref } from 'vue'
import { musiciansQuery } from '@/config/config'
import { toFetchError } from '@/helpers/helpers'
import type { FetchError, FetchMusiciansState, Musician } from '@/models/models'

export function useFetchMusicians(): FetchMusiciansState {
  const data = ref<Musician[] | null>(null)
  const error = ref<FetchError | null>(null)
  const loading = computed(() => data.value === null && error.value === null)
  const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
  const dataset = import.meta.env.VITE_SANITY_DATASET

  if (!projectId || !dataset) {
    error.value = toFetchError(
      new Error('Missing VITE_SANITY_PROJECT_ID or VITE_SANITY_DATASET environment variable.'),
    )
    return { loading, data, error }
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: '2021-10-21',
    useCdn: true,
  })

  const fetchMusicians = async (): Promise<void> => {
    try {
      data.value = await client.fetch<Musician[]>(musiciansQuery)
    } catch (fetchError: unknown) {
      error.value = toFetchError(fetchError)
    }
  }

  void fetchMusicians()

  return { loading, data, error }
}
