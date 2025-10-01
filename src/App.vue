<template>
  <div class="layout">
    <!-- <Sidebar v-if="!isMobile" /> -->
    <div class="main">
      <!-- <Topbar v-if="isMobile" /> -->
      <router-view />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'

const isMobile = ref(false)

onMounted(() => {
  isMobile.value = window.innerWidth < 768
  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth < 768
  })
})
</script>
