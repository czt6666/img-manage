<template>
  <div class="large-viewer">
    <div class="mask" @click="$emit('close')"></div>
    <div class="viewer-content">
      <img :src="src" alt="" />
      <button class="close-btn" @click="$emit('close')">关闭</button>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps({ src: String })
</script>

<style scoped>
.large-viewer {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
}
.viewer-content {
  position: relative;
}
.viewer-content img {
  max-width: 80vw;
  max-height: 80vh;
}
.close-btn {
  position: absolute;
  top: -40px;
  right: 0;
  background: #fff;
  border: none;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 6px;
}
</style>
