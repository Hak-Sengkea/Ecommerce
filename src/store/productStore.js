import { defineStore } from 'pinia'
import axios from 'axios'

export const useProductStore = defineStore('productStore', {
  state: () => ({
    groups: [],
    promotions: [],
    categories: [],
    products: [],
  }),

  actions: {
    // Fetch all groups
    async fetchGroups() {
      try {
        const res = await axios.get('http://localhost:3000/api/groups')
        this.groups = res.data
      } catch (error) {
        console.error('Error fetching groups:', error)
        this.error = error.message
      }
    },

    // Fetch promotions
    async fetchPromotions() {
      try {
        const res = await axios.get('http://localhost:3000/api/promotions')
        this.promotions = res.data
      } catch (error) {
        console.error('Error fetching promotions:', error)
      }
    },

    // Fetch categories
    async fetchCategories() {
      try {
        const res = await axios.get('http://localhost:3000/api/categories')
        this.categories = res.data
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    },

    // Fetch products
    async fetchProducts() {
      try {
        const res = await axios.get('http://localhost:3000/api/products')
        this.products = res.data
      } catch (error) {
        console.error('Error fetching products:', error)
      }
    },

    // Bonus: Fetch everything at once
    async fetchAllData() {
      this.loading = true
      try {
        await Promise.all([
          this.fetchGroups(),
          this.fetchPromotions(),
          this.fetchCategories(),
          this.fetchProducts(),
        ])
      } catch (error) {
        console.error('Error in fetchAllData:', error)
      } finally {
        this.loading = false
      }
    },
  },

  getters: {
    // Returns ALL categories for a group
    getCategoriesByGroup: (state) => (groupName) => {
      return state.categories.filter(category => category.group === groupName)
    },

    // Returns ALL products for a group
    getProductsByGroup: (state) => (groupName) => {
      return state.products.filter(product => product.group === groupName)
    },

    // Returns ALL products in a category
    getProductsByCategory: (state) => (categoryName) => {
      return state.products.filter(product => product.category === categoryName)
    },

    // Returns ALL popular products
    getPopularProducts: (state) => {
      return state.products.filter(product => product.countSold > 10)
    },

    // direct access (cleaner in templates)
    popularProducts: (state) => state.products.filter(p => p.countSold > 10),
  },
})