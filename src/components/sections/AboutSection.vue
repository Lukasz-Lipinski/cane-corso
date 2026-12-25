<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'
import { useModal } from '@/composables/useModal'
import { useFetchMusicians } from '@/composables/useFetchMusicians'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseHeader from '@/components/ui/BaseHeader.vue'
import BaseParagraph from '@/components/ui/BaseParagraph.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import MusicianCard from '../ui/MusicianCard.vue'
import bandLogo from '@/assets/images/band/czarne - transparent.png'

const { language, t } = useLanguage()
const { isOpen, open } = useModal()
const { data, error, loading } = useFetchMusicians()
</script>

<template>
  <section id="about" class="about-section scroll-reveal">
    <BaseContainer>
      <BaseHeader :title="t.about.title" :subtitle="t.about.subtitle" />
      <div class="about-section__grid">
        <figure class="about-section__art" aria-hidden="true">
          <img class="about-section__art-logo" :src="bandLogo" alt="Cane Corso" />
          <span class="about-section__art-index">CANE CORSO</span>
          <span class="about-section__art-caption">Deathcore</span>
        </figure>
        <div class="about-section__copy">
          <BaseParagraph size="lg">{{ t.about.history }}</BaseParagraph>
          <BaseParagraph color="muted">{{ t.about.music }}</BaseParagraph>
          <BaseButton variant="outline" @click="open">{{ t.about.more }}</BaseButton>
        </div>
        <div class="about-section__members">
          <h3 class="about-section__members-title">{{ t.about.lineupTitle }}</h3>
          <p v-if="loading" class="about-section__members-state" role="status">
            {{ t.about.membersLoadingMessage }}
          </p>
          <p v-else-if="error" class="about-section__members-state" role="alert">
            {{ t.about.membersErrorMessage }} {{ error.message }}
          </p>
          <p v-else-if="data?.length === 0" class="about-section__members-state" role="status">
            {{ t.about.membersEmptyMessage }}
          </p>
          <div v-else class="about-section__members-grid">
            <MusicianCard
              v-for="musician in data"
              :key="musician._id"
              :musician="musician"
              :language="language"
              :unknown-name="t.about.unknownMusician"
              :endorsement-label="t.about.endorsementLabel"
              :no-endorsements-label="t.about.noEndorsementsLabel"
            />
          </div>
        </div>
      </div>
    </BaseContainer>
    <BaseModal v-model="isOpen" :title="t.about.modalTitle">
      <BaseParagraph>{{ t.about.modalText }}</BaseParagraph>
    </BaseModal>
  </section>
</template>

<style scoped>
.about-section {
  padding-block: clamp(5rem, 11vw, 9rem);
  border-top: 1px solid var(--color-border);
  background:
    linear-gradient(180deg, rgb(23 23 25 / 58%), transparent 34%),
    var(--color-bg);
}

.about-section__grid {
  display: grid;
  gap: var(--space-xl);
  margin-top: clamp(2rem, 6vw, 4.5rem);
}

.about-section__art {
  position: relative;
  min-height: 320px;
  display: grid;
  overflow: hidden;
  place-items: center;
  border: 1px solid var(--color-border);
  background:
    linear-gradient(145deg, transparent 38%, rgb(165 29 45 / 24%) 100%),
    repeating-linear-gradient(135deg, transparent 0 20px, rgb(231 226 217 / 5%) 21px 22px),
    radial-gradient(ellipse at 68% 32%, rgb(165 29 45 / 34%), transparent 40%),
    var(--color-surface);
}

.about-section__art::before,
.about-section__art::after {
  position: absolute;
  width: min(60vw, 320px);
  aspect-ratio: 1;
  border: 1px solid rgb(231 226 217 / 13%);
  content: '';
  transform: rotate(45deg);
}

.about-section__art::after {
  width: min(45vw, 240px);
  border-color: rgb(165 29 45 / 65%);
  transform: rotate(45deg) translate(26px, 26px);
}

.about-section__art-logo {
  z-index: 1;
  width: min(88%, 600px);
  height: auto;
  object-fit: contain;
}

.about-section__art-index,
.about-section__art-caption {
  position: absolute;
  z-index: 2;
  font-family: var(--font-heading);
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.about-section__art-index { top: var(--space-md); left: var(--space-md); color: var(--color-accent-hover); }
.about-section__art-caption { right: var(--space-md); bottom: var(--space-md); color: var(--color-muted); }

.about-section__copy {
  display: grid;
  align-content: center;
  justify-items: start;
  gap: var(--space-lg);
}

.about-section__copy .base-button { margin-top: var(--space-sm); }

.about-section__members { display: grid; gap: var(--space-lg); }
.about-section__members-title { color: var(--color-muted); font-size: 1rem; letter-spacing: 0.12em; }
.about-section__members-state { color: var(--color-muted); }
.about-section__members-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 1px;
  border: 1px solid var(--color-border);
  background: var(--color-border);
}

@media (min-width: 768px) {
  .about-section__grid { grid-template-columns: 1fr 1fr; align-items: stretch; }
  .about-section__art { min-height: 440px; }
  .about-section__members { grid-column: 1 / -1; margin-top: var(--space-lg); }
}
</style>
