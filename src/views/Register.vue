<template>
  <Layout>
    <div class="register-page">
      <div class="register-form">
        <h1>注册</h1>
        <el-form 
          ref="formRef" 
          :model="form" 
          :rules="rules"
          @submit.prevent="handleRegister"
        >
          <el-form-item prop="username">
            <el-input 
              v-model="form.username" 
              placeholder="用户名"
              prefix-icon="User"
            />
          </el-form-item>
          
          <el-form-item prop="email">
            <el-input 
              v-model="form.email" 
              placeholder="邮箱"
              prefix-icon="Message"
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
          
          <el-form-item prop="confirmPassword">
            <el-input 
              v-model="form.confirmPassword" 
              type="password" 
              placeholder="确认密码"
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
              注册
            </el-button>
          </el-form-item>
        </el-form>
        
        <div class="form-footer">
          <p>已有账号？ <router-link to="/login">立即登录</router-link></p>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import Layout from '../components/Layout.vue'
import api from '../api'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const validateConfirmPassword = (rule, value, callback) => {
  if (value !== form.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const handleRegister = async () => {
  try {
    await formRef.value.validate()
    loading.value = true
    
    await api.post('/auth/register', {
      username: form.username,
      email: form.email,
      password: form.password
    })
    
    ElMessage.success('注册成功')
    router.push('/login')
  } catch (error) {
    ElMessage.error(error.message || '注册失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.register-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
  
  .register-form {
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
  .register-page {
    min-height: calc(100vh - 150px);
    padding: 20px;
    
    .register-form {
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
  .register-page {
    padding: 16px;
    
    .register-form {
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