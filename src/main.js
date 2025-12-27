import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './assets/main.css'
import vue3StarRatings from 'vue3-star-ratings'  // ← add this
import App from './App.vue'
import router from './router'

const app = createApp(App)
const pinia = createPinia()
app.component('vue3-star-ratings', vue3StarRatings)  // ← add this
app.use(router)
app.use(pinia)

app.mount('#app')
