import { defineStore } from 'pinia'
import { ref } from 'vue'
import { 
  getShoppingList, 
  generateShoppingList, 
  updateShoppingItem, 
  clearShoppingList 
} from '../api/shopping'

export const useShoppingStore = defineStore('shopping', () => {
  const shoppingList = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchShoppingList = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await getShoppingList()
      shoppingList.value = response.data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const generateList = async (recipeIds) => {
    loading.value = true
    error.value = null
    try {
      const response = await generateShoppingList(recipeIds)
      shoppingList.value = response.data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const updateItem = async (itemId, data) => {
    try {
      await updateShoppingItem(itemId, data)
      await fetchShoppingList()
    } catch (err) {
      error.value = err.message
    }
  }

  const clearList = async () => {
    try {
      await clearShoppingList()
      shoppingList.value = []
    } catch (err) {
      error.value = err.message
    }
  }

  const toggleItemChecked = async (itemId) => {
    const item = shoppingList.value.find(item => item.id === itemId)
    if (item) {
      await updateItem(itemId, { checked: !item.checked })
    }
  }

  return {
    shoppingList,
    loading,
    error,
    fetchShoppingList,
    generateList,
    updateItem,
    clearList,
    toggleItemChecked
  }
})