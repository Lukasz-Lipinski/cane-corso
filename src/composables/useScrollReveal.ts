import { onMounted, onUnmounted, watch, type Ref } from 'vue'

export function useScrollReveal(enabled: Readonly<Ref<boolean>>) {
  let observer: IntersectionObserver | undefined
  let mounted = false

  const observeSections = () => {
    if (!mounted || enabled.value || observer) return

    const sections = document.querySelectorAll<HTMLElement>('.scroll-reveal')

    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'))
      return
    }

    observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )

    sections.forEach((section) => observer?.observe(section))
  }

  onMounted(() => {
    mounted = true
    observeSections()
  })

  watch(enabled, observeSections)

  onUnmounted(() => observer?.disconnect())
}
