<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import { useScroll } from '@/composables/useScroll'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import bandLogo from '@/assets/images/band/czarne - transparent.png'

const { language, t, setLanguage } = useLanguage()
const { scrollToSection } = useScroll()
const menuOpen = ref(false)

const links = [
  { id: 'about', label: () => t.value.nav.about },
  { id: 'discography', label: () => t.value.nav.discography },
  { id: 'concerts', label: () => t.value.nav.concerts },
  { id: 'contact', label: () => t.value.nav.contact },
]

const navigate = (id: string) => {
  menuOpen.value = false
  scrollToSection(`#${id}`)
}
const onKeydown = (event: KeyboardEvent) => { if (event.key === 'Escape') menuOpen.value = false }
watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) window.addEventListener('keydown', onKeydown)
  else window.removeEventListener('keydown', onKeydown)
})
onUnmounted(() => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeydown) })
</script>

<template>
  <nav class="the-navbar" aria-label="Primary navigation">
    <BaseContainer class="the-navbar__container">
      <button type="button" class="the-navbar__logo" aria-label="Cane Corso home" @click="navigate('hero')">
        <img :src="bandLogo" alt="Cane Corso" />
      </button>
      <div class="the-navbar__desktop">
        <button v-for="link in links" :key="link.id" type="button" @click="navigate(link.id)">{{ link.label() }}</button>
        <button type="button" class="the-navbar__language" :aria-label="language === 'pl' ? 'Switch to English' : 'Przełącz na polski'" @click="setLanguage(language === 'pl' ? 'en' : 'pl')">{{ language.toUpperCase() }}</button>
      </div>
      <button type="button" class="the-navbar__toggle" :aria-expanded="menuOpen" :aria-label="menuOpen ? t.common.closeMenu : t.common.openMenu" @click="menuOpen = !menuOpen"><span /><span /><span /></button>
    </BaseContainer>
    <div v-if="menuOpen" class="the-navbar__mobile" role="dialog" aria-modal="true">
      <button v-for="link in links" :key="link.id" type="button" @click="navigate(link.id)">{{ link.label() }}</button>
      <button type="button" class="the-navbar__language" @click="setLanguage(language === 'pl' ? 'en' : 'pl')">{{ language === 'pl' ? 'EN' : 'PL' }}</button>
    </div>
  </nav>
</template>

<style scoped>
.the-navbar { position: fixed; z-index: 50; top: 0; width: 100%; border-bottom: 1px solid rgb(52 52 56 / .75); background: rgb(10 10 11 / .88); backdrop-filter: blur(12px); }
.the-navbar__container { height: 72px; display: flex; align-items: center; justify-content: space-between; }
.the-navbar__logo { width: 156px; height: 56px; padding: 0; border: 0; background: transparent; cursor: pointer; }
.the-navbar__logo img { width: 100%; height: 100%; object-fit: contain; }
.the-navbar__desktop { display: none; }
.the-navbar__toggle { width: 44px; height: 44px; display: grid; place-content: center; gap: 5px; border: 0; background: transparent; cursor: pointer; }
.the-navbar__toggle span { width: 24px; height: 2px; background: var(--color-text); }
.the-navbar__mobile { position: fixed; inset: 72px 0 0; display: grid; align-content: center; gap: var(--space-lg); padding: var(--space-xl); background: var(--color-bg); }
.the-navbar__mobile button { min-height: 44px; border: 0; border-bottom: 1px solid var(--color-border); background: transparent; color: var(--color-text); font-family: var(--font-heading); font-size: clamp(1.5rem, 8vw, 3rem); text-transform: uppercase; cursor: pointer; }
.the-navbar__language { letter-spacing: .14em; }
@media (min-width: 768px) {
  .the-navbar__toggle, .the-navbar__mobile { display: none; }
  .the-navbar__desktop { display: flex; align-items: center; gap: var(--space-lg); }
  .the-navbar__desktop button { min-height: 44px; border: 0; background: transparent; color: var(--color-text); font-family: var(--font-heading); letter-spacing: .08em; text-transform: uppercase; cursor: pointer; }
  .the-navbar__desktop button:hover { color: var(--color-accent-hover); }
}
</style>
