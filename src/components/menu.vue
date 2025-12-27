<script setup>
import { onMounted } from 'vue'
import { useProductStore } from '@/store/productStore'

const props = defineProps({
  Title: {
    type: String,
    default: 'Featured Categories'
  }
})

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchGroups()
})
</script>

<template>
  <div class="flex justify-between items-center p-4">
    <p class="font-bold text-xl text-sky-900">{{ Title }}</p>

    <nav class="flex items-center gap-6 text-gray-600">
      <a class="font-bold text-sky-900 cursor-pointer">All</a>

      <!-- groups is an array of strings -->
      <a v-for="group in productStore.groups"
         :key="group"
         class="hover:text-sky-700 cursor-pointer">
        {{ group }}
      </a>
    </nav>
  </div>
</template>
