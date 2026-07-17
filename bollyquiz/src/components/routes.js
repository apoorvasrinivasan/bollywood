import { createWebHistory, createRouter } from 'vue-router'
import Hangman from '../games/hangman.vue'
import Home from '../components/HelloWorld.vue'
const routes = [{
    path: '/',
    component: Home,
    name: 'Home'
  },{
    path: '/hangman',
    name: 'HangmanRoute',
    component: Hangman
  }
]

 const router = createRouter({
  history: createWebHistory(),
  linkActiveClass: 'p-active',
  linkExactActiveClass: 'p-active',
  routes,
})

export default router