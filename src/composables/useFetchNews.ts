import { createClient } from '@sanity/client'
import { computed, ref, watch } from 'vue'
import { newsQuery } from '@/config/config'
import { toFetchError } from '@/helpers/helpers'
import type { FetchError, FetchNewsState, News } from '@/models/models'
import { useLanguage } from '@/composables/useLanguage'

export function useFetchNews(): FetchNewsState {
  const data = ref<News[] | null>(null)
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

  const fetchNews = async (): Promise<void> => {
    const currentRequestId = ++requestId
    error.value = null

    try {
      const news = await client.fetch<News[]>(newsQuery, { lang: language.value })
      if (currentRequestId === requestId) {
        data.value = news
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
      void fetchNews()
    },
    { immediate: true },
  )

  return { loading, data, error }
}
