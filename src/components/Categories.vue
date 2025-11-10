<script setup>
import { defineProps } from 'vue'
import Category from '@/components/Category.vue'

defineProps ({
  limit: Number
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
</template>