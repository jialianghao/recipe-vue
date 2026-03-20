import api from './index'
import { mockShoppingList, mockRecipes } from '../mock'

let shoppingList = [...mockShoppingList]

// 使用模拟数据（注释掉以使用真实API）
// export const getShoppingList = () => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve({ data: shoppingList })
//     }, 300)
//   })
// }
//
// export const generateShoppingList = (recipeIds) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       // 合并食材逻辑
//       const ingredients = []
//       recipeIds.forEach(id => {
//         const recipe = mockRecipes.find(r => r.id === id)
//         if (recipe) {
//           recipe.ingredients.forEach(ing => {
//             const existing = ingredients.find(i => i.name === ing.name)
//             if (existing) {
//               existing.amount = `${existing.amount} + ${ing.amount}`
//             } else {
//               ingredients.push({
//                 id: Date.now() + Math.random(),
//                 name: ing.name,
//                 amount: ing.amount,
//                 checked: false
//               })
//             }
//           })
//         }
//       })
//       
//       shoppingList = [...shoppingList, ...ingredients]
//       resolve({ data: shoppingList })
//     }, 300)
//   })
// }
//
// export const updateShoppingItem = (itemId, data) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const index = shoppingList.findIndex(item => item.id === itemId)
//       if (index !== -1) {
//         shoppingList[index] = { ...shoppingList[index], ...data }
//       }
//       resolve({ data: { success: true } })
//     }, 300)
//   })
// }
//
// export const clearShoppingList = () => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       shoppingList = []
//       resolve({ data: { success: true } })
//     }, 300)
//   })
// }

// 真实 API 调用
export const getShoppingList = () => {
  return api.get('/shopping')
}

export const generateShoppingList = (recipeIds) => {
  return api.post('/shopping/generate', { recipeIds })
}

export const updateShoppingItem = (itemId, data) => {
  return api.put(`/shopping/${itemId}`, data)
}

export const clearShoppingList = () => {
  return api.delete('/shopping')
}