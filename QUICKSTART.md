# 🚀 5 分钟快速启动指南

## Windows 系统

### 步骤 1：安装 Ollama
```bash
# 访问官网下载
https://ollama.com/download/windows

# 或使用 winget
winget install Ollama.Ollama
```

### 步骤 2：下载模型
```bash
# 打开命令行（CMD 或 PowerShell）
ollama pull qwen2.5:3b
```

### 步骤 3：启动项目
```bash
# 方法 1：使用启动脚本（推荐）
start.bat

# 方法 2：手动启动
# 终端 1
ollama serve

# 终端 2（新窗口）
cd /Volumes/ZHITAI_7100/web-dome/web3RiskQA
npm install
npm run dev
```

### 步骤 4：打开浏览器
访问：`http://localhost:3000`

---

## macOS/Linux 系统

### 步骤 1：安装 Ollama
```bash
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
# 给启动脚本执行权限
chmod +x start.sh

# 运行启动脚本
./start.sh
```

---

## 验证是否成功

### 检查 Ollama
```bash
# 应该返回版本号
ollama -v

# 应该列出 qwen2.5:3b
ollama list
```

### 检查项目
1. 浏览器自动打开 `http://localhost:3000`
2. 看到标题：**Web3 风险问答助手**
3. 三个模式按钮：DeFi 风险、合约安全、交易基础
4. 四个示例问题

---

## 快速测试

点击示例问题：`"什么是流动性挖矿？主要风险有哪些？"`

**预期结果**（5-10 秒）：
- ✅ 左侧显示你的问题
- ✅ 左侧显示 AI 回复
- ✅ 右侧显示风险等级（如 MEDIUM）
- ✅ 右侧显示关键要点、行动清单

---

## 常见问题

### Q: "Connection refused" 错误？
**A:** Ollama 没有运行，执行：
```bash
ollama serve
```

### Q: 模型下载太慢？
**A:** 正常现象，qwen2.5:3b 约 2GB，耐心等待（只需一次）

### Q: 端口 3000 被占用？
**A:** 修改 `vite.config.ts` 中的端口：
```typescript
server: {
  port: 3001,  // 改成其他端口
}
```

---

## 下一步

1. 阅读 `README.md` 了解详细功能
2. 阅读 `DEMO_GUIDE.md` 准备演示
3. 查看 `CHECKLIST.md` 进行演示前检查

---

**就这么简单！祝你黑客松顺利！** 🎉
