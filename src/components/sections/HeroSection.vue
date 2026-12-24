<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'
import { useScroll } from '@/composables/useScroll'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseContainer from '@/components/ui/BaseContainer.vue'

const { t } = useLanguage()
const { scrollToSection } = useScroll()
</script>

<template>
  <section id="hero" class="hero-section scroll-reveal">
    <div class="hero-section__backdrop" aria-hidden="true" />
    <BaseContainer class="hero-section__container">
      <div class="hero-section__content fade-up">
        <p class="hero-section__eyebrow">Deathcore / 2026</p>
        <h1>{{ t.hero.name }}</h1>
        <p class="hero-section__tagline">{{ t.hero.tagline }}</p>
        <BaseButton size="lg" @click="scrollToSection('#about')">{{ t.hero.cta }}</BaseButton>
      </div>
      <button type="button" class="hero-section__scroll" :aria-label="t.hero.scroll" @click="scrollToSection('#about')"><span>{{ t.hero.scroll }}</span><b>↓</b></button>
    </BaseContainer>
  </section>
</template>

<style scoped>
.hero-section { position: relative; min-height: 100svh; display: grid; overflow: hidden; background: #090909; }
.hero-section__backdrop { position:absolute; inset:0; background: linear-gradient(120deg,rgb(10 10 11 / .94) 15%, rgb(10 10 11 / .25)), radial-gradient(circle at 78% 38%, rgb(165 29 45 / .45), transparent 22%), repeating-linear-gradient(135deg,transparent 0 22px,rgb(255 255 255 / .025) 23px 24px); }
.hero-section__container { position: relative; min-height: 100svh; display: grid; align-items: center; padding-block: 96px 48px; }
.hero-section__content { max-width: 840px; }
.hero-section__eyebrow { margin-bottom: var(--space-md); color: var(--color-accent-hover); font-family: var(--font-heading); font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
.hero-section__tagline { max-width: 580px; margin: var(--space-lg) 0; font-size: clamp(1.15rem, 4vw, 1.5rem); }
.hero-section__scroll { position: absolute; right: var(--space-md); bottom: var(--space-lg); min-height: 44px; display: flex; align-items: center; gap: var(--space-sm); border: 0; background: transparent; color: var(--color-muted); cursor: pointer; }
.hero-section__scroll span { display: none; }
@media (min-width: 768px) { .hero-section__scroll span { display: inline; } }
</style>
