# 🔬 技术架构文档

## 目录
1. [系统架构](#系统架构)
2. [核心技术](#核心技术)
3. [数据流](#数据流)
4. [关键设计决策](#关键设计决策)
5. [性能优化](#性能优化)
6. [安全考虑](#安全考虑)

---

## 系统架构

### 整体架构图

```
┌─────────────────────────────────────────────────┐
│                 浏览器（前端）                    │
│  ┌───────────────────────────────────────────┐  │
│  │         React Application                 │  │
│  │  ┌─────────────┐    ┌──────────────────┐ │  │
│  │  │  聊天界面   │    │  风险分析面板    │ │  │
│  │  │  (左侧)     │    │  (右侧)          │ │  │
│  │  └─────────────┘    └──────────────────┘ │  │
│  └───────────────────────────────────────────┘  │
│                     ↓ Fetch API                 │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│           Ollama HTTP API                       │
│           (localhost:11434)                     │
│  ┌───────────────────────────────────────────┐  │
│  │         AI 模型推理                        │  │
│  │         (Qwen2.5:3b)                      │  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

### 技术栈分层

| 层级 | 技术 | 作用 |
|------|------|------|
| **展示层** | React 18 + TypeScript | UI 组件和交互 |
| **构建层** | Vite 5 | 快速开发和构建 |
| **样式层** | CSS-in-JS (Inline Styles) | 组件样式 |
| **图标层** | Lucide React | 矢量图标 |
| **AI 层** | Ollama + Qwen2.5 | 本地模型推理 |
| **数据层** | localStorage (未来) | 本地持久化 |

---

## 核心技术

### 1. React 状态管理

**策略**：使用 React Hooks（`useState`）进行简单状态管理

**关键状态**：
```typescript
const [mode, setMode] = useState<Mode>('defi');
const [messages, setMessages] = useState<Message[]>([]);
const [currentAnswer, setCurrentAnswer] = useState<StructuredAnswer | null>(null);
const [isLoading, setIsLoading] = useState(false);
```

**为什么不用 Redux/Zustand？**
- 项目规模小，状态简单
- 避免过度工程化
- 降低学习曲线

---

### 2. Ollama API 集成

**API 端点**：`POST http://localhost:11434/api/chat`

**请求格式**：
```json
{
  "model": "qwen2.5:3b",
  "messages": [
    {
      "role": "system",
      "content": "你是 Web3 风险顾问..."
    },
    {
      "role": "user",
      "content": "什么是流动性挖矿？"
    }
  ],
  "stream": false,
  "options": {
    "temperature": 0.7,
    "top_p": 0.9
  }
}
```

**响应格式**：
```json
{
  "message": {
    "role": "assistant",
    "content": "{\"answer_markdown\": \"...\", ...}"
  }
}
```

---

### 3. 强制结构化输出

**核心挑战**：LLM 输出不稳定，可能返回非 JSON

**解决方案**：

#### 方案 1：System Prompt 约束
```typescript
const SYSTEM_PROMPT = `
你是 Web3 风险顾问...

**严格要求：你的回答必须是有效的 JSON 格式，不能包含任何其他文本。**

JSON 结构如下：
{
  "answer_markdown": "...",
  "risk": {...},
  ...
}
`;
```

#### 方案 2：解析兜底
```typescript
try {
  let jsonContent = rawContent.trim();
  // 清理 Markdown 代码块
  if (jsonContent.startsWith('```json')) {
    jsonContent = jsonContent.replace(/^```json\s*/i, '').replace(/```\s*$/, '');
  }
  parsedAnswer = JSON.parse(jsonContent);
} catch (parseError) {
  // 返回默认结构
  parsedAnswer = {
    answer_markdown: rawContent,
    risk: { level: 'MEDIUM', score: 5, reasons: ['...'] },
    key_points: ['...'],
    checklist: ['...'],
    snippets: []
  };
}
```

---

### 4. TypeScript 类型系统

**核心类型定义**：

```typescript
export interface StructuredAnswer {
  answer_markdown: string;        // Markdown 格式的详细回答
  risk: {
    level: 'LOW' | 'MEDIUM' | 'HIGH';  // 风险等级
    score: number;                     // 1-10 评分
    reasons: string[];                 // 风险原因
  };
  key_points: string[];           // 关键要点
  checklist: string[];            // 行动清单
  snippets: {                     // 代码示例
    language: string;
    code: string;
    description: string;
  }[];
}
```

**优势**：
- 编译时类型检查
- IDE 自动补全
- 减少运行时错误

---

## 数据流

### 完整交互流程

```
1. 用户输入问题
   ↓
2. ChatComposer 触发 onSendMessage
   ↓
3. App.tsx 创建 userMessage 对象
   ↓
4. 调用 callOllama(content, messages)
   ↓
5. 构建 API 请求（System Prompt + 历史 + 用户问题）
   ↓
6. Fetch API → Ollama HTTP API
   ↓
7. Ollama 使用 Qwen2.5 模型推理
   ↓
8. 返回 JSON 格式的结构化答案
   ↓
9. JSON 解析 + 错误兜底
   ↓
10. 创建 assistantMessage 对象
    ↓
11. 更新 messages 和 currentAnswer 状态
    ↓
12. React 重新渲染
    ↓
13. ChatMessages 显示对话
    ↓
14. AnswerPanel 显示风险分析
```

---

## 关键设计决策

### 1. 为什么选择本地 AI？

**优势**：
- ✅ **隐私保护**：数据不离开本地
- ✅ **成本控制**：无 API 调用费用
- ✅ **演示稳定**：不依赖网络质量
- ✅ **技术展示**：展现本地部署能力

**劣势**：
- ❌ 需要用户安装 Ollama
- ❌ 模型大小（2-4GB）
- ❌ 推理速度受限于硬件

**权衡**：黑客松场景下，创新性 > 易用性

---

### 2. 为什么使用 Inline Styles？

**原因**：
- 快速开发，无需配置 CSS 预处理器
- 组件样式内聚，便于复制和移动
- 避免 CSS 类名冲突
- TypeScript 类型检查支持

**示例**：
```typescript
const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem',
  },
};
```

---

### 3. 为什么不使用 UI 库（如 Ant Design）？

**原因**：
- 减少打包体积
- 完全自定义样式
- 避免学习额外 API
- 展示原生 React 能力

**权衡**：开发速度略慢，但灵活性更高

---

### 4. 为什么选择 Qwen2.5？

**对比**：

| 模型 | 中文能力 | 大小 | 推理速度 | 适用场景 |
|------|---------|------|---------|----------|
| **Qwen2.5:3b** | ⭐⭐⭐⭐⭐ | 2GB | 快 | **推荐** |
| Qwen2.5:7b | ⭐⭐⭐⭐⭐ | 4GB | 中 | 高性能机器 |
| Llama3:8b | ⭐⭐⭐ | 4.7GB | 中 | 英文优先 |

**结论**：Qwen2.5:3b 在中文理解和推理速度间取得最佳平衡

---

## 性能优化

### 1. 减少不必要的渲染

**策略**：
- 使用 `React.memo`（未来）
- 合理拆分组件
- 避免在 render 中创建新对象

**当前状态**：项目简单，暂未优化

---

### 2. 对话历史截断

**代码**（`src/utils/ollama.ts`）：
```typescript
...conversationHistory.slice(-4).map(msg => ({
  role: msg.role,
  content: msg.role === 'user' ? msg.content : msg.structured?.answer_markdown || msg.content
})),
```

**原因**：
- 限制 Token 数量（成本和速度）
- 保留最近 4 条消息即可提供上下文

---

### 3. 异步加载优化

**Loading 状态**：
```typescript
const [isLoading, setIsLoading] = useState(false);

// 禁用输入框
<ChatComposer disabled={isLoading} />

// 显示加载动画
<AnswerPanel isLoading={isLoading} />
```

---

## 安全考虑

### 1. XSS 防护

**React 自带防护**：
- 自动转义用户输入
- 使用 `dangerouslySetInnerHTML` 需谨慎

**当前项目**：
- 用户输入直接显示（React 已转义）
- Markdown 渲染未使用富文本库（安全）

---

### 2. API 注入防护

**风险**：用户可能构造恶意 Prompt

**缓解措施**：
- System Prompt 固定，用户无法修改
- 用户输入仅作为 `user` role 的 content
- Ollama 本地运行，无外部暴露

---

### 3. 数据隐私

**优势**：
- 完全本地运行
- 无数据上传到云端
- 用户数据不离开电脑

**未来**（localStorage）：
- 数据存储在浏览器本地
- 需提示用户清除浏览器缓存即可删除

---

## 扩展性设计

### 1. 新增模式

**步骤**：
1. 修改 `src/types/index.ts` 添加新 Mode
2. 修改 `src/utils/constants.ts` 添加配置
3. 无需修改组件代码（动态渲染）

---

### 2. 新增字段

**示例**：在 `StructuredAnswer` 中添加 `confidence`

**步骤**：
1. 修改 `src/types/index.ts`
2. 修改 `SYSTEM_PROMPT` 要求输出该字段
3. 修改 `AnswerPanel` 渲染该字段

---

### 3. 多模型支持

**未来架构**：
```typescript
const MODEL_OPTIONS = [
  { name: 'Qwen2.5:3b', label: '快速模式' },
  { name: 'Qwen2.5:7b', label: '强力模式' },
];

const [selectedModel, setSelectedModel] = useState('qwen2.5:3b');
```

---

## 技术债务（已知限制）

### 当前版本
- ⚠️ 无历史记录持久化
- ⚠️ 无 Markdown 渲染（仅纯文本）
- ⚠️ 无代码语法高亮
- ⚠️ 无响应式布局（移动端未优化）
- ⚠️ 无国际化支持

### 未来优化方向
- [ ] 集成 `react-markdown`
- [ ] 集成 `highlight.js`
- [ ] 实现 localStorage 持久化
- [ ] 添加响应式设计
- [ ] 支持暗色模式

---

## 开发者指南

### 添加新功能的步骤

1. **需求分析**：确定功能范围
2. **类型定义**：在 `src/types/` 添加类型
3. **工具函数**：在 `src/utils/` 添加逻辑
4. **组件开发**：在 `src/components/` 创建 UI
5. **集成测试**：在 `App.tsx` 集成
6. **文档更新**：更新 README

---

### 调试技巧

**浏览器 DevTools**：
```javascript
// 在 App.tsx 添加
console.log('Current State:', { mode, messages, currentAnswer });

// 在 ollama.ts 添加
console.log('API Request:', { model, messages });
console.log('API Response:', data);
```

**Ollama 日志**：
```bash
# 启动时查看日志
ollama serve
```

---

## 性能指标

### 目标指标
- ⏱️ **首次加载**：< 2 秒
- ⏱️ **AI 响应**：< 10 秒（取决于硬件）
- 💾 **包大小**：< 500KB（未压缩）
- 🖼️ **FPS**：60fps（UI 交互）

### 测量工具
- Chrome DevTools Performance
- Lighthouse
- Vite Bundle Analyzer

---

## 总结

这个项目采用**简单直接**的技术栈：
- React 处理 UI
- Ollama 提供 AI 能力
- TypeScript 保证类型安全
- Inline Styles 快速开发

**设计哲学**：
- 最小化依赖
- 优先可交付性
- 保持代码简单易懂

**适用场景**：
- 黑客松快速原型
- Web3 教育工具
- 本地 AI 应用示范

---

**有问题？查看 `TROUBLESHOOTING.md` 或提交 Issue！** 🚀
