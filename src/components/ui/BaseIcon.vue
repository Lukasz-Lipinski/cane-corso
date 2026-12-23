<script setup lang="ts">
import { computed } from 'vue'
import { siFacebook, siGmail, siInstagram, siSpotify, siYoutube } from 'simple-icons'
import type { SimpleIcon } from 'simple-icons'
import type { BrandIcon } from '@/types/social.types'

const props = withDefaults(defineProps<{ name: BrandIcon; size?: number }>(), { size: 20 })

const icons = {
  facebook: siFacebook,
  gmail: siGmail,
  instagram: siInstagram,
  youtube: siYoutube,
  spotify: siSpotify,
} satisfies Record<BrandIcon, SimpleIcon>

const iconPath = computed(() => icons[props.name].path)
</script>

<template>
  <svg
    class="base-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path :d="iconPath" />
  </svg>
</template>

<style scoped>
.base-icon {
  display: block;
  flex: 0 0 auto;
}
</style>
