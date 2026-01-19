@echo off
echo ================================
echo Web3 风险问答助手 - 启动脚本
echo ================================
echo.

echo [1/3] 检查 Ollama 是否运行...
curl -s http://localhost:11434/api/version >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] Ollama 未运行！
    echo.
    echo 请在另一个终端窗口运行: ollama serve
    echo 然后重新执行本脚本
    pause
    exit /b 1
)
echo [成功] Ollama 正在运行
echo.

echo [2/3] 检查模型是否已下载...
ollama list | findstr "qwen2.5:3b" >nul 2>&1
if %errorlevel% neq 0 (
    echo [警告] 未检测到 qwen2.5:3b 模型
    echo 正在下载模型，这可能需要几分钟...
    ollama pull qwen2.5:3b
    if %errorlevel% neq 0 (
        echo [错误] 模型下载失败
        pause
        exit /b 1
    )
)
echo [成功] 模型已就绪
echo.

echo [3/3] 启动开发服务器...
echo.
echo 浏览器将自动打开 http://localhost:3000
echo 按 Ctrl+C 停止服务器
echo.
npm run dev

pause
