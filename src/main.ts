import './assets/main.css'

import { createApp } from 'vue'
import router from '@/router/index.ts'
import { createI18n } from 'vue-i18n'
import App from './App.vue'

import en from '@/locales/en.json'
import ru from '@/locales/ru.json'
import uz from '@/locales/uz.json'

const currentLocale = localStorage.getItem('lang') || 'uz'

const i18n = createI18n({
     locale: currentLocale,
     fallbackLocale: 'uz',
     legacy: true,
    messages: {
         en,
         ru,
        uz
    }
})

createApp(App)
.use(router)
.use(i18n)
.mount('#app')
