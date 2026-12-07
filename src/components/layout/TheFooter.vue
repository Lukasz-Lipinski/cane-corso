<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import { useScroll } from '@/composables/useScroll'
import { socialLinks } from '@/data/socialLinks'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import bandLogo from '@/assets/images/band/czarne - transparent.png'

const { t } = useLanguage()
const { scrollToSection } = useScroll()
const currentDate = computed(() => new Date().getFullYear())
</script>

<template>
  <footer class="the-footer">
    <BaseContainer class="the-footer__container">
      <div class="the-footer__brand">
        <img :src="bandLogo" alt="Cane Corso" />
      </div>
      <nav aria-label="Social links">
        <a
          v-for="social in socialLinks"
          :key="social.id"
          :href="social.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BaseIcon :name="social.id" />
          <span>{{ social.name }}</span>
        </a>
      </nav>
      <p>© {{ currentDate }} {{ t.footer.rights }}</p>
      <button type="button" @click="scrollToSection('#hero')">{{ t.footer.backToTop }} ↑</button>
    </BaseContainer>
  </footer>
</template>

<style scoped>
.the-footer { border-top: 1px solid var(--color-border); background: #070708; }
.the-footer__container { min-height: 180px; display: grid; align-content: center; gap: var(--space-md); padding-block: var(--space-xl); text-align: center; }
.the-footer__brand { width: min(176px, 100%); justify-self: center; }
.the-footer__brand img { display: block; width: 100%; height: auto; }
.the-footer nav { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-md); }
.the-footer a, .the-footer button { min-height: 44px; color: var(--color-muted); text-decoration: none; transition: color var(--transition); }
.the-footer a { display: inline-flex; align-items: center; gap: var(--space-sm); }
.the-footer a:hover, .the-footer button:hover { color: var(--color-accent-hover); }
.the-footer button { border: 0; background: transparent; cursor: pointer; }
@media (min-width: 768px) { .the-footer__container { grid-template-columns: 1fr auto 1fr; align-items: center; } .the-footer button { justify-self: end; } }
</style>
