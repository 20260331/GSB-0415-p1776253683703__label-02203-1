/**
 * 日志记录工具
 * 用于记录关键操作和错误信息
 */

const LOG_LEVELS = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3
}

// 当前日志级别（生产环境可设为 WARN）
const currentLevel = LOG_LEVELS.DEBUG

// 格式化时间
const getTimestamp = () => {
  return new Date().toLocaleString('zh-CN', {
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

// 格式化日志前缀
const formatPrefix = (level, module) => {
  return `[${getTimestamp()}] [${level}]${module ? ` [${module}]` : ''}`
}

/**
 * 日志记录器
 */
export const logger = {
  /**
   * 调试日志
   */
  debug(message, data = null, module = '') {
    if (currentLevel <= LOG_LEVELS.DEBUG) {
      const prefix = formatPrefix('DEBUG', module)
      if (data) {
        console.log(`${prefix} ${message}`, data)
      } else {
        console.log(`${prefix} ${message}`)
      }
    }
  },

  /**
   * 信息日志
   */
  info(message, data = null, module = '') {
    if (currentLevel <= LOG_LEVELS.INFO) {
      const prefix = formatPrefix('INFO', module)
      if (data) {
        console.info(`${prefix} ${message}`, data)
      } else {
        console.info(`${prefix} ${message}`)
      }
    }
  },

  /**
   * 警告日志
   */
  warn(message, data = null, module = '') {
    if (currentLevel <= LOG_LEVELS.WARN) {
      const prefix = formatPrefix('WARN', module)
      if (data) {
        console.warn(`${prefix} ${message}`, data)
      } else {
        console.warn(`${prefix} ${message}`)
      }
    }
  },

  /**
   * 错误日志
   */
  error(message, error = null, module = '') {
    if (currentLevel <= LOG_LEVELS.ERROR) {
      const prefix = formatPrefix('ERROR', module)
      if (error) {
        console.error(`${prefix} ${message}`, error)
      } else {
        console.error(`${prefix} ${message}`)
      }
    }
  },

  /**
   * 记录用户操作
   */
  action(actionName, details = null) {
    this.info(`用户操作: ${actionName}`, details, 'ACTION')
  },

  /**
   * 记录 API 调用
   */
  api(method, endpoint, data = null) {
    this.debug(`API 调用: ${method} ${endpoint}`, data, 'API')
  },

  /**
   * 记录性能
   */
  performance(operation, duration) {
    this.debug(`性能: ${operation} 耗时 ${duration}ms`, null, 'PERF')
  }
}

/**
 * 错误类型枚举
 */
export const ErrorTypes = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  STORAGE_ERROR: 'STORAGE_ERROR',
  SPEECH_ERROR: 'SPEECH_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR'
}

/**
 * 自定义错误类
 */
export class AppError extends Error {
  constructor(type, message, originalError = null) {
    super(message)
    this.type = type
    this.originalError = originalError
    this.timestamp = new Date().toISOString()
  }
}

/**
 * 错误处理工具
 */
export const errorHandler = {
  /**
   * 处理错误并返回用户友好的消息
   */
  handle(error, module = '') {
    let userMessage = '操作失败，请稍后重试'
    let errorType = ErrorTypes.UNKNOWN_ERROR

    if (error instanceof AppError) {
      errorType = error.type
      userMessage = error.message
    } else if (error.name === 'NetworkError' || error.message?.includes('network')) {
      errorType = ErrorTypes.NETWORK_ERROR
      userMessage = '网络连接失败，请检查网络设置'
    } else if (error.message?.includes('not found') || error.message?.includes('未找到')) {
      errorType = ErrorTypes.NOT_FOUND
      userMessage = error.message
    } else if (error.name === 'QuotaExceededError') {
      errorType = ErrorTypes.STORAGE_ERROR
      userMessage = '存储空间不足，请清理浏览器缓存'
    }

    // 记录错误日志
    logger.error(`${errorType}: ${userMessage}`, {
      originalMessage: error.message,
      stack: error.stack,
      type: errorType
    }, module)

    return {
      type: errorType,
      message: userMessage,
      originalError: error
    }
  },

  /**
   * 创建特定类型的错误
   */
  create(type, message, originalError = null) {
    return new AppError(type, message, originalError)
  }
}
