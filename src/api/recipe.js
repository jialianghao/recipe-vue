import api from './index'
import { mockRecipes } from '../mock'

// 使用模拟数据（注释掉以使用真实API）
// export const getRecipes = (params = {}) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       let recipes = [...mockRecipes]
//       
//       if (params.keyword) {
//         const keyword = params.keyword.toLowerCase()
//         recipes = recipes.filter(recipe => 
//           recipe.name.toLowerCase().includes(keyword) ||
//           recipe.ingredients.some(ing => ing.name.toLowerCase().includes(keyword))
//         )
//       }
//       
//       resolve({ data: recipes })
//     }, 300)
//   })
// }
//
// export const getRecipeById = (id) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const recipe = mockRecipes.find(r => r.id === parseInt(id))
//       if (recipe) {
//         resolve({ data: recipe })
//       } else {
//         reject(new Error('菜谱不存在'))
//       }
//     }, 300)
//   })
// }

// 真实 API 调用
export const getRecipes = (params = {}) => {
  return api.get('/recipes', { params })
}

export const getRecipeById = (id) => {
  return api.get(`/recipes/${id}`)
}