<script setup lang="ts">
import TheNavbar from '@/components/layout/TheNavbar.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import DiscographySection from '@/components/sections/DiscographySection.vue'
import ConcertsSection from '@/components/sections/ConcertsSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
</script>

<template>
  <TheNavbar />
  <main>
    <HeroSection />
    <AboutSection />
    <DiscographySection />
    <ConcertsSection />
    <ContactSection />
  </main>
  <TheFooter />
</template>
