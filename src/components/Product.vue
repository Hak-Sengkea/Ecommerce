<script setup>
import { useProductStore } from '@/store/productStore'
import { storeToRefs } from 'pinia'
import { onMounted, computed } from 'vue'

const productStore = useProductStore()
const { products } = storeToRefs(productStore)

onMounted(() => productStore.fetchProducts())

// Helper to get the first image URL safely
const getImageSrc = (product) => {
  try {
    const arr = JSON.parse(product.image || '[]')
    if (arr.length > 0) {
      return `http://localhost:3000/${arr[0].replace(/\\/g, '/')}`
    }
  } catch (e) {
    console.error('Image parse error:', e)
  }
  return '/placeholder-image.jpg'  // fallback image
}

// Compute discounted price
const discountedPrice = (product) => {
  return (product.price * (1 - product.promotionAsPercentage / 100)).toFixed(2)
}
</script>

<template>
  <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 p-4">
    <div
      v-for="product in products"
      :key="product.id"
      class="relative bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-4 flex flex-col"
    >
      <!-- Promotion Badge (like "-17%" or "Hot") -->
      <div
        v-if="product.promotionAsPercentage > 0"
        class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10"
      >
        -{{ product.promotionAsPercentage }}%
      </div>

      <!-- Product Image -->
      <img
        :src="getImageSrc(product)"
        alt="{{ product.name }}"
        class="w-full h-32 md:h-40 object-contain mx-auto mt-6 mb-4"
      />

      <!-- Name -->
      <p class="font-semibold text-sm line-clamp-2">{{ product.name }}</p>

      <!-- Size / Weight (like "500 gram") -->
      <p class="text-xs text-gray-600 mt-1">
        <!-- {{ product.size || '500 gram' }}  adjust if you have real size field -->
      </p>

      <!-- Rating Stars -->
      <div class="flex items-center gap-2 mt-2">
        <vue3-star-ratings
          :model-value="product.rating || 4.0"
          :disable="true"
          :star-size="16"
          active-color="#fbbf24"  
          inactive-color="#d1d5db" 
          :show-rating="false"
        />
        <span class="text-sm text-gray-600">({{ product.rating || 4.0 }})</span>
      </div>

      <!-- Prices -->
      <div class="mt-auto pt-3">
        <div class="flex items-baseline gap-2">
          <span class="text-lg font-bold text-green-600">
            ${{ discountedPrice(product) }}
          </span>
          <span class="text-sm text-gray-500 line-through">
            ${{ product.price }}
          </span>
        </div>
      </div>

      <!-- Add Button (optional) -->
      <button class="mt-3 bg-green-500 text-white rounded-lg py-2 text-sm font-medium hover:bg-green-600">
        Add +
      </button>
    </div>
  </div>
</template>