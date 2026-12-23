<script setup lang="ts">
import { useRouter, RouterLink } from 'vue-router'
import { useLanguage } from '@/composables/useLanguage'
import BaseButton from '@/components/ui/BaseButton.vue'
import bandLogo from '@/assets/images/band/białe - transparent.png'

const router = useRouter()
const { t } = useLanguage()

function retry(): void {
  void router.replace({ name: 'home' })
}
</script>

<template>
  <main class="signal-lost">
    <div class="signal-lost__shell">
      <header class="signal-lost__header">
        <img class="signal-lost__logo" :src="bandLogo" alt="Cane Corso">
        <span class="signal-lost__header-label">{{ t.errorPage.systemAlert }}</span>
      </header>

      <section class="signal-lost__message" aria-labelledby="signal-lost-title">
        <p class="signal-lost__eyebrow">{{ t.errorPage.connectionInterrupted }}</p>
        <div class="signal-lost__headline">
          <span class="signal-lost__code" :aria-label="t.errorPage.errorCode">503</span>
          <div class="signal-lost__title-block">
            <h1 id="signal-lost-title">{{ t.errorPage.signalLost }}</h1>
            <p class="signal-lost__subtitle">{{ t.errorPage.subtitle }}</p>
          </div>
        </div>
        <p class="signal-lost__description">{{ t.errorPage.description }}</p>

        <svg class="signal-lost__waveform" viewBox="0 0 900 110" fill="none" aria-hidden="true">
          <path class="signal-lost__waveform-line" d="M0 55h94l19-20 20 40 22-20h116l18-16 18 32 20-16h120" />
          <path class="signal-lost__waveform-line" d="M514 55h70l18-20 20 40 22-20h105l16-16 18 32 18-16h99" />
          <path class="signal-lost__waveform-break" d="M464 18v74m18-74v74" />
        </svg>
      </section>

      <section class="signal-lost__status" :aria-label="t.errorPage.connectionStatus">
        <div class="signal-lost__status-heading">
          <p class="signal-lost__status-label">{{ t.errorPage.connectionStatus }}</p>
          <p class="signal-lost__status-value">
            <span class="signal-lost__status-light" aria-hidden="true"></span>
            {{ t.errorPage.offline }}
          </p>
        </div>
        <p class="signal-lost__technical">{{ t.errorPage.technical }}</p>
      </section>

      <div class="signal-lost__actions">
        <BaseButton class="signal-lost__retry" variant="primary" size="lg" @click="retry">
          {{ t.errorPage.retry }}
        </BaseButton>
        <RouterLink class="signal-lost__home" :to="{ name: 'home' }">
          {{ t.errorPage.homepage }}
        </RouterLink>
      </div>

      <footer class="signal-lost__footer">
        <span>CC // 503</span>
        <p>{{ t.errorPage.footer }}</p>
      </footer>
    </div>
  </main>
</template>

<style scoped>
.signal-lost {
  position: relative;
  isolation: isolate;
  min-height: 100svh;
  overflow: hidden;
  padding: clamp(24px, 5vw, 72px);
  background:
    radial-gradient(ellipse at 82% 18%, rgb(165 29 45 / 12%), transparent 34rem),
    var(--color-bg);
  color: var(--color-text);
}

.signal-lost::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background-image:
    linear-gradient(rgb(231 226 217 / 3%) 1px, transparent 1px),
    linear-gradient(90deg, rgb(231 226 217 / 3%) 1px, transparent 1px);
  background-size: 44px 44px;
  content: '';
  mask-image: linear-gradient(90deg, black, transparent 88%);
}

.signal-lost__shell {
  display: flex;
  width: min(100%, 1120px);
  min-height: calc(100svh - clamp(48px, 10vw, 144px));
  flex-direction: column;
  margin-inline: auto;
}

.signal-lost__header,
.signal-lost__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
}

.signal-lost__header {
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--color-border);
}

.signal-lost__logo {
  width: 144px;
  max-height: 48px;
  object-fit: contain;
  object-position: left center;
}

