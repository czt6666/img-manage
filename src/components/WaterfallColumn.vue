<template>
  <div class="col">
    <WaterfallCard
      v-for="(item, i) in items"
      :key="i"
      :data="item"
      @show-large="$emit('show-large', $event)"
    />
  </div>
</template>

<script lang="ts" setup>
import WaterfallCard from './WaterfallCard.vue'
defineProps({ items: Array })
</script>

<style scoped>
.col {
  flex: 1;
  margin: 0 10px;
}
</style>
