# 远程服务器调试脚本
# 在 Windows 服务器上运行此脚本

Write-Host "=== 情绪缓冲带 - 远程调试 ===" -ForegroundColor Green

# 1. 检查进程
Write-Host "`n[1] 检查 Node.js 进程..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Format-Table Id, ProcessName, StartTime

# 2. 停止旧进程
Write-Host "`n[2] 停止旧的开发服务器..." -ForegroundColor Yellow
taskkill /F /IM node.exe 2>$null
Start-Sleep -Seconds 2

# 3. 进入项目目录
Write-Host "`n[3] 进入项目目录..." -ForegroundColor Yellow
cd C:\Users\Administrator\emotion-buffer

# 4. 检查依赖
Write-Host "`n[4] 检查依赖..." -ForegroundColor Yellow
if (!(Test-Path "node_modules\sql.js")) {
    Write-Host "sql.js 未安装，正在安装..." -ForegroundColor Red
    npm install
}

# 5. 启动开发服务器
Write-Host "`n[5] 启动开发服务器..." -ForegroundColor Yellow
Write-Host "访问地址: http://100.64.93.19:3000/login" -ForegroundColor Cyan
npm run dev
