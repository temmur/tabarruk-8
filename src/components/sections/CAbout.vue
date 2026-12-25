<template>
  <section class="mx-auto w-full max-w-[1536px] px-5 pt-8 pb-16 sm:px-8 lg:pl-10 lg:pr-10 min-[103.75rem]:pr-0">
    <div class="grid min-w-0 gap-8 xl:grid-cols-2 xl:items-end xl:gap-10">
      <div class="min-w-0">
        <h1 class="inline-block border-b-2 border-[#e44a50] pb-2 font-serif text-[clamp(34px,3.2vw,52px)] leading-[1.12] font-bold">
          Biz haqimizda
        </h1>

        <p class="mt-5 text-[clamp(18px,1.5vw,25px)] leading-[1.4] font-normal">
          Maqolalar, fotosuratlar va videolar tanlovi orqali turkiy
          mamlakatlarning qimmatli, tarixiy va merosi joylarini o'rganing.
          Qadimgi xarobalar, hayratlanarli masjidlar, o'rta asr qal'alari va
          murakkab koshinlar go'zalligini kashf eting.
        </p>

        <h2 class="mt-9 text-[clamp(21px,1.5vw,26px)] font-bold sm:mt-10">
          Bizning qo'llab-quvvatlovchilar
        </h2>

        <!-- The partner names are always visible on small screens.
             On desktop, hovering, focusing or tapping a logo reveals its name. -->
        <div
          class="mt-6 flex flex-col gap-4 xl:mt-10 xl:h-[110px] xl:flex-row xl:items-center xl:gap-0"
          @mouseleave="activePartner = null"
        >
          <div class="flex min-w-0 items-center gap-3 xl:gap-0">
            <button
              type="button"
              class="relative flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white xl:h-[110px] xl:w-[88px]"
              aria-label="Turkiy davlatlar tashkiloti"
              :aria-expanded="activePartner === 'organization'"
              aria-controls="organization-name"
              @mouseenter="activePartner = 'organization'"
              @focus="activePartner = 'organization'"
              @blur="activePartner = null"
              @click="activePartner = 'organization'"
            >
              <img src="/images/Sections/CAbout/Layer%202.svg" alt="" class="w-[60px] shrink-0 drop-shadow-[0_0_4px_#35b3d0]" />
            </button>
            <p
              id="organization-name"
              class="min-w-0 text-base leading-snug xl:overflow-hidden xl:whitespace-nowrap xl:text-xl xl:transition-[width,opacity,padding] xl:duration-500"
              :class="activePartner === 'organization'
                ? 'xl:w-[clamp(275px,23vw,390px)] xl:pl-2 xl:opacity-100'
                : 'xl:w-0 xl:opacity-0'"
            >
              Turkiy davlatlar tashkiloti
            </p>
          </div>

          <div class="flex min-w-0 items-center gap-3 xl:gap-0">
            <button
              type="button"
              class="flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white xl:h-[110px] xl:w-[150px]"
              aria-label="O‘zbekiston Respublikasi Turizm qo‘mitasi"
              :aria-expanded="activePartner === 'tourism'"
              aria-controls="tourism-name"
              @mouseenter="activePartner = 'tourism'"
              @focus="activePartner = 'tourism'"
              @blur="activePartner = null"
              @click="activePartner = 'tourism'"
            >
              <img src="/images/registon.jpg" alt="" class="w-full object-contain" />
            </button>
            <p
              id="tourism-name"
              class="min-w-0 text-base leading-snug xl:overflow-hidden xl:text-[19px] xl:transition-[width,opacity,padding] xl:duration-500"
              :class="activePartner === 'tourism'
                ? 'xl:w-[clamp(275px,24vw,415px)] xl:pl-3 xl:opacity-100'
                : 'xl:w-0 xl:opacity-0'"
            >
              O‘zbekiston Respublikasi Ekologiya, atrof-muhitni muhofaza qilish va iqlim
              o‘zgarishi vazirligi huzuridagi Turizm qo‘mitasi
            </p>
          </div>
        </div>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-5 xl:mt-16">
          <CButton text="Ko‘rish" variant="primary" size="xl" @click="showGallery">
            <template #suffix>
              <svg class="size-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
              </svg>
            </template>
          </CButton>

          <CButton text="Biz haqimizda batafsil" variant="secondary" size="xl" @click="router.push('/about')">
            <template #suffix>
              <svg class="size-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 12h15m-7-7 7 7-7 7" />
              </svg>
            </template>
          </CButton>
        </div>
      </div>

      <CAboutCarousel />
    </div>

    <div class="mt-9 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 xl:max-w-[calc(50%-1.25rem)]">
      <CAboutCard
        v-for="item in cards"
        :key="item.title"
        :title="item.title"
        :statistic="item.statistic"
        :image="item.image"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import CAboutCarousel from '../ui/CAboutCarousel.vue'
import CButton from '../forms/CButton.vue'
import CAboutCard from '../CAboutCard.vue'

const router = useRouter()
const activePartner = ref<'organization' | 'tourism' | null>(null)

function showGallery() {
  const gallery = document.getElementById('about-gallery')
  gallery?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  gallery?.focus({ preventScroll: true })
}

const cards = [
  {
    title: 'Diqqatga sazovor joylar',
    statistic: 27,
    image: '/images/mosque/fa-solid_mosque.svg'
  },
  {
    title: 'Manzillar',
    statistic: 402,
    image: '/images/mask-svg/Mask group.svg'
  },
  {
    title: 'Davlatlar',
    statistic: 7,
    image: '/images/mask-svg/Mask group (1).svg'
  }
]
</script>
