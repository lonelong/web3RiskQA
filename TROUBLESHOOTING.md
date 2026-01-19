# 🔧 故障排查指南

## 常见问题与解决方案

---

## 1️⃣ Ollama 相关问题

### ❌ 错误：`Connection refused` 或 `ECONNREFUSED`

**原因**：Ollama 服务未运行

**解决方案**：
```bash
# 启动 Ollama 服务
ollama serve
```

**验证**：
```bash
# 应该返回版本信息
curl http://localhost:11434/api/version
```

---

### ❌ 错误：`Model not found`

**原因**：模型未下载

**解决方案**：
```bash
# 下载模型
ollama pull qwen2.5:3b

# 验证模型是否存在
ollama list
```

**输出示例**：
```
NAME              ID              SIZE      MODIFIED
qwen2.5:3b        abc123def456    2.0 GB    2 days ago
```

---

### ❌ 错误：端口 11434 被占用

**检查占用**（Windows）：
```bash
netstat -ano | findstr :11434
```

**检查占用**（macOS/Linux）：
```bash
lsof -i :11434
```

**解决方案**：
1. 杀掉占用进程
2. 或修改 Ollama 端口（高级）

---

## 2️⃣ 项目启动问题

### ❌ 错误：`npm install` 失败

**可能原因**：网络问题或 npm 源问题

**解决方案**：
```bash
# 使用淘宝镜像
npm config set registry https://registry.npmmirror.com

# 重新安装
npm install
```

---

### ❌ 错误：端口 3000 被占用

**错误信息**：
```
Port 3000 is already in use
```

**解决方案 1**：关闭占用端口的程序

**解决方案 2**：修改端口
编辑 `vite.config.ts`：
```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,  // 改成其他端口
    open: true
  }
})
```

---

### ❌ 错误：TypeScript 编译错误

**可能原因**：依赖版本不匹配

**解决方案**：
```bash
# 删除 node_modules 和 package-lock.json
rm -rf node_modules package-lock.json

# 重新安装
npm install
```

---

## 3️⃣ 运行时问题

### ❌ 点击发送后无响应

**检查步骤**：

1. **打开浏览器控制台**（F12）
   - 查看 Console 面板是否有错误
   - 查看 Network 面板是否有失败的请求

2. **验证 Ollama 是否运行**：
   ```bash
   curl http://localhost:11434/api/version
   ```

3. **检查模型名称**：
   编辑 `src/utils/ollama.ts`，确保：
   ```typescript
   const MODEL_NAME = 'qwen2.5:3b';  // 必须与已下载的模型一致
   ```

---

### ❌ JSON 解析失败

**错误信息**：
```
JSON 解析失败，原始内容: ...
```

**原因**：模型输出了非 JSON 格式

**临时解决方案**：代码已有兜底机制，会显示错误提示

**永久解决方案**：
1. 检查 `SYSTEM_PROMPT` 是否清晰
2. 尝试更换模型（如 `qwen2.5:7b`）
3. 调整温度参数（降低 `temperature`）

---

### ❌ 风险面板不显示

**检查**：
- 左侧是否收到 AI 回复？
- 浏览器控制台是否有错误？

**可能原因**：
- `structured` 字段解析失败
- 组件渲染异常

**调试**：
```javascript
// 在 src/App.tsx 的 handleSendMessage 中添加
console.log('Structured Answer:', structuredAnswer);
```

---

## 4️⃣ 性能问题

### 🐢 回复速度太慢

**原因**：模型太大或机器性能不足

**解决方案**：
1. 使用更小的模型：
   ```bash
   ollama pull qwen2.5:3b  # 而不是 7b
   ```

2. 关闭其他占用资源的程序

3. 检查 CPU/内存占用（任务管理器）

---

### 🐢 页面卡顿

**可能原因**：消息列表过长

**未来优化**（当前未实现）：
- 限制消息历史数量
- 实现虚拟滚动

**临时方案**：刷新页面清空历史

---

## 5️⃣ 跨平台问题

### Windows 特定

**问题**：PowerShell 执行策略限制

**解决方案**：
```powershell
# 以管理员身份运行 PowerShell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

### macOS/Linux 特定

**问题**：`start.sh` 无执行权限

**解决方案**：
```bash
chmod +x start.sh
```

---

## 6️⃣ 浏览器兼容性

### 推荐浏览器
- ✅ Chrome 90+
- ✅ Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+

### 不支持
- ❌ IE 11 及以下
- ❌ 旧版本移动浏览器

---

## 7️⃣ 调试技巧

### 查看完整错误信息

**浏览器控制台**（F12）：
- Console：JavaScript 错误
- Network：网络请求详情
- Application：本地存储（未来功能）

**终端输出**：
- Vite 编译错误
- Ollama 日志

---

### 测试 Ollama 连接

**手动测试**：
```bash
curl -X POST http://localhost:11434/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen2.5:3b",
    "messages": [{"role": "user", "content": "Hello"}],
    "stream": false
  }'
```

**预期输出**：
```json
{
  "message": {
    "role": "assistant",
    "content": "你好！有什么我可以帮助你的吗？"
  }
}
```

---

## 8️⃣ 重置项目

### 完全重置

```bash
# 删除依赖
rm -rf node_modules package-lock.json

# 重新安装
npm install

# 启动项目
npm run dev
```

---

## 9️⃣ 获取帮助

### 自助排查顺序
1. 检查 Ollama 是否运行 ✓
2. 检查模型是否下载 ✓
3. 检查浏览器控制台 ✓
4. 检查终端错误信息 ✓
5. 查看本文档 ✓

### 联系支持
- GitHub Issues
- 队友协助
- 技术社区（Stack Overflow）

---

## 🎯 演示现场快速修复

### 30 秒内解决

1. **Ollama 未运行**：
   ```bash
   ollama serve
   ```

2. **端口冲突**：
   - 刷新浏览器
   - 或重启项目

3. **完全无法工作**：
   - 播放备用录屏视频
   - 继续讲解技术架构

---

## ✅ 验证系统正常

运行以下检查：

```bash
# 1. Ollama 版本
ollama -v

# 2. Ollama 服务
curl http://localhost:11434/api/version

# 3. 模型列表
ollama list

# 4. Node.js 版本
node -v

# 5. 项目依赖
npm list --depth=0
```

**全部通过 → 系统正常** ✅

---

**遇到问题不要慌，按照这个指南一步步排查！** 💪
