import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getFavorites, addFavorite, removeFavorite } from '../api/favorite'

export const useFavoriteStore = defineStore('favorite', () => {
  const favorites = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchFavorites = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await getFavorites()
      favorites.value = response.data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const addToFavorites = async (recipeId) => {
    try {
      await addFavorite(recipeId)
      await fetchFavorites()
    } catch (err) {
      error.value = err.message
    }
  }

  const removeFromFavorites = async (recipeId) => {
    try {
      await removeFavorite(recipeId)
      await fetchFavorites()
    } catch (err) {
      error.value = err.message
    }
  }

  const isFavorite = (recipeId) => {
    return favorites.value.some(fav => fav.recipeId === recipeId)
  }

  return {
    favorites,
    loading,
    error,
    fetchFavorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite
  }
})