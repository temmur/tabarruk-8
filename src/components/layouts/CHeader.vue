<template>
    <header class="py-10!">
        <div class="container flex justify-between items-center">
            <img src="https://tabarrukziyorat.sayohat.uz/logo/uz.svg" alt="" key=""
            class="w-full max-w-100"
            >
            <nav class="flex items-center">
                <ul class="flex items-center gap-10" v-if="!openModal">
                    <li v-for="(el, idx) in navList"
                    class="text-white capitalize cursor-pointer transition-all hover:text-gray-500 font-medium last:uppercase last:font-light"
                    :key="idx"
                    >{{ el?.name }}</li>
                </ul>
                <CLangSwitcher v-if="!openModal"/>
                <i class="text-2xl cursor-pointer"
                @click="openModal = !openModal"
                :class="[openModal ? 'icon-xmark' : 'icon-search']"
                ></i>
            </nav>
        </div>
    </header>
</template>
<script setup lang="ts">
import {ref} from 'vue'

import CLangSwitcher from '../ui/CLangSwitcher.vue';

const openModal = ref(false)
const navList = ref([
    {
        name: 'biz haqimizda',
        router: '/about'
    }, 
    {
        name: 'davlatlar',
        router: '/countries'
    }, 
    {
        name: 'umumiy xarita',
        router: 'map'
    },
    {
        name: 'dinlar',
        router: '/religions'
    }, 
    {
        name: 'yordam',
        router: '/help'
    }, 
    {
        name: 'faq',
        router: '/faq'
    }
])
</script>