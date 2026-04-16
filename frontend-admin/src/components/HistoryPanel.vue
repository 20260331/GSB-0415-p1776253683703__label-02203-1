<template>
  <div class="history-panel card" ref="panelRef">
    <div class="panel-header">
      <h3 class="panel-title">
        <el-icon><Clock /></el-icon>
        历史记录
      </h3>
      <el-button 
        v-if="store.history.length > 0"
        type="danger" 
        text 
        @click="handleClearHistory"
      >
        <el-icon><Delete /></el-icon>
        清空
      </el-button>
    </div>

    <div class="panel-content">
      <el-scrollbar v-if="store.history.length > 0" max-height="300px" ref="scrollbarRef">
        <div class="history-list">
          <div 
            v-for="(word, index) in store.history" 
            :key="index"
            class="history-item"
            :class="{ active: selectedIndex === index }"
            :ref="el => setItemRef(el, index)"
            @click="handleClick(word, index)"
          >
            <span class="history-word">{{ word }}</span>
            <el-button 
              class="delete-btn"
              type="danger" 
              text 
              size="small"
              @click.stop="handleRemove(word, index)"
            >
              <el-icon><Close /></el-icon>
            </el-button>
          </div>
        </div>
      </el-scrollbar>

      <el-empty 
        v-else 
        description="暂无历史记录"
        :image-size="80"
      />
    </div>

    <div class="panel-footer">
      <p class="tip-text">
        <el-icon><InfoFilled /></el-icon>
        按 ↑↓ 键切换单词
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useDictionaryStore } from '@/stores/dictionary'

const store = useDictionaryStore()
const panelRef = ref(null)
const scrollbarRef = ref(null)
const selectedIndex = ref(-1)
const itemRefs = ref({})

// 设置列表项引用
const setItemRef = (el, index) => {
  if (el) {
    itemRefs.value[index] = el
  }
}

// 滚动到选中项
const scrollToSelected = () => {
  nextTick(() => {
    const item = itemRefs.value[selectedIndex.value]
    if (item) {
      item.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  })
}

// 切换选中并查询（不改变历史顺序）
const selectAndSearch = (index) => {
  if (index >= 0 && index < store.history.length) {
    selectedIndex.value = index
    store.searchFromHistory(store.history[index])
    scrollToSelected()
  }
}

// 全局键盘事件处理
const handleGlobalKeydown = (e) => {
  // 如果焦点在输入框中，不处理
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
    return
  }

  if (store.history.length === 0) return

  if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (selectedIndex.value < store.history.length - 1) {
      selectAndSearch(selectedIndex.value + 1)
    } else if (selectedIndex.value === -1) {
      selectAndSearch(0)
    } else {
      ElMessage.info('已经是最后一条了')
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (selectedIndex.value > 0) {
      selectAndSearch(selectedIndex.value - 1)
    } else if (selectedIndex.value === -1 && store.history.length > 0) {
      selectAndSearch(store.history.length - 1)
    } else if (selectedIndex.value === 0) {
      ElMessage.info('已经是第一条了')
    }
  }
}

// 点击历史单词
const handleClick = (word, index) => {
  selectedIndex.value = index
  store.searchFromHistory(word)
}

// 删除单条历史
const handleRemove = (word, index) => {
  store.removeFromHistory(word)
  // 调整选中索引
  if (selectedIndex.value >= store.history.length) {
    selectedIndex.value = store.history.length - 1
  } else if (selectedIndex.value > index) {
    selectedIndex.value--
  }
  ElMessage.success('已删除')
}

// 清空历史
const handleClearHistory = () => {
  ElMessageBox.confirm(
    '确定要清空所有历史记录吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    store.clearHistory()
    selectedIndex.value = -1
    ElMessage.success('历史记录已清空')
  }).catch(() => {})
}

// 挂载时添加全局键盘监听
onMounted(() => {
  document.addEventListener('keydown', handleGlobalKeydown)
})

// 卸载时移除监听
onUnmounted(() => {
  document.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<style lang="scss" scoped>
.history-panel {
  display: flex;
  flex-direction: column;

  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: var(--spacing-sm);
    border-bottom: 1px solid var(--border-light);
    margin-bottom: var(--spacing-sm);

    .panel-title {
      display: flex;
      align-items: center;
      gap: var(--spacing-xs);
      font-size: 16px;
      font-weight: 600;
      color: var(--text-primary);
    }
  }

  .panel-content {
    flex: 1;
    min-height: 150px;

    .history-list {
      .history-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--spacing-sm) var(--spacing-md);
        border-radius: var(--radius-small);
        cursor: pointer;
        transition: all 0.2s;
        border-left: 3px solid transparent;

        &:hover {
          background: var(--bg-hover);

          .delete-btn {
            opacity: 1;
          }
        }

        &.active {
          background: var(--primary-color);
          color: #fff;
          border-left-color: var(--primary-dark);

          .history-word {
            color: #fff;
          }

          .delete-btn {
            opacity: 1;
            color: #fff;
          }
        }

        .history-word {
          color: var(--text-primary);
          font-size: 14px;
        }

        .delete-btn {
          opacity: 0;
          transition: opacity 0.2s;
        }
      }
    }
  }

  .panel-footer {
    padding-top: var(--spacing-sm);
    border-top: 1px solid var(--border-light);
    margin-top: var(--spacing-sm);

    .tip-text {
      display: flex;
      align-items: center;
      gap: var(--spacing-xs);
      color: var(--text-secondary);
      font-size: 14px;
    }
  }
}
</style>
