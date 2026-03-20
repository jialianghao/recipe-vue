<template>
  <Layout>
    <div class="recipe-list">
      <div class="page-header">
        <h1>菜谱大全</h1>
        <p>发现美味菜谱，让烹饪变得简单有趣</p>
      </div>
      
      <div class="search-section">
        <SearchBar 
          @search="handleSearch"
          @clear="handleClear"
        />
      </div>
      
      <div v-if="recipeStore.loading" class="loading-state">
        <el-skeleton :rows="3" animated />
        <el-skeleton :rows="3" animated />
        <el-skeleton :rows="3" animated />
      </div>
      
      <div v-else-if="recipeStore.error" class="error-state">
        <el-alert :title="recipeStore.error" type="error" show-icon />
      </div>
      
      <div v-else-if="recipeStore.recipes.length === 0" class="empty-state">
        <el-empty description="没有找到相关菜谱">
          <el-button type="primary" @click="handleClear">查看全部菜谱</el-button>
        </el-empty>
      </div>
      
      <div v-else class="recipe-grid">
        <RecipeCard 
          v-for="recipe in recipeStore.recipes" 
          :key="recipe.id" 
          :recipe="recipe"
        />
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRecipeStore } from '../stores/recipe'
import Layout from '../components/Layout.vue'
import SearchBar from '../components/SearchBar.vue'
import RecipeCard from '../components/RecipeCard.vue'

const recipeStore = useRecipeStore()

onMounted(() => {
  recipeStore.fetchRecipes()
})

const handleSearch = (keyword) => {
  recipeStore.setSearchKeyword(keyword)
  recipeStore.fetchRecipes({ keyword })
}

const handleClear = () => {
  recipeStore.setSearchKeyword('')
  recipeStore.fetchRecipes()
}
</script>

<style scoped lang="scss">
.recipe-list {
  max-width: 1200px;
  margin: 0 auto;
  animation: fadeIn 0.5s ease forwards;
  
  .page-header {
    text-align: center;
    margin-bottom: 40px;
    
    h1 {
      margin: 0 0 12px 0;
      font-size: 36px;
      font-weight: 700;
      color: var(--text-primary);
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    p {
      margin: 0;
      color: var(--text-regular);
      font-size: 16px;
    }
  }
  
  .search-section {
    margin-bottom: 40px;
    display: flex;
    justify-content: center;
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
    border: 1px solid rgba(0, 0, 0, 0.04);
    animation: fadeIn 0.5s ease forwards;
    
    .el-button {
      border-radius: var(--radius-md);
      transition: all var(--transition-normal);
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-color);
      }
    }
  }
  
  .recipe-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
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
  .recipe-list {
    .page-header {
      margin-bottom: 32px;
      
      h1 {
        font-size: 28px;
      }
      
      p {
        font-size: 14px;
      }
    }
    
    .search-section {
      margin-bottom: 32px;
    }
    
    .recipe-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }
  }
}

@media (max-width: 480px) {
  .recipe-list {
    .page-header {
      h1 {
        font-size: 24px;
      }
      
      p {
        font-size: 13px;
      }
    }
    
    .search-section {
      margin-bottom: 24px;
    }
  }
}
</style>