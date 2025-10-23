import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PlayersView from '../views/PlayersView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/players', component: PlayersView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
