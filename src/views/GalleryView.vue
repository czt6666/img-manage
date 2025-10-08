<template>
  <div>
    <!-- <h2>当前图库：{{ curGalleryTitle }}</h2> -->
    <div class="banner">
      <img src="@/assets/banner.jpg" alt="" />
    </div>

    <Waterfall v-if="images.length" :images="images" />
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import Waterfall from '../components/Waterfall.vue'

const route = useRoute()
const images = ref<string[]>([])

// 预定义所有图库
const galleries = {
  cchz: {
    title: '长春航展',
    paths: import.meta.glob('../../public/upload/cchz/*.{jpg,JPG,jpeg,JPEG,png,PNG,gif,GIF}', {
      eager: true,
    }),
  },
}

const curGalleryTitle = computed(() => {
  const type = route.params.type as keyof typeof galleries
  return galleries[type]?.title || '未知图库'
})

watchEffect(() => {
  const type = route.params.type as keyof typeof galleries

  if (!type || !galleries[type]?.paths) {
    images.value = []
    return
  }

  images.value = Object.keys(galleries[type].paths).map((path) => {
    return path.replace('../../public', '/imgapp')
  })
  console.log(images.value)
})
</script>

<style scoped>
.banner {
  width: 100%;
  overflow: hidden;
}
.banner img {
  width: 100%;
  object-fit: cover;
}
</style>
