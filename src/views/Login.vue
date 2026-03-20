<template>
  <Layout>
    <div class="login-page">
      <div class="login-form">
        <h1>登录</h1>
        <el-form 
          ref="formRef" 
          :model="form" 
          :rules="rules"
          @submit.prevent="handleLogin"
        >
          <el-form-item prop="username">
            <el-input 
              v-model="form.username" 
              placeholder="用户名"
              prefix-icon="User"
            />
          </el-form-item>
          
          <el-form-item prop="password">
            <el-input 
              v-model="form.password" 
              type="password" 
              placeholder="密码"
              prefix-icon="Lock"
              show-password
            />
          </el-form-item>
          
          <el-form-item>
            <el-button 
              type="primary" 
              native-type="submit" 
              style="width: 100%"
              :loading="loading"
            >
              登录
            </el-button>
          </el-form-item>
        </el-form>
        
        <div class="form-footer">
          <p>还没有账号？ <router-link to="/register">立即注册</router-link></p>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, reactive, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { ElMessage } from 'element-plus'
import Layout from '../components/Layout.vue'
import api from '../api'

const router = useRouter()
const userStore = useUserStore()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  try {
    await formRef.value.validate()
    loading.value = true
    
    const response = await api.post('/auth/login', form)
    const { token, userId, username } = response.data
    userStore.setToken(token)
    userStore.setUser({
      id: userId,
      username: username
    })
    
    ElMessage.success('登录成功')
    
    // 使用 window.location.href 强制刷新页面，确保状态正确
    window.location.href = '/'
  } catch (error) {
    ElMessage.error(error.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
  
  .login-form {
    width: 420px;
    padding: 40px;
    background: var(--background-card);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-heavy);
    border: 1px solid rgba(0, 0, 0, 0.04);
    animation: formFadeIn 0.6s ease forwards;
    
    h1 {
      margin: 0 0 32px 0;
      text-align: center;
      font-size: 28px;
      font-weight: 600;
      color: var(--text-primary);
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    :deep(.el-form-item) {
      margin-bottom: 24px;
      
      .el-input__wrapper {
        border-radius: var(--radius-md);
        transition: all var(--transition-normal);
        
        &:hover {
          box-shadow: var(--shadow-medium);
        }
        
        &.is-focus {
          box-shadow: var(--shadow-color);
        }
      }
    }
    
    .el-button {
      width: 100%;
      height: 48px;
      border-radius: var(--radius-md);
      font-size: 16px;
      font-weight: 500;
      background: var(--gradient-primary);
      border: none;
      transition: all var(--transition-normal);
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-color);
      }
      
      &:active {
        transform: translateY(0);
      }
    }
    
    .form-footer {
      text-align: center;
      margin-top: 24px;
      
      p {
        margin: 0;
        color: var(--text-secondary);
        
        a {
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 500;
          transition: all var(--transition-normal);
          
          &:hover {
            color: #66b1ff;
            text-decoration: underline;
          }
        }
      }
    }
  }
}

@keyframes formFadeIn {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (max-width: 768px) {
  .login-page {
    min-height: calc(100vh - 150px);
    padding: 20px;
    
    .login-form {
      width: 100%;
      max-width: 400px;
      padding: 32px 24px;
      
      h1 {
        font-size: 24px;
        margin-bottom: 24px;
      }
      
      :deep(.el-form-item) {
        margin-bottom: 20px;
      }
      
      .el-button {
        height: 44px;
        font-size: 15px;
      }
    }
  }
}

@media (max-width: 480px) {
  .login-page {
    padding: 16px;
    
    .login-form {
      padding: 24px 20px;
      
      h1 {
        font-size: 22px;
        margin-bottom: 20px;
      }
      
      :deep(.el-form-item) {
        margin-bottom: 16px;
      }
      
      .el-button {
        height: 42px;
        font-size: 14px;
      }
      
      .form-footer {
        margin-top: 20px;
        
        p {
          font-size: 13px;
        }
      }
    }
  }
}
</style>