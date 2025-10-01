import { createRouter, createWebHistory } from 'vue-router'
import GalleryView from '../views/GalleryView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [{ path: '/:type', component: GalleryView }],
})
