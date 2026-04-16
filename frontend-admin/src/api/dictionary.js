/**
 * 词典 API - 使用 Mock 数据
 */
import { searchWord as mockSearch, getSuggestions as mockSuggestions } from '@/utils/mockDictionary'
import { logger, errorHandler, ErrorTypes } from '@/utils/logger'

/**
 * 模拟网络延迟
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

/**
 * 搜索单词
 */
export const searchWord = async (word) => {
  const startTime = Date.now()
  
  logger.api('GET', `/dictionary/search?word=${word}`)
  logger.action('搜索单词', { word })

  try {
    // 参数验证
    if (!word || typeof word !== 'string') {
      throw errorHandler.create(
        ErrorTypes.VALIDATION_ERROR,
        '请输入有效的单词'
      )
    }

    const trimmedWord = word.trim()
    if (trimmedWord.length === 0) {
      throw errorHandler.create(
        ErrorTypes.VALIDATION_ERROR,
        '搜索内容不能为空'
      )
    }

    if (trimmedWord.length > 50) {
      throw errorHandler.create(
        ErrorTypes.VALIDATION_ERROR,
        '搜索内容过长，请输入50个字符以内'
      )
    }

    // 模拟网络请求延迟
    await delay(300 + Math.random() * 200)
    
    const result = mockSearch(trimmedWord)
    
    if (!result.success) {
      logger.warn('单词未找到', { word: trimmedWord }, 'API')
      throw errorHandler.create(
        ErrorTypes.NOT_FOUND,
        result.message
      )
    }
    
    // 格式化返回数据
    const data = result.data
    let formattedResult
    
    if (result.type === 'english') {
      formattedResult = {
        word: data.word,
        phoneticUK: data.phoneticUK,
        phoneticUS: data.phoneticUS,
        translations: data.translations,
        definitions: data.definitions.map(d => ({
          partOfSpeech: d.partOfSpeech,
          meaning: d.meaning
        })),
        examples: data.examples.map(e => ({
          sentence: e.en,
          translation: e.zh
        })),
        synonyms: data.synonyms,
        antonyms: data.antonyms
      }
    } else {
      // 中文查询结果
      formattedResult = {
        word: data.word,
        pinyin: data.pinyin,
        phoneticUK: null,
        phoneticUS: null,
        translations: data.translations,
        definitions: data.definitions.map(d => ({
          partOfSpeech: d.partOfSpeech,
          meaning: d.meaning
        })),
        examples: data.examples.map(e => ({
          sentence: e.zh,
          translation: e.en
        })),
        synonyms: data.synonyms,
        antonyms: data.antonyms
      }
    }

    const duration = Date.now() - startTime
    logger.performance('搜索单词', duration)
    logger.info('搜索成功', { word: trimmedWord, type: result.type }, 'API')

    return formattedResult

  } catch (error) {
    const duration = Date.now() - startTime
    logger.performance('搜索单词(失败)', duration)
    
    // 如果已经是 AppError，直接抛出
    if (error.type) {
      throw error
    }
    
    // 处理其他错误
    const handled = errorHandler.handle(error, 'API')
    throw errorHandler.create(handled.type, handled.message, error)
  }
}

/**
 * 获取搜索建议
 */
export const getSuggestions = async (query) => {
  const startTime = Date.now()
  
  logger.debug('获取搜索建议', { query }, 'API')

  try {
    // 参数验证
    if (!query || typeof query !== 'string') {
      return []
    }

    const trimmedQuery = query.trim()
    if (trimmedQuery.length === 0) {
      return []
    }

    // 模拟网络请求延迟
    await delay(100)
    
    const suggestions = mockSuggestions(trimmedQuery)
    
    const duration = Date.now() - startTime
    logger.performance('获取建议', duration)
    logger.debug('建议结果', { count: suggestions.length }, 'API')

    return suggestions

  } catch (error) {
    const handled = errorHandler.handle(error, 'API')
    logger.error('获取建议失败', error, 'API')
    return []
  }
}
