import { createClient } from '@sanity/client'
import { computed, ref, watch } from 'vue'
import { gigsQuery } from '@/config/config'
import { toFetchError } from '@/helpers/helpers'
import type { FetchError, FetchGigsState, Gig } from '@/models/models'
import { useLanguage } from '@/composables/useLanguage'

export function useFetchGigs(): FetchGigsState {
  const data = ref<Gig[] | null>(null)
  const error = ref<FetchError | null>(null)
  const loading = computed(() => data.value === null && error.value === null)
  const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
  const dataset = import.meta.env.VITE_SANITY_DATASET
  const { language } = useLanguage()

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
  let requestId = 0

  const fetchGigs = async (): Promise<void> => {
    const currentRequestId = ++requestId
    error.value = null

    try {
      const gigs = await client.fetch<Gig[]>(gigsQuery, { lang: language.value })
      if (currentRequestId === requestId) {
        data.value = gigs
      }
    } catch (fetchError: unknown) {
      if (currentRequestId === requestId) {
        error.value = toFetchError(fetchError)
      }
    }
  }

  watch(
    language,
    () => {
      void fetchGigs()
    },
    { immediate: true },
  )

  return { loading, data, error }
}
