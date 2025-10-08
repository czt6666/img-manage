import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import GalleryView from '../views/GalleryView.vue'

export default createRouter({
  history: createWebHistory('/imgapp/'),
  routes: [{ path: '/:type', component: GalleryView }],
})
