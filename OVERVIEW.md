# 📋 项目总览

## 🎯 项目信息

**项目名称**：Web3 风险问答助手  
**版本**：1.0.0  
**类型**：黑客松项目 / 教育工具  
**技术栈**：React + TypeScript + Vite + Ollama  
**开发时间**：48 小时（预估）  
**目标用户**：Web3 新手、开发者、安全研究者

---

## 🌟 核心特性

### 1. 本地 AI 驱动
- ✅ 使用 Ollama + Qwen2.5 中文模型
- ✅ 完全离线运行，保护隐私
- ✅ 零 API 成本
- ✅ 不依赖网络质量

### 2. 结构化风险分析
- ✅ 自动评估风险等级（LOW/MEDIUM/HIGH）
- ✅ 提供 1-10 分的风险评分
- ✅ 列出具体风险原因
- ✅ 生成可执行的行动清单

### 3. 三大专业模式
- 💰 **DeFi 风险**：流动性挖矿、AMM、收益农场
- 🔒 **合约安全**：重入攻击、溢出、权限漏洞
- 📊 **交易基础**：授权、Gas、钱包安全

### 4. 智能问答
- ✅ 中文优化，专业但易懂
- ✅ 自动生成代码示例（Solidity/JavaScript）
- ✅ 支持上下文理解（记住最近 4 条消息）
- ✅ 内置示例问题，快速上手

---

## 📊 技术架构

```
┌────────────────────────────────────────┐
│           前端 (React)                  │
│  ┌────────────┐    ┌────────────────┐  │
│  │  聊天界面  │    │  风险分析面板  │  │
│  └────────────┘    └────────────────┘  │
│         ↓ Fetch API ↓                  │
└────────────────────────────────────────┘
              ↓
┌────────────────────────────────────────┐
│      Ollama HTTP API (本地)            │
│      http://localhost:11434            │
│         ↓                              │
│    Qwen2.5:3b 模型推理                 │
└────────────────────────────────────────┘
```

### 技术选型理由

| 技术 | 选择理由 |
|------|---------|
| React | 组件化、生态成熟、易于上手 |
| TypeScript | 类型安全、减少运行时错误 |
| Vite | 快速开发、即时热更新 |
| Ollama | 本地 AI、隐私保护、零成本 |
| Qwen2.5 | 中文强、推理快、模型小 |
| Inline Styles | 快速开发、无需配置 |

---

## 📁 项目结构

```
web3RiskQA/
├── src/
│   ├── components/          # React 组件
│   │   ├── AppHeader.tsx    # 顶部导航
│   │   ├── ChatMessages.tsx # 消息列表
│   │   ├── ChatComposer.tsx # 输入框
│   │   └── AnswerPanel.tsx  # 风险面板
│   ├── types/
│   │   └── index.ts         # 类型定义
│   ├── utils/
│   │   ├── ollama.ts        # ⭐ Ollama API 调用
│   │   ├── constants.ts     # 配置常量
│   │   └── storage.ts       # 本地存储（未来）
│   ├── App.tsx              # 主应用
│   ├── main.tsx             # 入口
│   └── index.css            # 全局样式
├── public/                  # 静态资源
├── README.md                # 项目文档
├── QUICKSTART.md            # 快速启动
├── DEMO_GUIDE.md            # 演示指南
├── CHECKLIST.md             # 检查清单
├── TUTORIAL.md              # 使用教程
├── TROUBLESHOOTING.md       # 故障排查
├── TECHNICAL.md             # 技术文档
├── PROJECT_STRUCTURE.md     # 结构说明
├── package.json             # 依赖配置
├── vite.config.ts           # Vite 配置
├── tsconfig.json            # TS 配置
├── start.bat                # Windows 启动脚本
└── start.sh                 # Unix 启动脚本
```

---

## 🚀 快速开始（3 步）

### 步骤 1：安装 Ollama
```bash
# Windows
winget install Ollama.Ollama

# macOS
brew install ollama

# Linux
curl -fsSL https://ollama.com/install.sh | sh
```

### 步骤 2：下载模型
```bash
ollama pull qwen2.5:3b
```

### 步骤 3：启动项目
```bash
# Windows
start.bat

# macOS/Linux
./start.sh
```

访问 `http://localhost:3000` 即可！

---

## 📚 文档导航

### 新手必读
1. **QUICKSTART.md** - 5 分钟快速启动
2. **TUTORIAL.md** - 使用教程
3. **README.md** - 完整文档

### 开发者
1. **TECHNICAL.md** - 技术架构
2. **PROJECT_STRUCTURE.md** - 文件说明
3. **源代码注释** - 代码内注释

### 演示准备
1. **DEMO_GUIDE.md** - 演示流程
2. **CHECKLIST.md** - 检查清单
3. **TROUBLESHOOTING.md** - 故障排查

---

## 🎯 Demo Day 必杀技

### 三个经典问题（中文，效果最佳）

1️⃣ **DeFi 模式**
```
问题：什么是流动性挖矿？主要风险有哪些？
预期：风险等级 MEDIUM，详细解释，行动清单
```

2️⃣ **合约安全模式**
```
问题：重入攻击是什么？怎么防？给一个 Solidity 示例。
预期：风险等级 HIGH，Solidity 代码示例
```

