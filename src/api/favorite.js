import api from './index'
import { mockRecipes } from '../mock'

let favorites = []

// 使用模拟数据（注释掉以使用真实API）
// export const getFavorites = () => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve({ data: favorites })
//     }, 300)
//   })
// }
//
// export const addFavorite = (recipeId) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const recipe = mockRecipes.find(r => r.id === recipeId)
//       if (recipe && !favorites.find(f => f.id === recipeId)) {
//         favorites.push(recipe)
//       }
//       resolve({ data: { success: true } })
//     }, 300)
//   })
// }
//
// export const removeFavorite = (recipeId) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       favorites = favorites.filter(f => f.id !== recipeId)
//       resolve({ data: { success: true } })
//     }, 300)
//   })
// }

// 真实 API 调用
export const getFavorites = () => {
  return api.get('/favorites')
}

export const addFavorite = (recipeId) => {
  return api.post(`/favorites/${recipeId}`)
}

export const removeFavorite = (recipeId) => {
  return api.delete(`/favorites/${recipeId}`)
}