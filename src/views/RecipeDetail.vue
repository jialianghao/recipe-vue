<template>
  <Layout>
    <div class="recipe-detail" v-if="recipeStore.currentRecipe">
      <div class="recipe-header">
        <div class="recipe-image">
          <img :src="recipeStore.currentRecipe.imageUrl" :alt="recipeStore.currentRecipe.name" />
        </div>
        <div class="recipe-info">
          <h1>{{ recipeStore.currentRecipe.name }}</h1>
          <p class="description">{{ recipeStore.currentRecipe.description }}</p>
          <div class="actions">
            <el-button 
              type="primary" 
              @click="addToShoppingList"
            >
              加入购物清单
            </el-button>
            <el-button 
              :type="isFavorite ? 'warning' : 'default'"
              @click="toggleFavorite"
            >
              {{ isFavorite ? '已收藏' : '收藏' }}
            </el-button>
          </div>
        </div>
      </div>
      
      <div class="recipe-content">
        <div class="ingredients">
          <IngredientList :ingredients="recipeStore.currentRecipe.ingredients" />
        </div>
        
        <div class="steps">
          <h3>烹饪步骤</h3>
          <ol>
            <li v-for="(step, index) in stepsList" :key="index">
              {{ step }}
            </li>
          </ol>
        </div>
      </div>
    </div>
    
    <div v-else-if="recipeStore.loading" class="loading">
      <el-loading :fullscreen="false" />
    </div>
    
    <div v-else-if="recipeStore.error" class="error">
      {{ recipeStore.error }}
    </div>
  </Layout>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useRecipeStore } from '../stores/recipe'
import { useFavoriteStore } from '../stores/favorite'
import { useShoppingStore } from '../stores/shopping'
import Layout from '../components/Layout.vue'
import IngredientList from '../components/IngredientList.vue'

const route = useRoute()
const recipeStore = useRecipeStore()
const favoriteStore = useFavoriteStore()
const shoppingStore = useShoppingStore()

const isFavorite = computed(() => 
  recipeStore.currentRecipe && 
  favoriteStore.isFavorite(recipeStore.currentRecipe.id)
)

const stepsList = computed(() => {
  if (!recipeStore.currentRecipe || !recipeStore.currentRecipe.steps) {
    return []
  }
  // 将步骤字符串分割成数组
  return recipeStore.currentRecipe.steps.split(/[。！？；]/).filter(step => step.trim())
})

onMounted(() => {
  recipeStore.fetchRecipeById(route.params.id)
})

const toggleFavorite = () => {
  if (isFavorite.value) {
    favoriteStore.removeFromFavorites(recipeStore.currentRecipe.id)
  } else {
    favoriteStore.addToFavorites(recipeStore.currentRecipe.id)
  }
}

const addToShoppingList = () => {
  shoppingStore.generateList([recipeStore.currentRecipe.id])
}
</script>

<style scoped lang="scss">
.recipe-detail {
  max-width: 800px;
  margin: 0 auto;
  animation: fadeIn 0.5s ease forwards;
  
  .recipe-header {
    display: flex;
    gap: 32px;
    margin-bottom: 40px;
    background: var(--background-card);
    border-radius: var(--radius-xl);
    padding: 24px;
    box-shadow: var(--shadow-light);
    border: 1px solid rgba(0, 0, 0, 0.04);
    
    .recipe-image {
      width: 320px;
      height: 220px;
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-medium);
      transition: all var(--transition-normal);
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform var(--transition-slow);
      }
      
      &:hover {
        transform: scale(1.02);
        box-shadow: var(--shadow-heavy);
        
        img {
          transform: scale(1.05);
        }
      }
    }
    
    .recipe-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      
      h1 {
        margin: 0 0 16px 0;
        font-size: 32px;
        font-weight: 700;
        color: var(--text-primary);
        background: var(--gradient-primary);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      
      .description {
        margin: 0 0 24px 0;
        color: var(--text-regular);
        line-height: 1.6;
        font-size: 16px;
      }
      
      .actions {
        display: flex;
        gap: 12px;
        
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
    }
  }
  
  .recipe-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    
    .steps {
      background: var(--background-card);
      border-radius: var(--radius-lg);
      padding: 24px;
      box-shadow: var(--shadow-light);
      border: 1px solid rgba(0, 0, 0, 0.04);
      
      h3 {
        margin: 0 0 20px 0;
        font-size: 20px;
        font-weight: 600;
        color: var(--text-primary);
        position: relative;
        padding-bottom: 12px;
        
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 3px;
          background: var(--gradient-primary);
          border-radius: 2px;
        }
      }
      
      ol {
        padding-left: 24px;
        
        li {
          margin-bottom: 16px;
          line-height: 1.6;
          color: var(--text-regular);
          position: relative;
          transition: all var(--transition-normal);
          
          &:hover {
            color: var(--text-primary);
            padding-left: 8px;
          }
          
          &::marker {
            color: var(--primary-color);
            font-weight: 600;
          }
        }
      }
    }
  }
}

.loading,
.error {
  text-align: center;
  padding: 48px;
  color: var(--text-secondary);
  font-size: 16px;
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
  .recipe-detail {
    .recipe-header {
      flex-direction: column;
      gap: 20px;
      padding: 20px;
      
      .recipe-image {
        width: 100%;
        height: 200px;
      }
      
      .recipe-info {
        h1 {
          font-size: 26px;
        }
        
        .description {
          font-size: 15px;
        }
        
        .actions {
          flex-direction: column;
          gap: 10px;
          
          .el-button {
            width: 100%;
          }
        }
      }
    }
    
    .recipe-content {
      grid-template-columns: 1fr;
      gap: 20px;
      
      .steps {
        padding: 20px;
        
        h3 {
          font-size: 18px;
        }
        
        ol {
          padding-left: 20px;
          
          li {
            font-size: 15px;
          }
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .recipe-detail {
    .recipe-header {
      padding: 16px;
      
      .recipe-image {
        height: 180px;
      }
      
      .recipe-info {
        h1 {
          font-size: 24px;
        }
        
        .description {
          font-size: 14px;
        }
      }
    }
    
    .recipe-content {
      .steps {
        padding: 16px;
        
        h3 {
          font-size: 17px;
        }
        
        ol {
          li {
            font-size: 14px;
          }
        }
      }
    }
  }
}
</style>