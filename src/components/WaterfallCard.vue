<template>
  <div class="item">
    <div class="card">
      <div class="img">
        <img :src="data" :alt="data" @click="handleClick" />
      </div>
      <!-- <div class="card-content">
        <h4>{{ data }}</h4>
      </div> -->
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  data: { type: String, required: true },
})
const emit = defineEmits(['show-large'])

function handleClick() {
  emit('show-large', props.data)
}
</script>

<style scoped>
.item {
  overflow: hidden;
  width: 100%;
  border-radius: 10px;
  margin-bottom: 20px;
  box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
}
.card {
  overflow: hidden;
}
.img img {
  width: 100%;
  border-radius: 8px;
  cursor: pointer;
}
.card-content {
  padding: 8px;
}
</style>
