<template>
  <div class="favorites-panel card">
    <div class="panel-header">
      <h3 class="panel-title">
        <el-icon><Star /></el-icon>
        生词本
      </h3>
    </div>

    <div class="filter-bar">
      <el-radio-group v-model="statusFilter" size="small" @change="handleFilterChange">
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
            :class="`status-${item.learningStatus}`"
            @click="handleSearch(item.word)"
          >
            <div class="favorite-info">
              <div class="favorite-word-row">
                <span class="favorite-word">{{ item.word }}</span>
                <el-tag 
                  :type="getStatusTagType(item.learningStatus)" 
                  size="small"
                  class="status-tag"
                >
                  {{ store.LEARNING_STATUS_TEXT[item.learningStatus] }}
                </el-tag>
              </div>
              <span v-if="item.translations?.length" class="favorite-translation">
                {{ item.translations.slice(0, 2).join('、') }}
              </span>
            </div>
            <div class="favorite-actions">
              <el-select 
                v-model="item.learningStatus" 
                size="small"
                placeholder="状态"
                @change="(val) => handleStatusChange(item.word, val)"
                class="status-select"
              >
                <el-option :label="store.LEARNING_STATUS_TEXT[store.LEARNING_STATUS.NOT_MASTERED]" :value="store.LEARNING_STATUS.NOT_MASTERED" />
                <el-option :label="store.LEARNING_STATUS_TEXT[store.LEARNING_STATUS.LEARNING]" :value="store.LEARNING_STATUS.LEARNING" />
                <el-option :label="store.LEARNING_STATUS_TEXT[store.LEARNING_STATUS.MASTERED]" :value="store.LEARNING_STATUS.MASTERED" />
              </el-select>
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

    <div v-if="store.filteredFavorites.length > 0" class="panel-footer">
      <p class="tip-text">
        共 {{ store.filteredFavorites.length }} / {{ store.favorites.length }} 个单词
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

// 状态筛选
const statusFilter = computed({
  get: () => store.statusFilter,
  set: (val) => store.setStatusFilter(val)
})

// 监听发音状态
watch(() => speech.isSpeaking.value, (speaking) => {
  if (!speaking) {
    speakingIndex.value = -1
  }
})

// 获取状态标签类型
const getStatusTagType = (status) => {
  switch (status) {
    case store.LEARNING_STATUS.NOT_MASTERED:
      return 'danger'
    case store.LEARNING_STATUS.LEARNING:
      return 'warning'
    case store.LEARNING_STATUS.MASTERED:
      return 'success'
    default:
      return 'info'
  }
}

// 筛选变化
const handleFilterChange = () => {
  // 状态已通过 computed setter 更新
}

// 状态变化
const handleStatusChange = (word, status) => {
  store.updateLearningStatus(word, status)
  ElMessage.success('学习状态已更新')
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
    margin-bottom: var(--spacing-sm);
    padding-bottom: var(--spacing-sm);
    border-bottom: 1px solid var(--border-light);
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

        &.status-not_mastered {
          border-left-color: #f56c6c;
        }

        &.status-learning {
          border-left-color: #e6a23c;
        }

        &.status-mastered {
          border-left-color: #67c23a;
        }

        &:hover {
          background: var(--bg-hover);

          .favorite-actions {
            opacity: 1;
          }
        }

        .favorite-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;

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
              flex-shrink: 0;
            }
          }

          .favorite-translation {
            color: var(--text-secondary);
            font-size: 14px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }

        .favorite-actions {
          display: flex;
          gap: var(--spacing-xs);
          opacity: 0;
          transition: opacity 0.2s;
          flex-shrink: 0;
          align-items: center;

          .status-select {
            width: 90px;
          }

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
