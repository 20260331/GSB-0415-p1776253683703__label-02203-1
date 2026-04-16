<template>
  <div class="search-box card">
    <div class="search-header">
      <h2 class="search-title">
        <el-icon><Search /></el-icon>
        单词查询
      </h2>
      <p class="search-subtitle">支持英汉互译，输入单词或中文词汇</p>
    </div>

    <div class="search-input-wrapper">
      <div class="search-row">
        <el-input
          ref="inputRef"
          v-model="inputValue"
          size="large"
          :placeholder="isFocused ? '' : '请输入要查询的单词或中文...'"
          clearable
          @keydown="handleKeydown"
          @input="handleInput"
          @focus="handleFocus"
          @blur="handleBlur"
          @clear="handleClear"
        >
          <template #prefix>
            <el-icon><EditPen /></el-icon>
          </template>
        </el-input>
        <el-button 
          type="primary" 
          size="large"
          class="search-btn"
          :loading="store.loading"
          @click="handleSearch"
        >
          <el-icon v-if="!store.loading"><Search /></el-icon>
          翻译
        </el-button>
      </div>

      <!-- 搜索建议下拉 -->
      <div 
        v-if="showSuggestions && store.suggestions.length > 0" 
        class="suggestions-dropdown"
      >
        <div
          v-for="(item, index) in store.suggestions"
          :key="item.word"
          class="suggestion-item"
          :class="{ active: selectedIndex === index }"
          @click="selectSuggestion(item.word)"
          @mouseenter="selectedIndex = index"
        >
          <span class="suggestion-word">{{ item.word }}</span>
          <span class="suggestion-preview">{{ item.preview }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import { useDictionaryStore } from '@/stores/dictionary'

const store = useDictionaryStore()
const inputRef = ref(null)
const inputValue = ref('')
const showSuggestions = ref(false)
const selectedIndex = ref(-1)
const isFocused = ref(false)

// 防抖定时器
let debounceTimer = null

// 处理输入
const handleInput = (value) => {
  store.resetHistoryIndex()
  selectedIndex.value = -1

  // 防抖获取建议
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    if (value && value.length >= 1) {
      store.fetchSuggestions(value)
      showSuggestions.value = true
    } else {
      store.suggestions = []
      showSuggestions.value = false
    }
  }, 300)
}

// 处理键盘事件
const handleKeydown = (e) => {
  if (e.key === 'Enter') {
    e.preventDefault()
    if (selectedIndex.value >= 0 && store.suggestions[selectedIndex.value]) {
      selectSuggestion(store.suggestions[selectedIndex.value].word)
    } else {
      handleSearch()
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (showSuggestions.value && store.suggestions.length > 0) {
      selectedIndex.value = Math.min(selectedIndex.value + 1, store.suggestions.length - 1)
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (showSuggestions.value && store.suggestions.length > 0) {
      if (selectedIndex.value > 0) {
        selectedIndex.value--
      } else {
        selectedIndex.value = -1
      }
    }
  } else if (e.key === 'Escape') {
    showSuggestions.value = false
    selectedIndex.value = -1
  }
}

// 处理搜索
const handleSearch = () => {
  showSuggestions.value = false
  selectedIndex.value = -1
  if (inputValue.value.trim()) {
    store.search(inputValue.value)
  }
}

// 选择建议
const selectSuggestion = (word) => {
  inputValue.value = word
  showSuggestions.value = false
  selectedIndex.value = -1
  store.search(word)
}

// 处理聚焦
const handleFocus = () => {
  isFocused.value = true
  if (inputValue.value && store.suggestions.length > 0) {
    showSuggestions.value = true
  }
}

// 处理失焦
const handleBlur = () => {
  isFocused.value = false
}

// 处理清空
const handleClear = () => {
  store.suggestions = []
  showSuggestions.value = false
  store.resetHistoryIndex()
}

// 点击外部关闭建议
const handleClickOutside = (e) => {
  if (!e.target.closest('.search-input-wrapper')) {
    showSuggestions.value = false
  }
}

// 监听点击事件
watch(showSuggestions, (val) => {
  if (val) {
    document.addEventListener('click', handleClickOutside)
  } else {
    document.removeEventListener('click', handleClickOutside)
  }
})

// 暴露方法供外部调用
defineExpose({
  setInput: (value) => {
    inputValue.value = value
    nextTick(() => {
      inputRef.value?.focus()
    })
  }
})
</script>

<style lang="scss" scoped>
.search-box {
  .search-header {
    margin-bottom: var(--spacing-sm);

    .search-title {
      display: flex;
      align-items: center;
      gap: var(--spacing-xs);
      font-size: 18px;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: var(--spacing-xs);
    }

    .search-subtitle {
      color: var(--text-secondary);
      font-size: 13px;
    }
  }

  [data-theme="dark"] & {
    .search-subtitle {
      color: #9ca3af;
    }
  }

  .search-input-wrapper {
    position: relative;

    .search-row {
      display: flex;
      gap: 0;
      
      .el-input {
        flex: 1;
        
        :deep(.el-input__wrapper) {
          border-radius: var(--radius-base) 0 0 var(--radius-base);
        }
      }
      
      .search-btn {
        border-radius: 0 var(--radius-base) var(--radius-base) 0;
        padding: 0 20px;
      }
    }

    :deep(.el-input-group__append) {
      background-color: var(--primary-color);
      border-color: var(--primary-color);
      
      .el-button {
        color: #fff;
        
        &:hover {
          background-color: var(--primary-light);
        }
      }
    }
  }

  .suggestions-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-base);
    box-shadow: var(--shadow-base);
    margin-top: 4px;
    max-height: 300px;
    overflow-y: auto;
    z-index: 10;

    .suggestion-item {
      padding: var(--spacing-sm) var(--spacing-md);
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      transition: background-color 0.2s;

      &:hover,
      &.active {
        background-color: var(--bg-hover);
      }

      .suggestion-word {
        font-weight: 500;
        color: var(--text-primary);
      }

      .suggestion-preview {
        color: var(--text-secondary);
        font-size: 14px;
        max-width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  }
}
:deep(.el-input-group__append) {
  padding: 0;
  border: none;
  background: transparent;
  
  .el-button {
    height: 100%;
    margin: 0;
    border-radius: 0 var(--radius-base) var(--radius-base) 0;
    border: none;
  }
}

:deep(.el-input-group) {
  display: flex;
  align-items: stretch;
}
</style>
