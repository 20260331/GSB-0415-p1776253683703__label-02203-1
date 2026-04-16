# 英汉词典翻译应用

## How to Run

### 方式一：Docker 运行（推荐）

```bash
# 在项目根目录执行
docker-compose up -d --build

# 访问应用
# 前端应用: http://localhost:8081
```

### 方式二：本地开发运行

```bash
# 进入前端项目目录
cd frontend-admin

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 前端应用: http://localhost:8081
```

## Services

| 服务名称 | 端口 | 说明 |
|---------|------|------|
| frontend-admin | 8081 | 英汉词典翻译应用前端 |

## 测试账号

本项目为纯前端应用，无需登录账号。

## 题目内容
功能需求 

1. 输入与查询 
- 用户输入一个单词（支持英文→中文，中文→英文）。 
- 点击“翻译”按钮或按回车触发查询。 
- 支持模糊搜索（可选），比如输入部分拼写提示可能的单词。 
2. 翻译结果展示 
- 显示音标（英/美）。 
- 显示词性（n. v. adj. 等）。 
- 显示中文释义（多个释义分行）。 
- 显示常见例句（可选）。 
- 显示同义词/反义词（可选）。 
3. 交互体验 
- 输入框聚焦时清空提示文字。 
- 加载时有 loading 动画。 
- 查询失败给出友好提示（比如网络错误、单词不存在）。 
- 支持按方向键在历史记录中选择。 
4. 历史记录 
- 保存用户最近查询的单词（localStorage）。 
- 可点击历史记录重新查询。 
- 提供清空历史功能。 
5. 额外功能（可选） 
- 单词收藏功能（加入生词本）。 
- 发音功能（调用 API 或 Web Speech API）。 
- 简单的主题切换（亮色/暗色模式）。需要用vue来写

## 技术栈

- Vue 3 + Composition API
- Vite 构建工具
- Element Plus UI 组件库
- Pinia 状态管理
- SCSS 样式预处理器

## 数据来源说明

本项目使用 **Mock 数据**，不调用外部 API。

### 英文→中文（25个单词）
hello, world, love, happy, book, computer, time, work, study, beautiful, friend, water, food, music, apple, good, bad, big, small, new, old, day, night, home, school, life, people

### 中文→英文（20个词汇）
你好, 世界, 爱, 快乐, 书, 电脑, 时间, 工作, 学习, 美丽, 朋友, 水, 食物, 音乐, 苹果, 好, 大, 小, 家, 生活

### 数据结构
每个单词包含：
- 音标（英式/美式）或拼音
- 中文/英文翻译
- 词性与释义（多条）
- 例句（中英对照）
- 同义词/反义词

## 发音功能说明

发音功能使用浏览器原生的 **Web Speech API** 实现。

### ⚠️ 重要提示
- **Google Chrome 浏览器无法使用发音功能**
- **请使用 Microsoft Edge 浏览器**以获得最佳体验

### 浏览器支持情况
| 浏览器 | 支持情况 |
|--------|----------|
| Microsoft Edge | ✅ 完全支持（推荐） |
| Google Chrome | ⚠️部分支持 |
| Firefox | ⚠️ 部分支持 |
| Safari | ⚠️ 部分支持 |

### 常见问题排查
如果发音功能无法使用，请检查：
1. 是否使用 Edge 浏览器（Chrome 不支持）
2. 是否在 localhost 或 HTTPS 环境下运行
3. 系统是否安装了语音包（Windows 默认已安装）
4. 浏览器是否允许音频播放

### 采用本地mock数据
Free Dictionary API 不提供中文翻译，由于没有接入专业翻译 API，中文翻译覆盖有限。
如果查询的单词不在本地词库中，可能只显示英文释义。要获得完整的中英互译，建议接入有道/百度等翻译 API。

## 项目结构

```
├── README.md                 # 项目说明文档
├── docker-compose.yml        # Docker Compose 配置
├── .gitignore               # Git 忽略文件
└── frontend-admin/          # 前端项目代码
    ├── Dockerfile           # Docker 构建文件（支持 ARM/X86）
    ├── nginx.conf           # Nginx 配置
    ├── package.json         # 项目依赖
    ├── vite.config.js       # Vite 配置
    ├── index.html           # 入口 HTML
    ├── public               # 公共资源
    └── src/
        ├── main.js          # 应用入口
        ├── App.vue          # 根组件
        ├── api/             # API 接口层
        ├── assets/          # 静态资源
        ├── components/      # 公共组件
        ├── composables/     # 组合式函数
        ├── stores/          # Pinia 状态管理
        └── utils/           # 工具函数
```

