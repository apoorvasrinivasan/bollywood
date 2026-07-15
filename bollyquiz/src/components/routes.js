import { createWebHistory, createRouter } from 'vue-router'
import Hangman from '../games/hangman.vue'
import Home from '../components/HelloWorld.vue'
const routes = [{
    path: '/',
    component: Home
  },{
    path: '/hangman',
    component: Hangman
  }
]

 const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router