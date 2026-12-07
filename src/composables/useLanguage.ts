import { computed, ref, watch } from 'vue'
import { translations } from '@/i18n/translations'
import type { Language } from '@/types/common.types'

const STORAGE_KEY = 'cane-corso-language'
const initialLanguage = (): Language =>
  typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'pl'

const language = ref<Language>(initialLanguage())

export function useLanguage() {
  const t = computed(() => translations[language.value])
  const setLanguage = (nextLanguage: Language) => {
    language.value = nextLanguage
  }

  watch(language, (value) => {
    localStorage.setItem(STORAGE_KEY, value)
    document.documentElement.lang = value
  }, { immediate: true })

  return { language, t, setLanguage }
}

