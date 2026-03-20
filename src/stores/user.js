import { defineStore } from 'pinia'
import { ref } from 'vue'
import { logout as logoutApi, getUserInfo } from '../api/auth'

export const useUserStore = defineStore('user', () => {
  // 从localStorage恢复用户信息
  const storedUser = localStorage.getItem('user')
  const user = ref(storedUser ? JSON.parse(storedUser) : null)
  const token = ref(localStorage.getItem('token') || '')
  const isLoggedIn = ref(!!token.value)

  const setToken = (newToken) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
    isLoggedIn.value = true
  }

  const setUser = (userData) => {
    user.value = userData
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData))
    } else {
      localStorage.removeItem('user')
    }
  }

  const fetchUserInfo = async () => {
    if (!token.value) return
    
    try {
      const response = await getUserInfo()
      setUser(response.data)
    } catch (error) {
      console.error('获取用户信息失败:', error)
      // 如果是401错误，清除本地token，但不跳转
      if (error.message.includes('401') || error.message.includes('未登录')) {
        token.value = ''
        isLoggedIn.value = false
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }
  }

  const logout = async () => {
    try {
      // 调用后端退出登录接口
      await logoutApi()
    } catch (error) {
      console.error('退出登录失败:', error)
    } finally {
      // 无论后端是否成功，都清除本地状态
      token.value = ''
      user.value = null
      isLoggedIn.value = false
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }

  return {
    user,
    token,
    isLoggedIn,
    setToken,
    setUser,
    fetchUserInfo,
    logout
  }
})