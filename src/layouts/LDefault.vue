<template>
    <div class="flex flex-col justify-between min-h-screen">
        <CHeader/>
        <main class="flex-1">
            <router-view></router-view>
        </main>
        <CFooter/>
    </div>
</template>
<script setup lang="ts">
import CHeader from '@/components/layouts/CHeader.vue';
import CFooter from '@/components/layouts/CFooter.vue';
</script>