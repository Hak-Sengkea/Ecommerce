<script setup>
import Promotion from './Promotion.vue';
import { onMounted } from 'vue';
import { defineProps, ref } from 'vue';
import Category from '@/components/Category.vue';
import axios from 'axios';

defineProps({
  limit: Number
});

const categories = ref([]);
const promotions = ref([]);

const getCategory = async () => {
  try {
    const response = await axios.get('http://localhost:3000/api/categories');
    categories.value = response.data;
    console.log(response.data);
  } catch (error) {
    console.error('Error fetching category', error);
  }
};

const getPromotion = async () => {
  try {
    const response = await axios.get('http://localhost:3000/api/promotions');
    promotions.value = response.data;
    console.log(response.data);
  } catch (error) {
    console.error('Error fetching promotions', error);
  }
};

onMounted(() => {
  getCategory();
  getPromotion();
});
</script>

<template>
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

  <div class="grid sm:grid-rows-3 md:grid-rows-2 lg:grid-cols-3 p-8 gap-8">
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