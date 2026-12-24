<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'
import { socialLinks } from '@/data/socialLinks'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseHeader from '@/components/ui/BaseHeader.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import BaseLink from '@/components/ui/BaseLink.vue'

const { t } = useLanguage()
</script>

<template>
  <section id="contact" class="contact-section scroll-reveal">
    <BaseContainer class="contact-section__container">
      <BaseHeader :title="t.contact.title" :subtitle="t.contact.subtitle" align="center" />
      <div class="contact-section__links">
        <div>
          <p>{{ t.contact.emailLabel }}</p>
          <BaseLink href="mailto:canecorsofficial@gmail.com">
            <BaseIcon name="gmail" />
            <span>canecorsofficial@gmail.com</span>
          </BaseLink>
        </div>
        <div>
          <p>{{ t.contact.socialLabel }}</p>
          <nav aria-label="Social media">
            <BaseLink v-for="social in socialLinks" :key="social.id" :href="social.url" external>
              <BaseIcon :name="social.id" />
              <span>{{ social.name }}</span>
            </BaseLink>
          </nav>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.contact-section { padding-block: var(--space-3xl); }
.contact-section__container { max-width: 860px; }
.contact-section__links { display: grid; gap: var(--space-xl); margin-top: var(--space-xl); text-align: center; }
.contact-section__links nav { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-lg); }
.contact-section__links p { color: var(--color-muted); margin-bottom: var(--space-sm); }
.contact-section__links :deep(.base-link) { gap: var(--space-sm); }
.contact-section__links :deep(.base-link:hover) { color: var(--color-accent-hover); opacity: 1; }
@media (min-width: 768px) { .contact-section__links { grid-template-columns: 1fr 1fr; } }
</style>
