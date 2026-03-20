<template>
  <Layout>
    <div class="home">
      <div class="hero-section">
        <h1>发现美味菜谱</h1>
        <p>浏览精选菜谱，轻松管理购物清单，让烹饪变得简单有趣</p>
        <div class="hero-actions">
          <router-link to="/recipes">
            <el-button type="primary" size="large">浏览菜谱</el-button>
          </router-link>
          <router-link to="/shopping">
            <el-button size="large">购物清单</el-button>
          </router-link>
        </div>
      </div>
      
      <div class="featured-recipes">
        <div class="section-header">
          <h2>推荐菜谱</h2>
          <router-link to="/recipes" class="view-all">查看全部</router-link>
        </div>
        
        <div v-if="loading" class="loading-state">
          <el-skeleton :rows="3" animated />
          <el-skeleton :rows="3" animated />
          <el-skeleton :rows="3" animated />
        </div>
        
        <div v-else-if="error" class="error-state">
          <el-alert :title="error" type="error" show-icon />
        </div>
        
        <div v-else-if="recipes.length === 0" class="empty-state">
          <el-empty description="暂无菜谱数据">
            <router-link to="/recipes">
              <el-button type="primary">去发现菜谱</el-button>
            </router-link>
          </el-empty>
        </div>
        
        <div v-else class="recipe-grid">
          <RecipeCard 
            v-for="recipe in recipes" 
            :key="recipe.id" 
            :recipe="recipe"
          />
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRecipeStore } from '../stores/recipe'
import Layout from '../components/Layout.vue'
import RecipeCard from '../components/RecipeCard.vue'

const recipeStore = useRecipeStore()
const { recipes, loading, error } = storeToRefs(recipeStore)

onMounted(() => {
  recipeStore.fetchRecipes()
})
</script>

<style scoped lang="scss">
.home {
  max-width: 1200px;
  margin: 0 auto;
  
  .hero-section {
    text-align: center;
    padding: 80px 20px;
    background: var(--gradient-primary);
    border-radius: var(--radius-xl);
    margin-bottom: 48px;
    color: white;
    position: relative;
    overflow: hidden;
    animation: heroFadeIn 0.8s ease forwards;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
      opacity: 0.5;
    }
    
    h1 {
      margin: 0 0 16px 0;
      font-size: 48px;
      font-weight: 700;
      position: relative;
      animation: slideUp 0.6s ease forwards;
      animation-delay: 0.2s;
      opacity: 0;
    }
    
    p {
      margin: 0 0 32px 0;
      font-size: 18px;
      opacity: 0.9;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
      position: relative;
      animation: slideUp 0.6s ease forwards;
      animation-delay: 0.4s;
      opacity: 0;
    }
    
    .hero-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      position: relative;
      animation: slideUp 0.6s ease forwards;
      animation-delay: 0.6s;
      opacity: 0;
      
      .el-button {
        min-width: 120px;
        border-radius: var(--radius-md);
        transition: all var(--transition-normal);
        box-shadow: var(--shadow-light);
        
        &:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-heavy);
        }
        
        &:active {
          transform: translateY(-1px);
        }
      }
    }
  }
  
  .featured-recipes {
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
      
      h2 {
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
      
      .view-all {
        color: var(--primary-color);
        text-decoration: none;
        font-size: 14px;
        font-weight: 500;
        transition: all var(--transition-normal);
        padding: 8px 16px;
        border-radius: var(--radius-md);
        
        &:hover {
          background: rgba(64, 158, 255, 0.08);
          transform: translateX(4px);
        }
      }
    }
    
    .loading-state {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }
    
    .error-state,
    .empty-state {
      text-align: center;
      padding: 48px;
      background: var(--background-card);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-light);
      animation: fadeIn 0.5s ease forwards;
    }
    
    .recipe-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }
  }
}

@keyframes heroFadeIn {
  from {
    opacity: 0;
    transform: scale(0.98);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .home {
    .hero-section {
      padding: 40px 16px;
      margin-bottom: 32px;
      
      h1 {
        font-size: 28px;
      }
      
      p {
        font-size: 15px;
      }
      
      .hero-actions {
        flex-direction: column;
        align-items: center;
        gap: 12px;
        
        .el-button {
          min-width: 140px;
          height: 44px;
        }
      }
    }
    
    .featured-recipes {
      .section-header {
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
        
        h2 {
          font-size: 22px;
        }
        
        .view-all {
          align-self: flex-end;
        }
      }
      
      .recipe-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }
    }
  }
}

@media (max-width: 480px) {
  .home {
    .hero-section {
      padding: 32px 12px;
      
      h1 {
        font-size: 24px;
      }
      
      p {
        font-size: 14px;
      }
      
      .hero-actions {
        .el-button {
          min-width: 120px;
          height: 40px;
          font-size: 14px;
        }
      }
    }
    
    .featured-recipes {
      .section-header {
        h2 {
          font-size: 20px;
        }
      }
    }
  }
}
</style>