<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import TheNavbar from '@/components/layout/TheNavbar.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import DiscographySection from '@/components/sections/DiscographySection.vue'
import ConcertsSection from '@/components/sections/ConcertsSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import { useFetchAlbums } from '@/composables/useFetchAlbums'
import { useScrollReveal } from '@/composables/useScrollReveal'

const router = useRouter()
const { loading, data, error } = useFetchAlbums()
const albums = computed(() => data.value ?? [])

useScrollReveal(loading)

watch(
  error,
  (fetchError) => {
    if (fetchError) {
      void router.replace({ name: 'signal-lost' })
    }
  },
  { immediate: true },
)
</script>

<template>
  <Transition name="loading-overlay">
    <LoadingSpinner v-if="loading" :loading="true" />
  </Transition>
  <div :class="{ 'page-content--loaded': !loading }">
    <TheNavbar />
    <main>
      <HeroSection />
      <AboutSection />
      <DiscographySection :albums="albums" />
      <ConcertsSection />
      <ContactSection />
    </main>
    <TheFooter />
  </div>
</template>
