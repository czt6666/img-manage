<template>
  <transition name="fade">
    <div class="large-viewer" v-if="src" @click.self="$emit('close')">
      <div class="viewer-content">
        <img :src="src" alt="" />
        <button class="close-btn" @click="$emit('close')">✕</button>
      </div>
    </div>
  </transition>
</template>

<script lang="ts" setup>
defineProps({
  src: String,
})
</script>

<style scoped>
/* 整个遮罩层淡入淡出 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}

.large-viewer {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.viewer-content {
  position: relative;
  max-width: 95vw;
  max-height: 95vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.viewer-content img {
  max-width: 100%;
  max-height: 100%;
  border-radius: 10px;
  object-fit: contain;
  transform: scale(0.9);
  opacity: 0;
  animation: zoomFadeIn 0.3s forwards;
}

/* 图片缩放淡入效果 */
@keyframes zoomFadeIn {
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.close-btn {
  position: absolute;
  top: -12px;
  right: -12px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 50%;
  font-size: 18px;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  transition:
    background 0.2s,
    transform 0.2s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 1);
  transform: scale(1.1);
}
</style>
