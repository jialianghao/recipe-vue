<template>
  <Layout>
    <div class="favorites">
      <h1>我的收藏</h1>
      
      <div v-if="favoriteStore.favorites.length === 0" class="empty">
        <p>暂无收藏的菜谱</p>
        <router-link to="/recipes">
          <el-button type="primary">去发现菜谱</el-button>
        </router-link>
      </div>
      
      <div v-else class="recipe-grid">
        <RecipeCard 
          v-for="favorite in favoriteStore.favorites" 
          :key="favorite.recipeId" 
          :recipe="{
            id: favorite.recipeId,
            name: favorite.recipeName,
            imageUrl: favorite.recipeImageUrl,
            description: favorite.recipeDescription
          }"
        />
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { onMounted } from 'vue'
import { useFavoriteStore } from '../stores/favorite'
import Layout from '../components/Layout.vue'
import RecipeCard from '../components/RecipeCard.vue'

const favoriteStore = useFavoriteStore()

onMounted(() => {
  favoriteStore.fetchFavorites()
})
</script>

<style scoped lang="scss">
.favorites {
  max-width: 1200px;
  margin: 0 auto;
  animation: fadeIn 0.5s ease forwards;
  
  h1 {
    margin: 0 0 32px 0;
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
  
  .empty {
    text-align: center;
    padding: 48px;
    background: var(--background-card);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-light);
    border: 1px solid rgba(0, 0, 0, 0.04);
    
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
  .favorites {
    h1 {
      font-size: 24px;
      margin-bottom: 24px;
    }
    
    .empty {
      padding: 32px;
      
      p {
        font-size: 15px;
      }
    }
    
    .recipe-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }
  }
}

@media (max-width: 480px) {
  .favorites {
    h1 {
      font-size: 22px;
      margin-bottom: 20px;
    }
    
    .empty {
      padding: 24px;
      
      p {
        font-size: 14px;
      }
    }
  }
}
</style>