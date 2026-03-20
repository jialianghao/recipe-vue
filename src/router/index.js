import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import RecipeList from '../views/RecipeList.vue'
import RecipeDetail from '../views/RecipeDetail.vue'
import ShoppingList from '../views/ShoppingList.vue'
import Favorites from '../views/Favorites.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/recipes',
    name: 'RecipeList',
    component: RecipeList
  },
  {
    path: '/recipe/:id',
    name: 'RecipeDetail',
    component: RecipeDetail
  },
  {
    path: '/shopping',
    name: 'ShoppingList',
    component: ShoppingList
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: Favorites
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router