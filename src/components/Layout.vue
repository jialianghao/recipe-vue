<template>
  <div class="layout">
    <header class="header">
      <div class="logo">Recipe & Shopping List</div>
      <nav class="nav">
        <router-link to="/">首页</router-link>
        <router-link to="/recipes">菜谱</router-link>
        <router-link to="/shopping">购物清单</router-link>
        <router-link to="/favorites">收藏</router-link>
      </nav>
      <div class="user-actions">
        <template v-if="userStore.isLoggedIn">
          <el-dropdown>
            <el-button type="text">
              {{ username }}
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <template v-else>
          <router-link to="/login">登录</router-link>
          <router-link to="/register">注册</router-link>
        </template>
      </div>
    </header>
    
    <main class="main">
      <slot></slot>
    </main>
    
    <footer class="footer">
      <p>© 2026 Recipe & Shopping List. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '../stores/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

const username = computed(() => userStore.user?.username || '用户')

const handleLogout = async () => {
  await userStore.logout()
  router.push('/login')
}
</script>

<style scoped lang="scss">
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 32px;
    height: 70px;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(20px);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    position: sticky;
    top: 0;
    z-index: 100;
    transition: all var(--transition-normal);
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    
    &:hover {
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      background: rgba(255, 255, 255, 1);
    }
    
    .logo {
      font-size: 24px;
      font-weight: 800;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transition: all var(--transition-normal);
      letter-spacing: -0.5px;
      
      &:hover {
        transform: scale(1.05) translateY(-1px);
        filter: brightness(1.1);
      }
      
      &:active {
        transform: scale(0.98);
      }
    }
    
    .nav {
      display: flex;
      gap: 8px;
      
      a {
        text-decoration: none;
        color: var(--text-regular);
        font-weight: 500;
        font-size: 15px;
        padding: 10px 18px;
        position: relative;
        transition: all var(--transition-normal);
        border-radius: var(--radius-md);
        
        &::after {
          content: '';
          position: absolute;
          bottom: 6px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: var(--gradient-primary);
          transition: all var(--transition-normal);
          border-radius: 2px;
        }
        
        &:hover {
          color: var(--text-primary);
          background: rgba(102, 126, 234, 0.06);
          transform: translateY(-1px);
          
          &::after {
            width: 60%;
          }
        }
        
        &.router-link-active {
          color: var(--primary-color);
          background: rgba(102, 126, 234, 0.1);
          
          &::after {
            width: 60%;
          }
        }
        
        &:active {
          transform: scale(0.97);
        }
      }
    }
    
    .user-actions {
      display: flex;
      align-items: center;
      gap: 12px;
      
      a {
        text-decoration: none;
        color: var(--text-regular);
        font-size: 14px;
        font-weight: 500;
        transition: all var(--transition-normal);
        padding: 8px 16px;
        border-radius: var(--radius-md);
        border: 1px solid transparent;
        
        &:hover {
          color: var(--primary-color);
          background: rgba(64, 158, 255, 0.08);
          border-color: rgba(64, 158, 255, 0.1);
          transform: translateY(-1px);
        }
        
        &:active {
          transform: scale(0.98);
        }
      }
    }
  }
  
  .main {
    flex: 1;
    padding: 32px;
    background: var(--background-color);
    animation: fadeIn var(--transition-slow);
  }
  
  .footer {
    padding: 32px;
    background: rgba(255, 255, 255, 0.95);
    text-align: center;
    color: var(--text-secondary);
    font-size: 14px;
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    transition: all var(--transition-normal);
    
    &:hover {
      background: rgba(255, 255, 255, 1);
      color: var(--text-regular);
    }
    
    p {
      margin: 0;
      letter-spacing: 0.3px;
    }
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .layout {
    .header {
      padding: 0 16px;
      height: 60px;
      
      .logo {
        font-size: 20px;
      }
      
      .nav {
        gap: 4px;
        
        a {
          font-size: 13px;
          padding: 8px 12px;
          
          &::after {
            height: 1px;
            bottom: 4px;
          }
        }
      }
      
      .user-actions {
        gap: 8px;
        
        a {
          font-size: 12px;
          padding: 6px 12px;
        }
      }
    }
    
    .main {
      padding: 20px;
    }
    
    .footer {
      padding: 20px;
      font-size: 12px;
    }
  }
}

@media (max-width: 480px) {
  .layout {
    .header {
      padding: 0 12px;
      
      .logo {
        font-size: 18px;
      }
      
      .nav {
        gap: 2px;
        
        a {
          font-size: 12px;
          padding: 6px 10px;
        }
      }
      
      .user-actions {
        a {
          padding: 5px 10px;
        }
      }
    }
    
    .main {
      padding: 16px;
    }
    
    .footer {
      padding: 16px;
    }
  }
}
</style>