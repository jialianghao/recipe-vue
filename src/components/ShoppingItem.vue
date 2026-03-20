<template>
  <div class="shopping-item" :class="{ checked: item.checked }">
    <el-checkbox 
      v-model="item.checked" 
      @change="handleCheck"
    />
    <div class="item-info">
      <span class="item-name">{{ item.ingredientName }}</span>
      <span class="item-amount">{{ item.quantity }}</span>
    </div>
    <el-button 
      type="text" 
      icon="Delete"
      @click="handleDelete"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['check', 'delete'])

const handleCheck = (checked) => {
  emit('check', { id: props.item.id, checked })
}

const handleDelete = () => {
  emit('delete', props.item.id)
}
</script>

<style scoped lang="scss">
.shopping-item {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
  transition: all var(--transition-normal);
  animation: slideIn 0.3s ease forwards;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--gradient-primary);
    transform: scaleY(0);
    transition: transform var(--transition-normal);
  }
  
  &:hover {
    background: rgba(64, 158, 255, 0.04);
    transform: translateX(4px);
    
    &::before {
      transform: scaleY(1);
    }
  }
  
  &.checked {
    opacity: 0.7;
    background: rgba(103, 194, 58, 0.06);
    
    &::before {
      background: var(--success-color);
      transform: scaleY(1);
    }
    
    .item-name {
      text-decoration: line-through;
      color: var(--text-secondary);
      font-style: italic;
    }
    
    .item-amount {
      text-decoration: line-through;
    }
  }
  
  .el-checkbox {
    :deep(.el-checkbox__input) {
      .el-checkbox__inner {
        width: 20px;
        height: 20px;
        border-radius: var(--radius-sm);
        transition: all var(--transition-normal);
        border: 2px solid var(--border-color);
        
        &:hover {
          border-color: var(--primary-color);
        }
        
        &.is-checked {
          background: var(--gradient-primary);
          border-color: transparent;
          
          &::after {
            border-color: white;
            border-width: 2px;
          }
        }
      }
    }
  }
  
  .item-info {
    flex: 1;
    margin-left: 16px;
    transition: all var(--transition-normal);
    
    .item-name {
      font-weight: 600;
      color: var(--text-primary);
      transition: all var(--transition-normal);
      font-size: 15px;
      margin-bottom: 4px;
    }
    
    .item-amount {
      color: var(--text-secondary);
      font-size: 13px;
      transition: all var(--transition-normal);
      background: rgba(0, 0, 0, 0.03);
      padding: 2px 8px;
      border-radius: var(--radius-sm);
      display: inline-block;
    }
  }
  
  .el-button {
    opacity: 0.4;
    transition: all var(--transition-normal);
    padding: 8px;
    border-radius: var(--radius-md);
    
    &:hover {
      opacity: 1;
      transform: scale(1.15);
      color: var(--danger-color);
      background: rgba(245, 108, 108, 0.08);
    }
    
    &:active {
      transform: scale(0.95);
    }
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (max-width: 768px) {
  .shopping-item {
    padding: 14px 16px;
    
    .item-info {
      .item-name {
        font-size: 14px;
      }
      
      .item-amount {
        font-size: 12px;
      }
    }
  }
}
</style>