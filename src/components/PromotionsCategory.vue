<script setup>
import Promotion from './Promotion.vue';
import { onMounted } from 'vue';
import { defineProps, ref } from 'vue';
import Category from '@/components/Category.vue';
import Menu from '@/components/menu.vue';
import { useProductStore } from '@/store/productStore';
import { storeToRefs } from 'pinia';

defineProps({
  limit: Number
});

const productStore = useProductStore();

const { categories, promotions } = storeToRefs(productStore);

onMounted(() => {
  productStore.fetchCategories();
  productStore.fetchPromotions();
});

</script>

<template>
  <Menu/>

  <div class="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4 p-4">
    <Category
      v-for="(category, index) in categories"
      :key="index"
      :img="category.image"
      :title="category.name"
      :productCount="category.productCount"
      :color="category.color"
    />
  </div>

  <div class="grid sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 p-8 gap-8">
    <Promotion
      v-for="(promotion, index) in promotions"
      :key="index"
      :imgLink="promotion.image"
      :title="promotion.title"
      :bgColor="promotion.color"  
      :btColor="promotion.buttonColor"
      :url="promotion.url"
    />
  </div>
</template>