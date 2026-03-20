import api from './index'

// 用户登录
export const login = (data) => {
  return api.post('/auth/login', data)
}

// 用户注册
export const register = (data) => {
  return api.post('/auth/register', data)
}

// 用户退出登录
export const logout = () => {
  return api.post('/auth/logout')
}

// 获取当前用户信息
export const getUserInfo = () => {
  return api.get('/user/info')
}