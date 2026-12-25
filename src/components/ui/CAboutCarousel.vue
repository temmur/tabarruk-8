<template>
  <div
    id="about-gallery"
    class="flex h-[clamp(220px,52vw,360px)] min-w-0 items-stretch gap-2.5 overflow-hidden scroll-mt-8 outline-none xl:h-[clamp(300px,25vw,430px)]"
    role="group"
    aria-label="Tarixiy joylar galereyasi"
    tabindex="-1"
  >
    <button
      v-for="(image, index) in images"
      :key="image.src"
      type="button"
      class="group min-w-0 cursor-pointer overflow-hidden rounded-[15px] outline-none transition-[flex] duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      :class="[
        hovered === index
          ? 'flex-[2.2]'
          : index === 0
            ? 'flex-[0.58]'
            : index === images.length - 1
              ? 'flex-[0.43]'
              : 'flex-1'
      ]"
      :aria-label="image.alt"
      :aria-pressed="hovered === index"
      @mouseenter="hovered = index"
      @mouseleave="hovered = null"
      @focus="hovered = index"
      @blur="hovered = null"
      @click="hovered = index"
      @keydown.esc="hovered = null"
    >
      <img
        :src="image.src"
        :alt="image.alt"
        class="h-full w-full object-cover transition-transform duration-500"
        :class="[hovered === index && 'scale-105', index === 4 && 'object-[23%_center]']"
      />
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const hovered = ref<number | null>(null)

const images = [
  { src: '/img2.jpg', alt: 'Tarixiy masjid va minoralar' },
  { src: '/img3.jpg', alt: 'Quyosh botishidagi tarixiy shahar' },
  { src: '/img4.jpg', alt: 'Istanbuldagi masjid' },
  { src: '/img5.jpg', alt: 'Burana minorasi' },
  { src: '/images/country/Image.png', alt: 'Bibixonim masjidi' },
  { src: '/img1.jpg', alt: 'Registon maydoni' }
]
</script>
