<template>
  <Layout>
    <div class="shopping-list">
      <div class="header">
        <h1>购物清单</h1>
        <el-button 
          type="danger" 
          @click="clearList"
          :disabled="shoppingStore.shoppingList.length === 0"
        >
          清空清单
        </el-button>
      </div>
      
      <div class="list-container">
        <div v-if="shoppingStore.shoppingList.length === 0" class="empty">
          <p>购物清单为空</p>
          <router-link to="/recipes">
            <el-button type="primary">去添加菜谱</el-button>
          </router-link>
        </div>
        
        <div v-else>
          <ShoppingItem
            v-for="item in shoppingStore.shoppingList"
            :key="item.id"
            :item="item"
            @check="handleCheck"
            @delete="handleDelete"
          />
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { onMounted } from 'vue'
import { useShoppingStore } from '../stores/shopping'
import Layout from '../components/Layout.vue'
import ShoppingItem from '../components/ShoppingItem.vue'

const shoppingStore = useShoppingStore()

onMounted(() => {
  shoppingStore.fetchShoppingList()
})

const handleCheck = ({ id, checked }) => {
  shoppingStore.updateItem(id, { checked })
}

const handleDelete = (id) => {
  shoppingStore.updateItem(id, { deleted: true })
}

const clearList = () => {
  shoppingStore.clearList()
}
</script>

<style scoped lang="scss">
.shopping-list {
  max-width: 600px;
  margin: 0 auto;
  animation: fadeIn 0.5s ease forwards;
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;
    
    h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 600;
      color: var(--text-primary);
      position: relative;
      
      &::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 0;
        width: 40px;
        height: 3px;
        background: var(--gradient-primary);
        border-radius: 2px;
      }
    }
    
    .el-button {
      border-radius: var(--radius-md);
      transition: all var(--transition-normal);
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-medium);
      }
      
      &:active {
        transform: translateY(0);
      }
    }
  }
  
  .list-container {
    background: var(--background-card);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-light);
    overflow: hidden;
    border: 1px solid rgba(0, 0, 0, 0.04);
    
    .empty {
      text-align: center;
      padding: 48px;
      
      p {
        margin: 0 0 16px 0;
        color: var(--text-secondary);
        font-size: 16px;
      }
      
      .el-button {
        border-radius: var(--radius-md);
        transition: all var(--transition-normal);
        
        &:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-color);
        }
      }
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
  .shopping-list {
    max-width: 100%;
    padding: 0 16px;
    
    .header {
      flex-direction: column;
      gap: 16px;
      align-items: flex-start;
      margin-bottom: 24px;
      
      h1 {
        font-size: 24px;
      }
      
      .el-button {
        width: 100%;
      }
    }
    
    .list-container {
      .empty {
        padding: 32px;
        
        p {
          font-size: 15px;
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .shopping-list {
    padding: 0 12px;
    
    .header {
      h1 {
        font-size: 22px;
      }
    }
    
    .list-container {
      .empty {
        padding: 24px;
        
        p {
          font-size: 14px;
        }
      }
    }
  }
}
</style>