<template>
  <div class="waterfall-container">
    <div class="waterfall" ref="pubu">
      <!-- 瀑布流列 -->
      <WaterfallColumn
        v-for="(col, colIndex) in cols"
        :key="colIndex"
        :items="col"
        @show-large="onShowLarge"
      />
    </div>
    <!-- loading -->
    <div v-if="loading" class="loading">加载中...</div>
    <!-- 大图查看 -->
    <LargeViewer v-if="showLarge" :src="largeSrc" @close="showLarge = false" />
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount, watchEffect } from 'vue'
import WaterfallColumn from './WaterfallColumn.vue'
import LargeViewer from './LargeViewer.vue'

// Props：外部传入数据和配置
// interface ImageItem {
//   src: string
//   title?: string
//   large?: string
// }

const props = defineProps<{
  images: string[]
  batchSize?: number
}>()

const batchSize = props.batchSize ?? 15

const pubu = ref<HTMLDivElement | null>(null)
const cols = ref<string[][]>([]) // 每列的数组
let colHeights: number[] = [] // 每列高度
let start = 0

const loading = ref(true)
const showLarge = ref(false)
const largeSrc = ref('')

// 计算列数
function calcCols(): number {
  const w = document.body.clientWidth
  if (w < 768) return 2
  if (w < 992) return 3
  if (w < 1200) return 4
  return 5
}

// 初始化列
function initCols(count: number) {
  cols.value = Array.from({ length: count }, () => [])
  colHeights = new Array(count).fill(0)
}

// 加载新图片
async function addNewCard(cards = batchSize) {
  const next = props.images.slice(start, start + cards)
  start += cards
  if (!next.length) return

  loading.value = true
  const tasks = next.map(
    (img) =>
      new Promise((resolve) => {
        const image = new Image()
        image.src = img
        image.onload = function () {
          resolve({
            success: true,
            src: this.src,
            height: this.height,
            width: this.width,
          })
        }
        image.onerror = function () {
          resolve({
            success: false,
            src: this.src,
          })
        }
      }),
  )
  await Promise.all(tasks).then((loaded) => {
    loaded
      .filter((item) => {
        // 加载失败的图片
        if (!item.success) console.error('图片加载失败', item.src)
        return item.success
      })
      .forEach((item) => {
        if (!item) return
        const minIndex = colHeights.indexOf(Math.min(...colHeights))
        cols.value[minIndex].push(item.src)
        colHeights[minIndex] += item.height // TODO: 可替换成真实高度
      })
  })

  loading.value = false
}

// 懒加载：滚动触发
function handleScroll() {
  const scrollTop = window.scrollY
  const clientHeight = window.innerHeight
  const pubuHeight = pubu.value?.clientHeight ?? 0

  if (scrollTop + clientHeight >= pubuHeight - 200) {
    if (!loading.value && start < props.images.length) {
      console.log('add new card')
      addNewCard()
    }
  }
}

// 打开大图
function onShowLarge(src: string) {
  largeSrc.value = src
  showLarge.value = true
}

onMounted(() => {
  initCols(calcCols())
  addNewCard(40)
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleResize)
})

// 响应式调整
function handleResize() {
  const newCols = calcCols()
  console.log('resize', newCols, cols.value.length)
  if (newCols !== cols.value.length) {
    initCols(newCols)
    start = 0
    addNewCard(40)
  }
}
</script>

<style scoped>
.waterfall-container {
  display: flex;
  flex-direction: column;
  padding: 10px 0;
}
/* 瀑布流容器 */
.waterfall {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
}

/* loading 样式 */
.loading {
  width: 100%;
  text-align: center;
  padding: 12px;
  font-size: 14px;
  color: #666;
}

/* 瀑布流列 */
.pubu {
  display: flex;
  width: 100%;
}
</style>
