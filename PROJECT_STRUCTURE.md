# 📦 项目文件说明

## 📁 核心目录结构

```
web3RiskQA/
├── src/                     # 源代码目录
│   ├── components/          # React 组件
│   │   ├── AppHeader.tsx    # 顶部导航 + 模式切换
│   │   ├── ChatMessages.tsx # 消息列表显示
│   │   ├── ChatComposer.tsx # 输入框 + 示例问题
│   │   └── AnswerPanel.tsx  # 右侧风险分析面板
│   ├── types/               # TypeScript 类型定义
│   │   └── index.ts         # 所有接口和类型
│   ├── utils/               # 工具函数
│   │   ├── ollama.ts        # ⭐ Ollama API 调用（核心）
│   │   ├── constants.ts     # 模式配置 + 示例问题
│   │   └── storage.ts       # 本地存储（历史记录）
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # React 入口文件
│   └── index.css            # 全局样式
├── public/                  # 静态资源（当前为空）
├── package.json             # 项目依赖配置
├── vite.config.ts           # Vite 构建配置
├── tsconfig.json            # TypeScript 配置
└── index.html               # HTML 模板
```

---

## 📄 关键文件详解

### 1️⃣ `src/utils/ollama.ts` ⭐ 核心逻辑
**作用**：调用本地 Ollama API，强制输出结构化 JSON

**关键点**：
- `SYSTEM_PROMPT`：强约束提示词，确保模型输出 JSON
- `callOllama()`：发送请求到 `http://localhost:11434/api/chat`
- JSON 解析兜底：处理模型输出格式异常

**你可能需要修改的地方**：
```typescript
const MODEL_NAME = 'qwen2.5:3b';  // 第 4 行：改成你的模型
```

---

### 2️⃣ `src/utils/constants.ts`
**作用**：定义三种模式和示例问题

**内容**：
- `defi`：DeFi 风险模式
- `security`：合约安全模式
- `trading`：交易基础模式

**自定义**：在这里添加更多示例问题或新模式

---

### 3️⃣ `src/components/AnswerPanel.tsx`
**作用**：渲染右侧风险分析面板

**包含**：
- `RiskBadge`：风险等级卡片（LOW/MEDIUM/HIGH）
- 详细解答（Markdown）
- 关键要点列表
- 行动清单（可勾选）
- 代码示例（Syntax Highlighting）

---

### 4️⃣ `src/App.tsx`
**作用**：主应用逻辑，状态管理

**状态**：
- `mode`：当前模式（defi/security/trading）
- `messages`：对话历史
- `currentAnswer`：当前结构化答案
- `isLoading`：加载状态

---

## 📚 文档文件

### `README.md`
完整项目文档，包含：
- 项目介绍
- 安装步骤
- 使用方法
- 技术栈
- 常见问题

### `QUICKSTART.md`
5 分钟快速启动指南，适合快速上手

### `DEMO_GUIDE.md`
黑客松演示指南，包含：
- 演示流程（5 分钟）
- 三个 Demo 问题
- 问答准备
- PPT 建议

### `CHECKLIST.md`
演示前检查清单，确保一切就绪

---

## 🛠️ 配置文件

### `package.json`
**依赖**：
- `react` + `react-dom`：前端框架
- `lucide-react`：图标库
- `vite`：构建工具
- `typescript`：类型支持

**脚本**：
- `npm run dev`：启动开发服务器
- `npm run build`：生产构建
- `npm run preview`：预览构建结果

---

### `vite.config.ts`
Vite 配置：
- 端口：3000
- 自动打开浏览器
- React 插件

---

### `tsconfig.json`
TypeScript 配置：
- 严格模式
- ES2020 目标
- JSX 支持

---

## 🚀 启动脚本

### `start.bat`（Windows）
自动化启动脚本：
1. 检查 Ollama 是否运行
2. 检查模型是否下载
3. 启动开发服务器

### `start.sh`（macOS/Linux）
与 `start.bat` 功能相同，适用于 Unix 系统

---

## 🎨 样式文件

### `src/index.css`
全局样式：
- 字体设置（中文优化）
- 滚动条样式
- 按钮悬停效果
- 输入框聚焦效果
- 加载动画

---

## 📝 类型定义（`src/types/index.ts`）

### 核心类型：
```typescript
RiskLevel       // 风险等级：LOW/MEDIUM/HIGH
Mode            // 模式：defi/security/trading
Risk            // 风险对象：level + score + reasons
CodeSnippet     // 代码片段：language + code + description
StructuredAnswer // 结构化答案（核心）
Message         // 消息对象
ChatHistory     // 对话历史（未来扩展）
```

---

## 🔧 自定义修改指南

### 1. 添加新模式
**修改文件**：`src/utils/constants.ts`

```typescript
export const MODE_CONFIGS: Record<Mode, ModeConfig> = {
  // ... 现有模式
  myNewMode: {
    name: '我的新模式',
    icon: '🆕',
    description: '描述',
    examples: ['问题1', '问题2']
  }
};
```

**同时修改**：`src/types/index.ts` 中的 `Mode` 类型

---

### 2. 更换模型
**修改文件**：`src/utils/ollama.ts` 第 4 行

```typescript
const MODEL_NAME = 'llama3:8b';  // 换成你的模型
```

**注意**：如果换成英文模型，需要同时修改 `SYSTEM_PROMPT` 为英文

---

### 3. 调整 UI 样式
**主要文件**：
- `src/components/*.tsx`：每个组件的 `styles` 对象
- `src/index.css`：全局样式

**建议**：使用内联样式（已配置），方便快速调整

---

### 4. 添加新功能
**推荐位置**：
- 新组件 → `src/components/`
- 工具函数 → `src/utils/`
- 类型定义 → `src/types/`

---

## 📊 数据流

```
用户输入
  ↓
ChatComposer 组件
  ↓
App.tsx (handleSendMessage)
  ↓
callOllama() [utils/ollama.ts]
  ↓
Ollama API (http://localhost:11434)
  ↓
JSON 解析
  ↓
StructuredAnswer 对象
  ↓
AnswerPanel 组件（渲染）
```

---

## ✅ 文件完整性检查

运行以下命令验证所有文件都存在：

```bash
# 检查核心文件
ls -la src/utils/ollama.ts
ls -la src/components/AnswerPanel.tsx
ls -la package.json
ls -la README.md

# 检查目录结构
tree -L 2
```

---

## 🆘 获取帮助

如果对某个文件不理解，可以：
1. 查看文件内的注释
2. 阅读 `README.md`
3. 运行 `npm run dev` 实际体验
4. 查看浏览器控制台的 console.log

---

**现在你已经了解整个项目的结构！开始开发吧！** 🚀
