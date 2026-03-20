import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getRecipes, getRecipeById } from '../api/recipe'

export const useRecipeStore = defineStore('recipe', () => {
  const recipes = ref([])
  const currentRecipe = ref(null)
  const searchKeyword = ref('')
  const loading = ref(false)
  const error = ref(null)

  const fetchRecipes = async (params = {}) => {
    loading.value = true
    error.value = null
    try {
      const response = await getRecipes(params)
      // 从分页数据中获取菜谱列表
      recipes.value = response.data.records || []
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const fetchRecipeById = async (id) => {
    loading.value = true
    error.value = null
    try {
      const response = await getRecipeById(id)
      currentRecipe.value = response.data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const setSearchKeyword = (keyword) => {
    searchKeyword.value = keyword
  }

  return {
    recipes,
    currentRecipe,
    searchKeyword,
    loading,
    error,
    fetchRecipes,
    fetchRecipeById,
    setSearchKeyword
  }
})