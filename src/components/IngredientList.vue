<template>
  <div class="ingredient-list">
    <h3>食材清单</h3>
    <ul>
      <li v-for="(ingredient, index) in ingredients" :key="index">
        <span class="ingredient-name">{{ ingredient.name }}</span>
        <span class="ingredient-amount">{{ ingredient.quantity }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  ingredients: {
    type: Array,
    required: true
  }
})
</script>

<style scoped lang="scss">
.ingredient-list {
  background: var(--background-card);
  border-radius: var(--radius-lg);
  padding: 24px;
  box-shadow: var(--shadow-light);
  border: 1px solid rgba(0, 0, 0, 0.04);
  
  h3 {
    margin: 0 0 20px 0;
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
    position: relative;
    padding-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 10px;
    
    &::before {
      content: '🥗';
      font-size: 20px;
    }
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 50px;
      height: 3px;
      background: var(--gradient-primary);
      border-radius: 2px;
    }
  }
  
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 16px;
      margin-bottom: 8px;
      border-radius: var(--radius-md);
      transition: all var(--transition-normal);
      animation: fadeIn 0.5s ease forwards;
      opacity: 0;
      background: rgba(0, 0, 0, 0.02);
      border: 1px solid transparent;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      &:hover {
        background: rgba(64, 158, 255, 0.06);
        transform: translateX(6px);
        border-color: rgba(64, 158, 255, 0.1);
        box-shadow: var(--shadow-light);
      }
      
      .ingredient-name {
        font-weight: 600;
        color: var(--text-primary);
        transition: color var(--transition-normal);
        font-size: 15px;
        
        &::before {
          content: '';
          display: inline-block;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--gradient-primary);
          margin-right: 10px;
        }
      }
      
      .ingredient-amount {
        color: var(--primary-color);
        font-weight: 600;
        font-size: 14px;
        transition: all var(--transition-normal);
        background: rgba(64, 158, 255, 0.08);
        padding: 4px 12px;
        border-radius: var(--radius-md);
        
        &:hover {
          background: rgba(64, 158, 255, 0.15);
          transform: scale(1.05);
        }
      }
    }
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .ingredient-list {
    padding: 20px;
    
    h3 {
      font-size: 17px;
    }
    
    ul li {
      padding: 12px 14px;
      
      .ingredient-name {
        font-size: 14px;
      }
      
      .ingredient-amount {
        font-size: 13px;
      }
    }
  }
}
</style>