.signal-lost__header-label,
.signal-lost__eyebrow,
.signal-lost__status-label,
.signal-lost__technical,
.signal-lost__footer {
  font-family: var(--font-heading);
  font-size: .75rem;
  font-weight: 600;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.signal-lost__header-label,
.signal-lost__eyebrow,
.signal-lost__status-label,
.signal-lost__footer span {
  color: var(--color-muted);
}

.signal-lost__message {
  padding-block: clamp(48px, 9vh, 104px) var(--space-xl);
}

.signal-lost__eyebrow {
  margin-bottom: var(--space-md);
  color: var(--color-accent-hover);
}

.signal-lost__headline {
  display: grid;
  align-items: center;
  gap: clamp(12px, 3vw, 40px);
  grid-template-columns: auto 1fr;
}

.signal-lost__code {
  color: var(--color-border);
  font-family: var(--font-heading);
  font-size: clamp(5rem, 19vw, 13rem);
  font-weight: 700;
  letter-spacing: -.09em;
  line-height: .8;
}

.signal-lost__title-block {
  min-width: 0;
}

.signal-lost__title-block h1 {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 8vw, 6.5rem);
  font-weight: 700;
  letter-spacing: -.045em;
  line-height: .9;
}

.signal-lost__subtitle {
  margin-top: var(--space-md);
  color: var(--color-accent-hover);
  font-family: var(--font-heading);
  font-size: clamp(.8rem, 2vw, 1.15rem);
  font-weight: 600;
  letter-spacing: .12em;
}

.signal-lost__description {
  max-width: 38rem;
  margin-top: var(--space-xl);
  color: var(--color-muted);
  font-size: clamp(1rem, 1.8vw, 1.2rem);
  line-height: 1.7;
}

.signal-lost__waveform {
  display: block;
  width: 100%;
  height: clamp(54px, 9vw, 96px);
  margin-top: var(--space-xl);
}

.signal-lost__waveform-line {
  stroke: var(--color-accent);
  stroke-width: 2;
  vector-effect: non-scaling-stroke;
}

.signal-lost__waveform-break {
  animation: signal-lost-flicker 1.8s steps(2, end) infinite;
  stroke: var(--color-text);
  stroke-dasharray: 4 7;
  stroke-opacity: .45;
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}

.signal-lost__status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
  padding: var(--space-lg);
  border: 1px solid var(--color-border);
  border-left: 3px solid var(--color-accent);
  background: linear-gradient(100deg, var(--color-surface), rgb(23 23 25 / 40%));
}

.signal-lost__status-label {
  margin-bottom: var(--space-sm);
}

.signal-lost__status-value {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-heading);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: .12em;
}

.signal-lost__status-light {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-accent-hover);
  box-shadow: 0 0 14px rgb(198 40 57 / 70%);
}

.signal-lost__technical {
  color: var(--color-muted);
  line-height: 1.6;
  text-align: right;
}

.signal-lost__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-md) var(--space-xl);
  margin-top: var(--space-xl);
}

.signal-lost__retry:focus-visible,
.signal-lost__home:focus-visible {
  outline: 2px solid var(--color-text);
  outline-offset: 4px;
}

.signal-lost__home {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  color: var(--color-text);
  font-family: var(--font-heading);
  font-size: .8rem;
  font-weight: 600;
  letter-spacing: .1em;
  text-decoration-color: var(--color-accent);
  text-underline-offset: 5px;
  text-transform: uppercase;
}

.signal-lost__footer {
  margin-top: auto;
  padding-top: var(--space-xl);
  border-top: 1px solid var(--color-border);
  color: var(--color-accent-hover);
}

.signal-lost__footer p {
  text-align: right;
}

@keyframes signal-lost-flicker {
  50% { opacity: .25; }
}

@media (max-width: 560px) {
  .signal-lost__header-label {
    font-size: .6rem;
    letter-spacing: .1em;
    text-align: right;
  }

  .signal-lost__headline {
    align-items: start;
    grid-template-columns: 1fr;
    gap: var(--space-md);
  }

  .signal-lost__code {
    font-size: clamp(5rem, 26vw, 8rem);
  }

  .signal-lost__technical {
    width: 100%;
    text-align: left;
  }

  .signal-lost__footer {
    align-items: flex-start;
    flex-direction: column;
  }

  .signal-lost__footer p {
    text-align: left;
  }
}

@media (prefers-reduced-motion: reduce) {
  .signal-lost__waveform-break {
    animation: none;
  }
}
</style>
