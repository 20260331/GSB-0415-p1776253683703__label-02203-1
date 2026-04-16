import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { searchWord, getSuggestions } from '@/api/dictionary'
import { logger, errorHandler, ErrorTypes } from '@/utils/logger'

export const useDictionaryStore = defineStore('dictionary', () => {
  // 学习状态枚举
  const LEARNING_STATUS = {
    NOT_MASTERED: 'not_mastered',
    LEARNING: 'learning',
    MASTERED: 'mastered'
  }

  const LEARNING_STATUS_LABELS = {
    [LEARNING_STATUS.NOT_MASTERED]: '未掌握',
    [LEARNING_STATUS.LEARNING]: '学习中',
    [LEARNING_STATUS.MASTERED]: '已掌握'
  }

  // 状态
  const searchQuery = ref('')
  const searchResult = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const suggestions = ref([])
  const history = ref([])
  const favorites = ref([])
  const theme = ref('light')
  const historyIndex = ref(-1)
  const statusFilter = ref('all')

  // 最大历史记录数
  const MAX_HISTORY = 20

  // 初始化
  const init = () => {
    logger.info('初始化词典应用', null, 'STORE')
    
    // 从 localStorage 加载数据
    try {
      const savedHistory = localStorage.getItem('dictionary_history')
      const savedFavorites = localStorage.getItem('dictionary_favorites')
      const savedTheme = localStorage.getItem('dictionary_theme')

      if (savedHistory) {
        history.value = JSON.parse(savedHistory)
        logger.debug('加载历史记录', { count: history.value.length }, 'STORE')
      }

      if (savedFavorites) {
        const parsedFavorites = JSON.parse(savedFavorites)
        favorites.value = parsedFavorites.map(fav => ({
          ...fav,
          learningStatus: fav.learningStatus || LEARNING_STATUS.NOT_MASTERED
        }))
        logger.debug('加载收藏列表', { count: favorites.value.length }, 'STORE')
      }

      if (savedTheme) {
        theme.value = savedTheme
        document.documentElement.setAttribute('data-theme', savedTheme)
        logger.debug('加载主题设置', { theme: savedTheme }, 'STORE')
      }

      logger.info('初始化完成', null, 'STORE')
    } catch (e) {
      logger.error('初始化失败', e, 'STORE')
      history.value = []
      favorites.value = []
    }
  }

  // 保存历史记录
  const saveHistory = () => {
    try {
      localStorage.setItem('dictionary_history', JSON.stringify(history.value))
      logger.debug('保存历史记录', { count: history.value.length }, 'STORE')
    } catch (e) {
      logger.error('保存历史记录失败', e, 'STORE')
    }
  }

  // 保存收藏
  const saveFavorites = () => {
    try {
      localStorage.setItem('dictionary_favorites', JSON.stringify(favorites.value))
      logger.debug('保存收藏列表', { count: favorites.value.length }, 'STORE')
    } catch (e) {
      logger.error('保存收藏列表失败', e, 'STORE')
    }
  }

  // 搜索单词
  const search = async (word, addToHistoryFlag = true) => {
    if (!word || !word.trim()) {
      ElMessage.error('请输入要查询的单词')
      logger.warn('搜索失败: 空输入', null, 'STORE')
      return
    }

    const trimmedWord = word.trim()
    searchQuery.value = trimmedWord
    loading.value = true
    error.value = null
    searchResult.value = null
    suggestions.value = []

    logger.action('开始搜索', { word: trimmedWord, addToHistory: addToHistoryFlag })

    try {
      const result = await searchWord(trimmedWord)
      searchResult.value = result

      // 添加到历史记录（可选）
      if (addToHistoryFlag) {
        addToHistory(trimmedWord)
      }

      logger.info('搜索完成', { word: trimmedWord }, 'STORE')
    } catch (e) {
      // 使用 Toast 提示错误
      ElMessage.error(e.message || '查询失败，请稍后重试')
      logger.error('搜索失败', e, 'STORE')
    } finally {
      loading.value = false
    }
  }

  // 从历史记录查询（不改变历史顺序）
  const searchFromHistory = async (word) => {
    return search(word, false)
  }

  // 获取建议
  const fetchSuggestions = async (query) => {
    if (!query || query.length < 1) {
      suggestions.value = []
      return
    }

    try {
      const result = await getSuggestions(query)
      suggestions.value = result
    } catch (e) {
      suggestions.value = []
    }
  }

  // 添加到历史记录
  const addToHistory = (word) => {
    // 移除已存在的相同单词
    const index = history.value.indexOf(word)
    if (index > -1) {
      history.value.splice(index, 1)
    }

    // 添加到开头
    history.value.unshift(word)

    // 限制数量
    if (history.value.length > MAX_HISTORY) {
      history.value = history.value.slice(0, MAX_HISTORY)
    }

    saveHistory()
  }

  // 清空历史记录
  const clearHistory = () => {
    history.value = []
    saveHistory()
    logger.action('清空历史记录')
  }

  // 从历史记录中删除
  const removeFromHistory = (word) => {
    const index = history.value.indexOf(word)
    if (index > -1) {
      history.value.splice(index, 1)
      saveHistory()
      logger.action('删除历史记录', { word })
    }
  }

  // 添加到收藏
  const addToFavorites = (wordData) => {
    const exists = favorites.value.find(f => f.word === wordData.word)
    if (!exists) {
      favorites.value.unshift({
        ...wordData,
        addedAt: new Date().toISOString(),
        learningStatus: LEARNING_STATUS.NOT_MASTERED
      })
      saveFavorites()
      logger.action('添加收藏', { word: wordData.word })
      return true
    }
    logger.debug('单词已存在于收藏', { word: wordData.word }, 'STORE')
    return false
  }

  // 从收藏中移除
  const removeFromFavorites = (word) => {
    const index = favorites.value.findIndex(f => f.word === word)
    if (index > -1) {
      favorites.value.splice(index, 1)
      saveFavorites()
      logger.action('移除收藏', { word })
    }
  }

  // 检查是否已收藏
  const isFavorite = computed(() => {
    return (word) => favorites.value.some(f => f.word === word)
  })

  // 获取单词的学习状态
  const getLearningStatus = computed(() => {
    return (word) => {
      const fav = favorites.value.find(f => f.word === word)
      return fav ? fav.learningStatus : null
    }
  })

  // 更新学习状态
  const updateLearningStatus = (word, status) => {
    const fav = favorites.value.find(f => f.word === word)
    if (fav) {
      fav.learningStatus = status
      saveFavorites()
      logger.action('更新学习状态', { word, status })
    }
  }

  // 设置状态筛选
  const setStatusFilter = (status) => {
    statusFilter.value = status
  }

  // 按学习状态筛选的收藏列表
  const filteredFavorites = computed(() => {
    if (statusFilter.value === 'all') {
      return favorites.value
    }
    return favorites.value.filter(f => f.learningStatus === statusFilter.value)
  })

  // 切换主题
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme.value)
    try {
      localStorage.setItem('dictionary_theme', theme.value)
      logger.action('切换主题', { theme: theme.value })
    } catch (e) {
      logger.error('保存主题设置失败', e, 'STORE')
    }
  }

  // 历史记录导航
  // up: 显示更早的历史记录（索引增加）
  // down: 显示更近的历史记录（索引减少）
  const navigateHistory = (direction) => {
    if (history.value.length === 0) return null

    if (direction === 'up') {
      // 向上：显示更早的记录
      if (historyIndex.value < history.value.length - 1) {
        historyIndex.value++
      }
    } else if (direction === 'down') {
      // 向下：显示更近的记录，或清空
      if (historyIndex.value > 0) {
        historyIndex.value--
      } else if (historyIndex.value === 0) {
        historyIndex.value = -1
        return '' // 返回空字符串表示清空输入
      }
    }

    if (historyIndex.value >= 0 && historyIndex.value < history.value.length) {
      return history.value[historyIndex.value]
    }
    return null
  }

  // 重置历史索引
  const resetHistoryIndex = () => {
    historyIndex.value = -1
  }

  return {
    // 状态
    searchQuery,
    searchResult,
    loading,
    error,
    suggestions,
    history,
    favorites,
    theme,
    historyIndex,
    statusFilter,
    // 枚举
    LEARNING_STATUS,
    LEARNING_STATUS_LABELS,
    // 计算属性
    isFavorite,
    getLearningStatus,
    filteredFavorites,
    // 方法
    init,
    search,
    searchFromHistory,
    fetchSuggestions,
    addToHistory,
    clearHistory,
    removeFromHistory,
    addToFavorites,
    removeFromFavorites,
    updateLearningStatus,
    setStatusFilter,
    toggleTheme,
    navigateHistory,
    resetHistoryIndex
  }
})
