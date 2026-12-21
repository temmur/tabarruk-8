import {createRouter, createWebHistory} from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'default',
    component: ()=> import('@/layouts/LDefault.vue'),
    children: [
          {
        path: '/',
        name: 'home-page',
        component: ()=> import('@/views/PHome.vue')
    },
    {
    path: '/about',
    name: 'about',
    component: ()=> import('@/views/PAbout.vue')
  }
    ]
  },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router