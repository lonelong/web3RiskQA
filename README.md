# 🛡️ Web3 风险问答助手

> 基于本地 AI（Ollama + Qwen2.5）的 Web3 风险分析工具  
> 黑客松项目 - 无需云 API，结构化风险可视化

---

## 📌 项目简介

这是一个专注于 **Web3 安全教育** 的智能问答助手，特色：
- ✅ **本地运行**：使用 Ollama + Qwen2.5 中文模型，无需联网 API
- ✅ **结构化输出**：每次回答都包含风险等级、关键要点、行动清单、代码示例
- ✅ **三大模式**：DeFi 风险、合约安全、交易基础
- ✅ **即时可视化**：左侧聊天 + 右侧风险面板

**适用场景**：Web3 新手学习、开发者安全审计、风险教育演示

---

## 🚀 快速开始（Windows 完整流程）

### 前置要求
- Node.js 18+ （[下载地址](https://nodejs.org/)）
- Ollama （本地 AI 运行环境）

### 1️⃣ 安装 Ollama（Windows）

```bash
# 访问官网下载安装包
https://ollama.com/download/windows

# 或使用 winget 安装（推荐）
winget install Ollama.Ollama

# 安装后验证
ollama -v
```

### 2️⃣ 下载 AI 模型

```bash
# 拉取中文优化模型（推荐：3b 版本，稳定快速）
ollama pull qwen2.5:3b

# 可选：如果机器性能强，可用 7b
ollama pull qwen2.5:7b
```

**重要**：如果你用 `qwen2.5:7b`，需要修改 `src/utils/ollama.ts` 第 4 行：
```typescript
const MODEL_NAME = 'qwen2.5:7b';  // 改成你的模型
```

### 3️⃣ 启动 Ollama 服务

```bash
# 在一个终端窗口运行（保持运行）
ollama serve
```

**注意**：这个窗口不能关闭，Ollama 需要一直在后台运行。

### 4️⃣ 安装项目依赖

```bash
# 打开新的终端窗口，进入项目目录
cd /Volumes/ZHITAI_7100/web-dome/web3RiskQA

# 安装依赖
npm install
```

### 5️⃣ 启动开发服务器

```bash
npm run dev
```

浏览器会自动打开 `http://localhost:3000`

---

## ✨ 核心功能

### 基础功能
- ✅ **本地 AI**：Ollama + Qwen2.5，无需云 API
- ✅ **结构化输出**：风险等级、要点、清单、代码
- ✅ **三大模式**：DeFi 风险、合约安全、交易基础
- ✅ **即时可视化**：左侧聊天 + 右侧风险面板

### v2.0 新增功能 🆕
- ✅ **历史记录**：自动保存对话，支持搜索和恢复
- ✅ **Markdown 渲染**：富文本显示，专业排版
- ✅ **代码高亮**：多语言语法着色
- ✅ **交互式清单**：可勾选的行动清单
- ✅ **流畅动画**：优化的 UI/UX 体验

## 🎯 核心功能演示

### Demo Day 必杀三问（中文，效果最好）

1️⃣ **DeFi 模式**  
问题：`"什么是流动性挖矿？主要风险有哪些？"`

2️⃣ **合约安全模式**  
问题：`"重入攻击是什么？怎么防？给一个 Solidity 示例。"`

3️⃣ **交易基础模式**  
问题：`"为什么授权（approve）会有风险？普通用户怎么避免？"`

### 输出示例
每次回答都包含：
- 🚨 **风险等级**：LOW / MEDIUM / HIGH（带评分 1-10）
- 📝 **详细解答**：Markdown 格式的完整说明
- 🎯 **关键要点**：3-5 个核心知识点
- ✅ **行动清单**：可勾选的执行步骤
- 💻 **代码示例**：Solidity/JavaScript 示例（如适用）

---

## 📂 项目结构

```
web3RiskQA/
├── src/
│   ├── components/          # React 组件
│   │   ├── AppHeader.tsx    # 顶部导航 + 模式切换
│   │   ├── ChatMessages.tsx # 消息列表
│   │   ├── ChatComposer.tsx # 输入框 + 示例问题
│   │   └── AnswerPanel.tsx  # 右侧风险分析面板
│   ├── types/
│   │   └── index.ts         # TypeScript 类型定义
│   ├── utils/
│   │   ├── ollama.ts        # Ollama API 调用（核心）
│   │   ├── constants.ts     # 模式配置 + 示例问题
│   │   └── storage.ts       # 本地存储（未来扩展）
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # 入口文件
│   └── index.css            # 全局样式
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## ⚙️ 配置说明

### 切换模型
如果要使用不同的 Ollama 模型，修改 `src/utils/ollama.ts`：

```typescript
// 第 4 行
const MODEL_NAME = 'qwen2.5:3b';  // 改成你想用的模型
```

支持的模型（中文优先）：
- `qwen2.5:3b` - 推荐，速度快，占用低
- `qwen2.5:7b` - 更强，需要更多内存
- `llama3:8b` - 英文强，中文一般

### 调整温度参数
在 `src/utils/ollama.ts` 第 63-64 行：

```typescript
options: {
  temperature: 0.7,  // 0-1，越高越创意，越低越严谨
  top_p: 0.9,
}
```

---

## 🔧 常见问题

### Q1: 点击发送后无响应？
**A:** 检查 Ollama 是否在运行：
```bash
# 在终端运行
ollama serve
```

### Q2: 报错 "Connection refused"
**A:** 可能端口被占用，检查：
```bash
# Windows 查看端口占用
netstat -ano | findstr :11434

# 如果被占用，杀掉进程或重启 Ollama
```

### Q3: JSON 解析失败
**A:** 这是模型输出格式问题，代码已有兜底处理，会显示：
- 错误提示
- 检查清单（引导用户排查）

### Q4: 模型下载太慢
**A:** Ollama 国内可能较慢，可以：
1. 使用代理
2. 或等待下载完成（只需一次）

### Q5: 想换成英文模型？
**A:** 修改 `MODEL_NAME` 为 `llama3:8b`，同时需要修改 `SYSTEM_PROMPT` 为英文提示词。

---

## 🎨 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18 + TypeScript |
| 构建工具 | Vite 5 |
| UI 图标 | Lucide React |
| AI 模型 | Ollama + Qwen2.5（本地） |
| API 调用 | Fetch API（原生） |

---

## 📊 48 小时开发排期（参考）

### Day 1（MVP）
- ✅ 0-2h: 安装 Ollama + 模型
- ✅ 2-5h: 项目骨架 + 布局
- ✅ 5-8h: 聊天 UI
- ✅ 8-12h: Ollama 集成 + JSON 强制
- ✅ 12-16h: 右侧风险面板
- ✅ 16-18h: 示例问题 + 美化

### Day 2（交付）
- ⏳ 0-3h: 历史记录（localStorage）
- ⏳ 3-6h: 模式切换 + 示例问题
- ⏳ 6-9h: README + 文档
- ⏳ 9-12h: 录屏 + PPT
- ⏳ 12-15h: 讲解稿彩排
- ⏳ 15-18h: 错误兜底 + 最终测试

---

## 🌟 未来扩展方向

- [x] **历史记录**：保存对话到 localStorage ✅ 已完成
- [x] **Markdown 渲染**：富文本显示 ✅ 已完成
- [x] **代码高亮**：语法着色 ✅ 已完成
- [ ] **导出功能**：导出风险报告为 PDF/Markdown
- [ ] **多模型切换**：支持在 UI 中切换不同模型
- [ ] **语音输入**：集成 Web Speech API
- [ ] **暗色模式**：夜间友好
- [ ] **RAG 知识库**：接入 Web3 安全文档向量库

---

## 📝 许可证

MIT License - 自由使用、修改、分发

---

## 👥 贡献

欢迎提 Issue 和 PR！

---

## 📧 联系方式

如有问题，请通过以下方式联系：
- GitHub Issues
- Email: your-email@example.com

---

**祝你黑客松顺利！🚀**
