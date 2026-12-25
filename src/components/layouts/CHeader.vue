<template>
  <header class="py-5 lg:py-10">
    <div class="mx-auto flex w-full max-w-[1536px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:flex-nowrap lg:px-10">
      <router-link to="/" class="shrink-0">
        <img src="/images/slowlogo.png" alt="Tabarruk Ziyorat" class="h-auto w-[180px] sm:w-[280px] lg:w-[316px]" />
      </router-link>

      <nav class="flex min-w-0 flex-wrap items-center gap-3 lg:flex-nowrap lg:gap-0">
        <ul v-if="!openModal" class="hidden flex-wrap items-center gap-4 lg:flex xl:gap-8">
          <li
            v-for="(el, idx) in navList"
            :key="idx"
            class="cursor-pointer font-medium text-white capitalize transition-colors hover:text-gray-400 last:font-light last:uppercase"
          >{{ el.name }}</li>
        </ul>
        <CLangSwitcher v-if="!openModal" />
        <button
          type="button"
          class="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-2xl focus-visible:outline-2 focus-visible:outline-white"
          :aria-label="openModal ? 'Yopish' : 'Qidirish'"
          :aria-expanded="openModal"
          @click="openModal = !openModal"
        >
          <span class="font-[icomoon] leading-none" aria-hidden="true">{{ openModal ? '\ue902' : '\ue909' }}</span>
        </button>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CLangSwitcher from '../ui/CLangSwitcher.vue'

const openModal = ref(false)
const navList = ref([
  { name: 'biz haqimizda', router: '/about' },
  { name: 'davlatlar', router: '/countries' },
  { name: 'umumiy xarita', router: 'map' },
  { name: 'dinlar', router: '/religions' },
  { name: 'yordam', router: '/help' },
  { name: 'faq', router: '/faq' }
])
</script>
