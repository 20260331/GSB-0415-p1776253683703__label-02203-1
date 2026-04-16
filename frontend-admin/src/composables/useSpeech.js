import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

/**
 * 语音合成组合式函数
 * 注意：推荐使用 Edge 浏览器，Chrome 可能无法正常访问 Web Speech API
 */
export const useSpeech = () => {
  const isSpeaking = ref(false)
  const speakingType = ref('') // 'uk', 'us', 'cn', 'example'
  const isSupported = ref(false)
  const voicesLoaded = ref(false)

  // 检查浏览器支持
  const checkSupport = () => {
    isSupported.value = 'speechSynthesis' in window
    return isSupported.value
  }

  // 初始化检查
  checkSupport()

  // 预加载语音列表（解决首次调用无声音的问题）
  const loadVoices = () => {
    if (!isSupported.value) return

    const loadVoiceList = () => {
      const voices = window.speechSynthesis.getVoices()
      if (voices.length > 0) {
        voicesLoaded.value = true
      }
    }

    // 立即尝试加载
    loadVoiceList()

    // 监听语音列表变化（Chrome 需要这个事件）
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoiceList
    }
  }

  // 组件挂载时预加载语音
  if (typeof window !== 'undefined') {
    loadVoices()
  }

  /**
   * 朗读文本
   * @param {string} text - 要朗读的文本
   * @param {string} lang - 语言代码 (en-US, en-GB, zh-CN)
   */
  const speak = (text, lang = 'en-US') => {
    if (!checkSupport()) {
      ElMessage.warning('您的浏览器不支持语音功能，推荐使用 Edge 浏览器')
      return
    }

    // 停止当前朗读
    stop()

    // Chrome 有时需要先 cancel 再 speak
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = 0.9 // 语速
    utterance.pitch = 1 // 音调
    utterance.volume = 1 // 音量

    // 尝试获取对应语言的声音
    const voices = window.speechSynthesis.getVoices()
    
    // 优先匹配完整语言代码，其次匹配语言前缀
    let targetVoice = voices.find(voice => voice.lang === lang)
    if (!targetVoice) {
      targetVoice = voices.find(voice => voice.lang.startsWith(lang.split('-')[0]))
    }
    
    if (targetVoice) {
      utterance.voice = targetVoice
    }

    utterance.onstart = () => {
      isSpeaking.value = true
    }

    utterance.onend = () => {
      isSpeaking.value = false
      speakingType.value = ''
    }

    utterance.onerror = (event) => {
      isSpeaking.value = false
      speakingType.value = ''
      if (event.error !== 'canceled' && event.error !== 'interrupted') {
        console.error('Speech error:', event.error)
        ElMessage.error('语音播放失败，请尝试使用 Edge 浏览器')
      }
    }

    // 延迟执行，确保语音列表已加载
    setTimeout(() => {
      window.speechSynthesis.speak(utterance)
    }, 50)
  }

  /**
   * 朗读英文（美式发音）
   */
  const speakUS = (text) => {
    speakingType.value = 'us'
    speak(text, 'en-US')
  }

  /**
   * 朗读英文（英式发音）
   */
  const speakUK = (text) => {
    speakingType.value = 'uk'
    speak(text, 'en-GB')
  }

  /**
   * 朗读中文
   */
  const speakCN = (text) => {
    speakingType.value = 'cn'
    speak(text, 'zh-CN')
  }

  /**
   * 朗读例句（自动检测语言）
   */
  const speakExample = (text, index) => {
    speakingType.value = `example-${index}`
    // 检测是否包含中文
    const isChinese = /[\u4e00-\u9fa5]/.test(text)
    speak(text, isChinese ? 'zh-CN' : 'en-US')
  }

  /**
   * 朗读单词（自动检测语言）
   */
  const speakWord = (text) => {
    speakingType.value = 'word'
    // 检测是否包含中文
    const isChinese = /[\u4e00-\u9fa5]/.test(text)
    speak(text, isChinese ? 'zh-CN' : 'en-US')
  }

  /**
   * 停止朗读
   */
  const stop = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
      isSpeaking.value = false
    }
  }

  return {
    isSpeaking,
    speakingType,
    isSupported,
    speak,
    speakUS,
    speakUK,
    speakCN,
    speakWord,
    speakExample,
    stop
  }
}