3️⃣ **交易基础模式**
```
问题：为什么授权（approve）会有风险？普通用户怎么避免？
预期：风险等级 HIGH，实用建议清单
```

---

## ✅ 核心功能检查

- [x] 三种模式切换
- [x] 示例问题快速点击
- [x] 自定义问题输入
- [x] 结构化 JSON 输出
- [x] 风险等级自动评估
- [x] 关键要点列表
- [x] 可勾选行动清单
- [x] 代码示例渲染
- [x] 加载状态提示
- [x] 错误兜底处理

---

## 🔧 系统要求

### 最低配置
- **CPU**：双核 2.0GHz+
- **内存**：4GB RAM
- **硬盘**：5GB 可用空间
- **操作系统**：Windows 10+, macOS 10.15+, Linux

### 推荐配置
- **CPU**：四核 3.0GHz+
- **内存**：8GB RAM
- **硬盘**：10GB 可用空间（SSD）
- **操作系统**：Windows 11, macOS 13+, Ubuntu 22.04+

### 软件依赖
- Node.js 18+
- Ollama 0.1.0+
- 现代浏览器（Chrome 90+, Firefox 88+, Safari 14+）

---

## 🎨 UI/UX 设计

### 配色方案
- **主色**：紫色渐变 `#667eea` → `#764ba2`
- **背景**：浅灰 `#f1f5f9`, `#f8fafc`
- **文字**：深灰 `#1e293b`, `#334155`
- **强调**：白色 `#ffffff`

### 风险等级颜色
- **LOW**：绿色 `#22c55e`
- **MEDIUM**：橙色 `#f59e0b`
- **HIGH**：红色 `#ef4444`

### 布局
- **响应式**：左右分栏（桌面），上下堆叠（移动端，未来）
- **比例**：聊天区 55%，风险面板 45%
- **字体**：系统默认 + 中文优化

---

## 📈 性能指标

### 目标
- ⏱️ **首次加载**：< 2 秒
- ⏱️ **AI 响应**：< 10 秒（受硬件影响）
- 💾 **包大小**：< 500KB（生产构建）
- 🖼️ **UI 流畅度**：60fps

### 实际测试（参考）
- 开发环境启动：1-2 秒
- AI 响应（qwen2.5:3b）：3-8 秒（取决于问题复杂度）
- 页面切换：即时

---

## 🔒 安全与隐私

### 隐私保护
- ✅ 完全本地运行
- ✅ 无数据上传云端
- ✅ 无第三方跟踪
- ✅ 无需注册登录

### 安全措施
- ✅ React 自动转义（防 XSS）
- ✅ TypeScript 类型检查
- ✅ Ollama 本地隔离
- ✅ 无外部依赖注入

---

## 📝 版本历史

### v1.0.0 (当前版本)
**发布日期**：2025-01-19

**功能**：
- ✅ 三种模式（DeFi/安全/交易）
- ✅ 结构化 JSON 输出
- ✅ 风险等级评估
- ✅ 代码示例生成
- ✅ 示例问题库

**已知限制**：
- ⚠️ 无历史记录持久化
- ⚠️ 无 Markdown 渲染
- ⚠️ 无响应式移动端

---

## 🚧 未来规划

### v1.1.0（计划中）
- [ ] 历史记录保存（localStorage）
- [ ] 导出对话为 Markdown/PDF
- [ ] Markdown 富文本渲染
- [ ] 代码语法高亮

### v1.2.0（规划中）
- [ ] 响应式移动端适配
- [ ] 暗色模式
- [ ] 多模型切换
- [ ] 自定义 System Prompt

### v2.0.0（长期愿景）
- [ ] RAG 知识库集成
- [ ] 多语言支持（英文、日文）
- [ ] 语音输入/输出
- [ ] 协作功能（多人使用）

---

## 🤝 贡献指南

### 如何贡献
1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

### 代码规范
- 使用 TypeScript
- 遵循现有代码风格
- 添加必要的注释
- 更新相关文档

---

## 📄 许可证

MIT License

Copyright (c) 2025 Web3 Risk QA Team

免费使用、修改、分发，但需保留版权声明。

---

## 📞 联系方式

- **GitHub**：[项目仓库链接]
- **Email**：your-email@example.com
- **Discord**：[社区链接]
- **Telegram**：[群组链接]

---

## 🙏 致谢

### 技术支持
- [Ollama](https://ollama.com/) - 本地 AI 运行环境
- [Alibaba Qwen](https://github.com/QwenLM/Qwen) - 中文大模型
- [React](https://react.dev/) - UI 框架
- [Vite](https://vitejs.dev/) - 构建工具

### 灵感来源
- Web3 安全教育社区
- 黑客松参赛者
- 开源贡献者

---

## 🎉 开始使用

现在你已经了解整个项目！

**下一步**：
1. 阅读 `QUICKSTART.md` 启动项目
2. 阅读 `TUTORIAL.md` 学习使用
3. 如需演示，查看 `DEMO_GUIDE.md`

**祝你使用愉快！** 🚀

---

**最后更新**：2025-01-19  
**项目状态**：✅ 可交付（黑客松就绪）
