<template>
  <div class="app-container" :class="{ 'dark-mode': store.theme === 'dark' }">
    <!-- 头部 -->
    <header class="app-header">
      <div class="header-content">
        <div class="logo">
          <el-icon :size="28"><Reading /></el-icon>
          <span class="logo-text">英汉词典</span>
        </div>
        <div class="header-actions">
          <el-tooltip :content="store.theme === 'light' ? '切换暗色模式' : '切换亮色模式'">
            <el-button circle @click="store.toggleTheme">
              <el-icon><Sunny v-if="store.theme === 'dark'" /><Moon v-else /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="app-main">
      <div class="main-content">
        <!-- 搜索区域 -->
        <SearchBox />

        <!-- 翻译结果 -->
        <TranslationResult />

        <!-- 底部面板 -->
        <div class="bottom-panels">
          <!-- 历史记录 -->
          <HistoryPanel />

          <!-- 生词本 -->
          <FavoritesPanel />
        </div>
      </div>
    </main>

    <!-- 页脚 -->
    <footer class="app-footer">
      <p>© 2024 英汉词典 | 推荐使用 Edge 浏览器以获得最佳体验</p>
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useDictionaryStore } from '@/stores/dictionary'
import SearchBox from '@/components/SearchBox.vue'
import TranslationResult from '@/components/TranslationResult.vue'
import HistoryPanel from '@/components/HistoryPanel.vue'
import FavoritesPanel from '@/components/FavoritesPanel.vue'

const store = useDictionaryStore()

onMounted(() => {
  store.init()
})
</script>

<style lang="scss" scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-color);
  transition: background-color 0.3s;
}

.app-header {
  background: var(--bg-card);
  box-shadow: var(--shadow-light);
  position: sticky;
  top: 0;
  z-index: 100;

  .header-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: var(--spacing-md) var(--spacing-lg);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    color: var(--primary-color);

    .logo-text {
      font-size: 20px;
      font-weight: 600;
      color: var(--text-primary);
    }
  }

  .header-actions {
    display: flex;
    gap: var(--spacing-sm);
  }
}

.app-main {
  flex: 1;
  padding: var(--spacing-lg);

  .main-content {
    max-width: 1200px;
    margin: 0 auto;
  }
}

.bottom-panels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-lg);
  margin-top: var(--spacing-lg);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.app-footer {
  background: var(--bg-card);
  border-top: 1px solid var(--border-light);
  padding: var(--spacing-md);
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
}
</style>
