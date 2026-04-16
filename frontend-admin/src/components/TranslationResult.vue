<template>
  <div class="translation-result">
    <!-- 加载状态 -->
    <div v-if="store.loading" class="loading-card card">
      <el-skeleton :rows="5" animated />
    </div>

    <!-- 翻译结果 -->
    <div v-else-if="store.searchResult" class="result-card card">
      <!-- 单词头部 -->
      <div class="result-header">
        <div class="word-info">
          <div class="word-title">
            <h2 class="word-text">{{ store.searchResult.word }}</h2>
            <!-- 中文词语发音按钮 -->
            <el-button 
              v-if="!hasPhonetic"
              size="small" 
              circle 
              class="word-speak-btn"
              @click="speech.speakWord(store.searchResult.word)"
            >
              <el-icon v-if="speech.speakingType.value === 'word'" class="is-loading"><Loading /></el-icon>
              <el-icon v-else><Microphone /></el-icon>
            </el-button>
          </div>
          <div v-if="store.searchResult.pinyin" class="pinyin">
            [ {{ store.searchResult.pinyin }} ]
          </div>
          <div v-if="store.searchResult.translations?.length" class="translations">
            {{ store.searchResult.translations.join('；') }}
          </div>
        </div>
        <div class="word-actions">
          <div v-if="isFavorited" class="status-section">
            <el-select 
              v-model="currentLearningStatus" 
              size="small"
              placeholder="学习状态"
              @change="handleStatusChange"
              class="status-select"
            >
              <el-option :label="store.LEARNING_STATUS_TEXT[store.LEARNING_STATUS.NOT_MASTERED]" :value="store.LEARNING_STATUS.NOT_MASTERED" />
              <el-option :label="store.LEARNING_STATUS_TEXT[store.LEARNING_STATUS.LEARNING]" :value="store.LEARNING_STATUS.LEARNING" />
              <el-option :label="store.LEARNING_STATUS_TEXT[store.LEARNING_STATUS.MASTERED]" :value="store.LEARNING_STATUS.MASTERED" />
            </el-select>
          </div>
          <el-tooltip :content="isFavorited ? '从生词本移除' : '收藏到生词本'">
            <el-button 
              :type="isFavorited ? 'warning' : 'default'"
              circle
              @click="toggleFavorite"
            >
              <el-icon><StarFilled v-if="isFavorited" /><Star v-else /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
      </div>

      <!-- 收藏和状态提示 -->
      <div v-if="isFavorited" class="status-feedback">
        <el-tag :type="getStatusTagType(currentLearningStatus)" size="small">
          <el-icon><StarFilled /></el-icon>
          已收藏 · {{ store.LEARNING_STATUS_TEXT[currentLearningStatus] }}
        </el-tag>
      </div>

      <!-- 区块1：音标（仅英文单词显示） -->
      <div v-if="hasPhonetic" class="section-block phonetic-block">
        <div class="section-header">
          <el-icon><Headset /></el-icon>
          <span>音标</span>
        </div>
        <div class="section-content phonetic-content">
          <div v-if="store.searchResult.phoneticUK" class="phonetic-item">
            <span class="phonetic-label">英式</span>
            <span class="phonetic-text">{{ store.searchResult.phoneticUK }}</span>
            <el-button 
              size="small" 
              circle 
              class="speak-btn"
              @click="speech.speakUK(store.searchResult.word)"
            >
              <el-icon v-if="speech.speakingType.value === 'uk'" class="is-loading"><Loading /></el-icon>
              <el-icon v-else><Microphone /></el-icon>
            </el-button>
          </div>
          <div v-if="store.searchResult.phoneticUS" class="phonetic-item">
            <span class="phonetic-label">美式</span>
            <span class="phonetic-text">{{ store.searchResult.phoneticUS }}</span>
            <el-button 
              size="small" 
              circle 
              class="speak-btn"
              @click="speech.speakUS(store.searchResult.word)"
            >
              <el-icon v-if="speech.speakingType.value === 'us'" class="is-loading"><Loading /></el-icon>
              <el-icon v-else><Microphone /></el-icon>
            </el-button>
          </div>
        </div>
      </div>

      <!-- 区块2：词性与释义 -->
      <div v-if="groupedDefinitions && Object.keys(groupedDefinitions).length" class="section-block definitions-block">
        <div class="section-header">
          <el-icon><Document /></el-icon>
          <span>词性与释义</span>
        </div>
        <div class="section-content">
          <div 
            v-for="(defs, pos) in groupedDefinitions" 
            :key="pos"
            class="pos-group"
          >
            <div class="pos-header">
              <el-tag type="primary" effect="dark">{{ pos }}</el-tag>
            </div>
            <ul class="definition-list">
              <li 
                v-for="(def, idx) in defs" 
                :key="idx"
                class="definition-item"
              >
                <span class="def-index">{{ idx + 1 }}.</span>
                <span class="def-meaning">{{ def.meaning }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 区块3：例句 -->
      <div v-if="store.searchResult.examples?.length" class="section-block examples-block">
        <div class="section-header">
          <el-icon><ChatLineSquare /></el-icon>
          <span>例句</span>
        </div>
        <div class="section-content">
          <div 
            v-for="(example, index) in store.searchResult.examples" 
            :key="index"
            class="example-item"
          >
            <div class="example-index">{{ index + 1 }}</div>
            <div class="example-content">
              <p class="example-sentence">
                {{ example.sentence }}
                <el-button 
                  size="small" 
                  text 
                  class="example-speak-btn"
                  @click="speech.speakExample(example.sentence, index)"
                >
                  <el-icon v-if="speech.speakingType.value === `example-${index}`" class="is-loading"><Loading /></el-icon>
                  <el-icon v-else><Microphone /></el-icon>
                </el-button>
              </p>
              <p v-if="example.translation" class="example-translation">{{ example.translation }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 区块4：同义词 -->
      <div v-if="store.searchResult.synonyms?.length" class="section-block synonyms-block">
        <div class="section-header">
          <el-icon><Connection /></el-icon>
          <span>同义词</span>
        </div>
        <div class="section-content">
          <div class="word-tags">
            <el-tag 
              v-for="word in store.searchResult.synonyms" 
              :key="word"
              class="word-tag"
              effect="plain"
            >
              {{ word }}
            </el-tag>
          </div>
        </div>
      </div>

      <!-- 区块5：反义词 -->
      <div v-if="store.searchResult.antonyms?.length" class="section-block antonyms-block">
        <div class="section-header">
          <el-icon><Switch /></el-icon>
          <span>反义词</span>
        </div>
        <div class="section-content">
          <div class="word-tags">
            <el-tag 
              v-for="word in store.searchResult.antonyms" 
              :key="word"
              class="word-tag"
              type="danger"
              effect="plain"
            >
              {{ word }}
            </el-tag>
          </div>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else-if="!store.loading && !store.error" class="empty-state card">
      <el-empty description="输入单词开始查询">
        <template #image>
          <div class="empty-icon">
            <el-icon :size="64" color="#409EFF"><Search /></el-icon>
          </div>
        </template>
      </el-empty>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useDictionaryStore } from '@/stores/dictionary'
import { useSpeech } from '@/composables/useSpeech'

const store = useDictionaryStore()
const speech = useSpeech()

// 当前学习状态 - 直接从 store 计算获取，响应式同步
const currentLearningStatus = computed(() => {
  if (store.searchResult?.word) {
    return store.getLearningStatus(store.searchResult.word)
  }
  return null
})

// 是否有音标
const hasPhonetic = computed(() => {
  return store.searchResult?.phoneticUK || store.searchResult?.phoneticUS
})

// 按词性分组释义
const groupedDefinitions = computed(() => {
  if (!store.searchResult?.definitions?.length) return null
  
  const groups = {}
  store.searchResult.definitions.forEach(def => {
    const pos = def.partOfSpeech || '其他'
    if (!groups[pos]) {
      groups[pos] = []
    }
    groups[pos].push(def)
  })
  return groups
})

// 是否已收藏
const isFavorited = computed(() => {
  return store.searchResult && store.isFavorite(store.searchResult.word)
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

// 学习状态变化
const handleStatusChange = (status) => {
  if (store.searchResult?.word) {
    store.updateLearningStatus(store.searchResult.word, status)
    ElMessage.success('学习状态已更新')
  }
}

// 切换收藏
const toggleFavorite = () => {
  if (!store.searchResult) return

  if (isFavorited.value) {
    store.removeFromFavorites(store.searchResult.word)
    ElMessage.success('已从生词本移除')
  } else {
    const added = store.addToFavorites({
      word: store.searchResult.word,
      translations: store.searchResult.translations,
      phonetic: store.searchResult.phoneticUS || store.searchResult.pinyin
    })
    if (added) {
      ElMessage.success('已添加到生词本')
    }
  }
}

// 搜索单词
const searchWord = (word) => {
  store.search(word)
}
</script>

<style lang="scss" scoped>
.translation-result {
  margin-top: var(--spacing-lg);

  .loading-card {
    min-height: 200px;
  }

  .result-card {
      .result-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding-bottom: var(--spacing-md);
        border-bottom: 2px solid var(--primary-color);
        margin-bottom: var(--spacing-md);

        .word-info {
          .word-title {
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);

            .word-text {
              font-size: 32px;
              font-weight: 700;
              color: var(--primary-color);
            }

            .word-speak-btn {
              flex-shrink: 0;
            }
          }

          .pinyin {
            color: var(--text-secondary);
            font-size: 16px;
            margin-top: var(--spacing-xs);
            margin-bottom: var(--spacing-xs);
          }

          .translations {
            color: var(--text-regular);
            font-size: 18px;
          }
        }

        .word-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);

          .status-section {
            .status-select {
              width: 100px;
            }
          }
        }
      }

      .status-feedback {
        margin-bottom: var(--spacing-lg);

        :deep(.el-tag) {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
      }

    // 通用区块样式
    .section-block {
      background: var(--bg-hover);
      border-radius: var(--radius-base);
      margin-bottom: var(--spacing-md);
      overflow: hidden;

      .section-header {
        display: flex;
        align-items: center;
        gap: var(--spacing-xs);
        padding: var(--spacing-sm) var(--spacing-md);
        background: var(--primary-color);
        color: #fff;
        font-weight: 600;
        font-size: 15px;

        [data-theme="dark"] & {
          background: transparent;
          color: var(--primary-color);
          border-bottom: 1px solid var(--border-color);
        }
      }

      .section-content {
        padding: var(--spacing-md);
      }
    }

    // 音标区块
    .phonetic-block {
      .phonetic-content {
        display: flex;
        gap: var(--spacing-xl);
        flex-wrap: wrap;
      }

      .phonetic-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);

        .phonetic-label {
          background: var(--primary-color);
          color: #fff;
          padding: 4px 14px;
          border-radius: var(--radius-small);
          font-size: 13px;
          font-weight: 500;
        }

        .phonetic-text {
          color: var(--text-primary);
          font-family: 'Lucida Sans Unicode', 'Times New Roman', serif;
          font-size: 16px;
        }

        .speak-btn {
          margin-left: var(--spacing-xs);

          [data-theme="dark"] & {
            color: var(--text-primary);
            
            &:hover {
              background-color: var(--bg-hover);
              color: var(--primary-color);
            }
          }
        }
      }
    }

    // 释义区块
    .definitions-block {
      .pos-group {
        margin-bottom: var(--spacing-md);

        &:last-child {
          margin-bottom: 0;
        }

        .pos-header {
          margin-bottom: var(--spacing-sm);
          padding-bottom: var(--spacing-xs);
          border-bottom: 1px dashed var(--border-color);
        }

        .definition-list {
          list-style: none;
          padding: 0;
          margin: 0;

          .definition-item {
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);
            padding: var(--spacing-xs) 0;
            
            &:not(:last-child) {
              border-bottom: 1px solid var(--border-light);
            }

            .def-index {
              color: var(--primary-color);
              font-weight: 600;
              min-width: 20px;
            }

            .def-meaning {
              color: var(--text-primary);
              font-size: 14px;
              line-height: 1.6;
            }
          }
        }
      }
    }

    // 例句区块
    .examples-block {
      .example-item {
        display: flex;
        gap: var(--spacing-sm);
        padding: var(--spacing-sm) 0;

        &:not(:last-child) {
          border-bottom: 1px solid var(--border-light);
        }

        .example-index {
          width: 24px;
          height: 24px;
          background: var(--primary-color);
          color: #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .example-content {
          flex: 1;

          .example-sentence {
            color: var(--text-primary);
            font-size: 20px;
            line-height: 1.6;
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: var(--spacing-xs);

            .example-speak-btn {
              padding: 2px;
              border-radius: 50%;
              
              &:hover {
                background-color: var(--bg-hover);
              }

              [data-theme="dark"] & {
                color: var(--text-primary);
                
                &:hover {
                  background-color: var(--bg-hover);
                  color: var(--primary-color);
                }
              }
            }
          }

          .example-translation {
            color: var(--text-secondary);
            font-size: 13px;
            margin-top: 4px;
            padding-left: 8px;
            border-left: 2px solid var(--primary-light);
          }
        }
      }
    }

    // 同义词/反义词区块
    .synonyms-block,
    .antonyms-block {
      .word-tags {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-xs);

        .word-tag {
          cursor: default;
        }
      }
    }
  }

  .empty-state {
    text-align: center;
    padding: var(--spacing-xl);

    .empty-icon {
      margin-bottom: var(--spacing-md);
    }
  }
}

// Loading 动画
.is-loading {
  animation: rotating 1s linear infinite;
}

@keyframes rotating {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
:deep(.el-tag__content){
  margin-top: 3px;
}
:deep(.el-icon){
  font-size: 18px;
}
</style>
