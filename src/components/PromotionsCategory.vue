<script setup>
import Promotion from './Promotion.vue';
import { onMounted } from 'vue';
import { defineProps,ref } from 'vue'
import Category from '@/components/Category.vue'
import axios from 'axios';

defineProps ({
  limit: Number
})

// const categories = ref([]);
// const promotions = ref([]);


const getCategory = async () => {
  try {
    await axios.get('http://localhost:3000/api/categories')
    categories = response.data
    console.log(response.data)
  } catch (error) {
    console.error('Error fetching category',error)
  }
}

onMounted(async()=>{
  try {
    getCategory();
  } catch (error) {
    console.error('error',error);
  }
})
const categories = [
  { imgLink: 'orange', description: 'Orange Cake', amount: 14 },
  {
    imgLink: 'hamburger',
    description: 'Cake & Milk',
    amount: 10,
    border: 'border-yellow-500',
    bg: 'bg-orange-50',
  },
  { imgLink: 'apple', description: 'Banana Muffin', amount: 7 },
  {
    imgLink: 'wtf',
    description: 'Cake & Milk',
    amount: 10,
    border: 'border-blue-500',
    bg: 'bg-blue-50',
  },
  {
    imgLink: 'Kiwi',
    description: 'Kiwi',
    amount: 10,
    border: 'border-green-500',
    bg: 'bg-green-50',
  },
  {
    imgLink: 'Nom',
    description: 'Snack',
    amount: 10,
    border: 'border-yellow-500',
    bg: 'bg-yellow-50',
  },
  {
    imgLink: 'lettuce',
    description: 'Vegetable',
    amount: 10,
    border: 'border-green-500',
    bg: 'bg-green-50',
  },
  {
    imgLink: 'sangbang',
    description: 'Salt',
    amount: 10,
    border: 'border-yellow-500',
    bg: 'bg-yellow-50',
  },
  {
    imgLink: 'grape',
    description: 'Cake & Milk',
    amount: 10,
    border: 'border-green-500',
    bg: 'bg-red-50',
  },
  {
    imgLink: 'headphone',
    description: 'Cake & Milk',
    amount: 10,
    border: 'border-green-500',
    bg: 'bg-red-50',
  },
]

const promotions = [
  {imgLink:'Vegetables' , title: 'Make Your breakfast Healthy and Easy' , btColor: 'bg-green-500'},
  {imgLink:'Dairy' , title: 'Make Your breakfast Healthy and Easy' },
  {imgLink:'ingredient' , title: 'Make Your breakfast Healthy and Easy' , btColor: 'bg-pink-500' , hoverColor: 'hover:bg-pink-400'},

]

</script>

<template>

    <div class="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4 p-4"
>
    <Category
      v-for="(category, index) in categories.slice(0,limit || categories.length)"
      :key="index"
      :imgLink="category.imgLink"
      :description="category.description"
      :amount="category.amount"
      :border="category.border"
      :bg="category.bg"
    />
  </div>

<div class="grid sm:grid-rows-3 md:grid-rows-2 lg:grid-cols-3 p-8 gap-8">
  <Promotion v-for="(promotion,index) in promotions"
    :key="index"
    :imgLink="promotion.imgLink"
    :title="promotion.title"
    :btColor="promotion.btColor"
    :hoverColor="promotion.hoverColor"
  />
</div>
</template>