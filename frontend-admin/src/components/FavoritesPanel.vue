<template>
  <div class="favorites-panel card">
    <div class="panel-header">
      <h3 class="panel-title">
        <el-icon><Star /></el-icon>
        生词本
      </h3>
    </div>

    <div class="filter-bar">
      <el-radio-group v-model="currentFilter" size="small" @change="handleFilterChange">
        <el-radio-button value="all">全部</el-radio-button>
        <el-radio-button :value="store.LEARNING_STATUS.NOT_MASTERED">未掌握</el-radio-button>
        <el-radio-button :value="store.LEARNING_STATUS.LEARNING">学习中</el-radio-button>
        <el-radio-button :value="store.LEARNING_STATUS.MASTERED">已掌握</el-radio-button>
      </el-radio-group>
    </div>

    <div class="panel-content">
      <el-scrollbar v-if="store.filteredFavorites.length > 0" max-height="300px">
        <div class="favorites-list">
          <div 
            v-for="(item, index) in store.filteredFavorites" 
            :key="item.word"
            class="favorite-item"
            @click="handleSearch(item.word)"
          >
            <div class="favorite-info">
              <div class="favorite-word-row">
                <span class="favorite-word">{{ item.word }}</span>
                <el-tag 
                  :type="getStatusType(item.learningStatus)" 
                  size="small"
                  class="status-tag"
                >
                  {{ store.LEARNING_STATUS_LABELS[item.learningStatus] }}
                </el-tag>
              </div>
              <span v-if="item.translations?.length" class="favorite-translation">
                {{ item.translations.slice(0, 2).join('、') }}
              </span>
            </div>
            <div class="favorite-actions">
              <el-dropdown @command="(status) => handleStatusChange(item.word, status)">
                <el-tooltip content="修改学习状态">
                  <el-button text @click.stop>
                    <el-icon><Edit /></el-icon>
                  </el-button>
                </el-tooltip>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item :command="store.LEARNING_STATUS.NOT_MASTERED">
                      未掌握
                    </el-dropdown-item>
                    <el-dropdown-item :command="store.LEARNING_STATUS.LEARNING">
                      学习中
                    </el-dropdown-item>
                    <el-dropdown-item :command="store.LEARNING_STATUS.MASTERED">
                      已掌握
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
              <el-tooltip content="发音">
                <el-button 
                  text 
                  @click.stop="handleSpeak(item.word, index)"
                >
                  <el-icon v-if="speakingIndex === index" class="is-loading"><Loading /></el-icon>
                  <el-icon v-else><Microphone /></el-icon>
                </el-button>
              </el-tooltip>
              <el-tooltip content="移除">
                <el-button 
                  type="danger" 
                  text 
                  @click.stop="handleRemove(item.word)"
                >
                  <el-icon><Delete /></el-icon>
                </el-button>
              </el-tooltip>
            </div>
          </div>
        </div>
      </el-scrollbar>

      <el-empty 
        v-else 
        description="暂无收藏单词"
        :image-size="80"
      >
        <template #description>
          <p>点击翻译结果中的 <el-icon><Star /></el-icon> 收藏单词</p>
        </template>
      </el-empty>
    </div>

    <div v-if="store.favorites.length > 0" class="panel-footer">
      <p class="tip-text">
        共收藏 {{ store.favorites.length }} 个单词
        <span v-if="currentFilter !== 'all'">，当前筛选 {{ store.filteredFavorites.length }} 个</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useDictionaryStore } from '@/stores/dictionary'
import { useSpeech } from '@/composables/useSpeech'

const store = useDictionaryStore()
const speech = useSpeech()
const speakingIndex = ref(-1)

const currentFilter = computed({
  get: () => store.statusFilter,
  set: (val) => store.setStatusFilter(val)
})

// 监听发音状态
watch(() => speech.isSpeaking.value, (speaking) => {
  if (!speaking) {
    speakingIndex.value = -1
  }
})

// 获取状态对应的标签类型
const getStatusType = (status) => {
  const typeMap = {
    [store.LEARNING_STATUS.NOT_MASTERED]: 'danger',
    [store.LEARNING_STATUS.LEARNING]: 'warning',
    [store.LEARNING_STATUS.MASTERED]: 'success'
  }
  return typeMap[status] || 'info'
}

// 筛选变化
const handleFilterChange = (value) => {
  store.setStatusFilter(value)
}

// 修改学习状态
const handleStatusChange = (word, status) => {
  store.updateLearningStatus(word, status)
  ElMessage.success(`已更新为「${store.LEARNING_STATUS_LABELS[status]}」`)
}

// 搜索单词
const handleSearch = (word) => {
  store.search(word)
}

// 发音
const handleSpeak = (word, index) => {
  speakingIndex.value = index
  speech.speakWord(word)
}

// 移除收藏
const handleRemove = (word) => {
  store.removeFromFavorites(word)
  ElMessage.success('已从生词本移除')
}
</script>

<style lang="scss" scoped>
.favorites-panel {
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

      .count-badge {
        margin-left: var(--spacing-xs);
      }
    }
  }

  .filter-bar {
    margin-bottom: var(--spacing-md);
    display: flex;
    justify-content: center;
  }

  .panel-content {
    flex: 1;
    min-height: 150px;

    .favorites-list {
      .favorite-item {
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
          border-left-color: var(--primary-color);

          .favorite-actions {
            opacity: 1;
          }
        }

        .favorite-info {
          display: flex;
          flex-direction: column;
          gap: 2px;

          .favorite-word-row {
            display: flex;
            align-items: center;
            gap: var(--spacing-xs);

            .favorite-word {
              color: var(--text-primary);
              font-size: 14px;
              font-weight: 500;
            }

            .status-tag {
              transform: scale(0.85);
              transform-origin: left center;
            }
          }

          .favorite-translation {
            color: var(--text-secondary);
            font-size: 14px;
          }
        }

        .favorite-actions {
          display: flex;
          gap: var(--spacing-xs);
          opacity: 0;
          transition: opacity 0.2s;

          .is-loading {
            animation: rotating 1s linear infinite;
          }
        }
      }
    }

    :deep(.el-empty__description) {
      p {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        color: var(--text-secondary);
      }
    }
  }

  .panel-footer {
    padding-top: var(--spacing-sm);
    border-top: 1px solid var(--border-light);
    margin-top: var(--spacing-sm);

    .tip-text {
      color: var(--text-secondary);
      font-size: 14px;
      text-align: center;
    }
  }
}

@keyframes rotating {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
