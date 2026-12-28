<template>
<div
@click="isOpen = !isOpen" 
class="mx-10! border-x-2 px-6! border-[#343846] relative">
    <img :src="language?.flag" alt=""
    class="w-8 cursor-pointer"
    >
    <div class="absolute grid grid-cols-3 -bottom-50 backdrop-blur-xl p-4! flex-1 w-140 right-0 transition-colors border border-gray-800 duration-200 bg-white/3 rounded-xl border-color-grey "
    v-if="isOpen"
    >
        <div
  v-for="(el, idx) in countries"
  @click="changeLanguage(el)"
  :key="idx"
  class="flex cursor-pointer items-center gap-2 rounded-xl px-4! py-3! transition-colors duration-300  hover:bg-white/10  "
>
  <img
    :src="el.flag"
    alt=""
    class="h-7 w-7 shrink-0 rounded-full object-cover"
  />
  <p class="text-[12px] font-medium whitespace-nowrap">
    {{ el.name }}
  </p>
</div>
    </div>
</div>
</template>
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n({ useScope: 'global' })

const isOpen = ref(false)

const currentLang = ref(
   localStorage.getItem('lang') || 'uz'
)
interface Country {
  flag: string
  name: string
  locale: string
}

const countries: Country[] = [
  {
    flag: 'https://admin.tabarrukziyorat.uz/media/country_flags/Uzbekistan.svg',
    name: 'O`zbekiston',
    locale: 'uz',
  },
  {
    flag: 'https://admin.tabarrukziyorat.uz/media/country_flags/Turkey_lzgDBoT.svg',
    name: 'Turkiya',
    locale: 'ru'
  },
  {
    flag: 'https://admin.tabarrukziyorat.uz/media/country_flags/Turkmenistan.svg',
    name: 'Turkmaniston',
    locale: 'en'
  },
  {
    flag: 'https://admin.tabarrukziyorat.uz/media/country_flags/Azerbaijan.svg',
    name: 'Ozarbayjon',
    locale: 'az'
  },
  {
    flag: 'https://admin.tabarrukziyorat.uz/media/country_flags/Kazakhstan.svg',
    name: 'Qozog`iston',
    locale: 'kz'
  },
  {
    flag: 'https://admin.tabarrukziyorat.uz/media/country_flags/Kyrgyzstan.svg',
    name: 'Qirg`iziston',
    locale: 'qz'
  },
  {
    flag: 'https://admin.tabarrukziyorat.uz/media/country_flags/Hungary.svg',
    name: 'Vengriya',
    locale: 'hu'
  }
]


const changeLanguage=(lang: Country)=> {
  currentLang.value = lang?.locale
  locale.value = lang.locale
  isOpen.value = false
}


const language = computed(()=> {
  return countries.find((element)=> {
   return currentLang.value === element.locale
  })

})

watch(currentLang, (newLang)=> {
  localStorage.setItem('lang', newLang)
})
</script>
