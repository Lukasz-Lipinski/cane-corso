import { onMounted, onUnmounted, ref } from 'vue'

export function useResponsive(query = '(min-width: 768px)') {
  const matches = ref(false)
  let mediaQuery: MediaQueryList | undefined
  const update = () => { matches.value = mediaQuery?.matches ?? false }

  onMounted(() => {
    mediaQuery = window.matchMedia(query)
    update()
    mediaQuery.addEventListener('change', update)
  })
  onUnmounted(() => mediaQuery?.removeEventListener('change', update))

  return { matches }
}

