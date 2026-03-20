<template>
  <div class="search-bar">
    <el-input
      v-model="keyword"
      placeholder="搜索菜谱名称或食材..."
      :prefix-icon="Search"
      clearable
      @input="handleInput"
      @clear="handleClear"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { debounce } from 'lodash'

const emit = defineEmits(['search', 'clear'])

const keyword = ref('')

const handleInput = debounce((value) => {
  emit('search', value)
}, 300)

const handleClear = () => {
  emit('clear')
}
</script>

<style scoped lang="scss">
.search-bar {
  width: 100%;
  max-width: 500px;
  animation: slideDown 0.5s ease forwards;
  opacity: 0;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: var(--gradient-primary);
    border-radius: 26px;
    opacity: 0;
    z-index: -1;
    transition: opacity var(--transition-normal);
    filter: blur(8px);
  }
  
  &:focus-within::before {
    opacity: 0.3;
  }
  
  :deep(.el-input__wrapper) {
    border-radius: 24px;
    box-shadow: var(--shadow-light);
    padding: 8px 16px;
    transition: all var(--transition-normal);
    border: 2px solid transparent;
    background: var(--background-card);
    
    &:hover {
      box-shadow: var(--shadow-medium);
      transform: translateY(-1px);
      border-color: rgba(102, 126, 234, 0.1);
    }
    
    &.is-focus {
      box-shadow: var(--shadow-color), 0 0 0 4px rgba(102, 126, 234, 0.1);
      transform: translateY(-2px);
      border-color: rgba(102, 126, 234, 0.3);
    }
  }
  
  :deep(.el-input__inner) {
    font-size: 15px;
    transition: all var(--transition-normal);
    color: var(--text-primary);
    
    &::placeholder {
      color: var(--text-placeholder);
      transition: color var(--transition-normal);
    }
    
    &:focus::placeholder {
      color: transparent;
    }
  }
  
  :deep(.el-input__prefix) {
    transition: all var(--transition-normal);
    color: var(--text-secondary);
  }
  
  &:hover :deep(.el-input__prefix) {
    transform: scale(1.1);
    color: var(--primary-color);
  }
  
  :deep(.el-input__suffix) {
    .el-input__clear {
      transition: all var(--transition-normal);
      
      &:hover {
        color: var(--danger-color);
        transform: scale(1.1);
      }
    }
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>