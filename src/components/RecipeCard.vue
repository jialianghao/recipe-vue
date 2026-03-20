<template>
  <div class="recipe-card" @click="goToDetail">
    <div class="recipe-image">
      <img :src="recipe.imageUrl" :alt="recipe.name" />
    </div>
    <div class="recipe-info">
      <h3 class="recipe-name">{{ recipe.name }}</h3>
      <p class="recipe-desc">{{ recipe.description }}</p>
      <div class="recipe-actions">
        <el-button 
          type="text" 
          :icon="isFavorite ? 'Star' : 'StarFilled'"
          @click.stop="toggleFavorite"
        >
          {{ isFavorite ? '已收藏' : '收藏' }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoriteStore } from '../stores/favorite'

const props = defineProps({
  recipe: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const favoriteStore = useFavoriteStore()

const isFavorite = computed(() => favoriteStore.isFavorite(props.recipe.id))

const goToDetail = () => {
  router.push(`/recipe/${props.recipe.id}`)
}

const toggleFavorite = () => {
  if (isFavorite.value) {
    favoriteStore.removeFromFavorites(props.recipe.id)
  } else {
    favoriteStore.addToFavorites(props.recipe.id)
  }
}
</script>

<style scoped lang="scss">
.recipe-card {
  background: var(--background-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-light);
  border: 1px solid rgba(0, 0, 0, 0.04);
  animation: slideUp 0.5s ease forwards;
  opacity: 0;
  position: relative;
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: var(--shadow-heavy), 0 0 20px rgba(102, 126, 234, 0.15);
    border-color: rgba(102, 126, 234, 0.2);
    
    .recipe-image img {
      transform: scale(1.1);
    }
    
    .recipe-actions .el-button {
      opacity: 1;
      transform: translateY(0);
    }
    
    .recipe-name {
      color: var(--primary-color);
    }
  }
  
  &:active {
    transform: translateY(-4px) scale(1.01);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--gradient-primary);
    opacity: 0;
    transition: opacity var(--transition-normal);
  }
  
  &:hover::before {
    opacity: 1;
  }
  
  .recipe-image {
    width: 100%;
    height: 180px;
    overflow: hidden;
    position: relative;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform var(--transition-slow);
    }
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 40px;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.1));
      opacity: 0;
      transition: opacity var(--transition-normal);
    }
    
    &:hover::after {
      opacity: 1;
    }
  }
  
  .recipe-info {
    padding: 20px;
    
    .recipe-name {
      margin: 0 0 8px 0;
      font-size: 18px;
      font-weight: 600;
      color: var(--text-primary);
      line-height: 1.3;
      transition: color var(--transition-normal);
      position: relative;
      display: inline-block;
      
      &::after {
        content: '';
        position: absolute;
        bottom: -2px;
        left: 0;
        width: 0;
        height: 2px;
        background: var(--gradient-primary);
        transition: width var(--transition-normal);
      }
      
      &:hover::after {
        width: 100%;
      }
    }
    
    .recipe-desc {
      margin: 0 0 16px 0;
      font-size: 14px;
      color: var(--text-regular);
      line-height: 1.6;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      transition: color var(--transition-normal);
      
      &:hover {
        color: var(--text-primary);
      }
    }
    
    .recipe-actions {
      display: flex;
      justify-content: flex-end;
      position: relative;
      
      .el-button {
        padding: 4px 8px;
        height: auto;
        opacity: 0.7;
        transform: translateY(5px);
        transition: all var(--transition-normal);
        border-radius: var(--radius-sm);
        background: rgba(230, 162, 60, 0.08);
        
        &:hover {
          color: var(--warning-color);
          transform: translateY(0) scale(1.05);
          background: rgba(230, 162, 60, 0.15);
        }
        
        &:active {
          transform: scale(0.98);
        }
      }
    }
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

@media (max-width: 768px) {
  .recipe-card {
    .recipe-image {
      height: 160px;
    }
    
    .recipe-info {
      padding: 16px;
      
      .recipe-name {
        font-size: 16px;
      }
      
      .recipe-desc {
        font-size: 13px;
        line-height: 1.5;
      }
    }
  }
}

@media (max-width: 480px) {
  .recipe-card {
    .recipe-image {
      height: 140px;
    }
    
    .recipe-info {
      padding: 14px;
      
      .recipe-name {
        font-size: 15px;
      }
      
      .recipe-desc {
        font-size: 12px;
        -webkit-line-clamp: 2;
      }
    }
  }
}
</style>