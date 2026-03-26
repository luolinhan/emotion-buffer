# 远程 Windows 服务器调试指南

## 快速启动（复制粘贴到 PowerShell）

```powershell
cd C:\Users\Administrator\emotion-buffer
taskkill /F /IM node.exe
npm run dev
```

## 访问地址

http://100.64.93.19:3000/login

## 测试步骤

1. 输入手机号：13800138000
2. 点击"发送验证码"
3. 输入验证码：123456
4. 点击"登录"
5. 按 F12 查看 Console 日志

## 如果遇到问题

### 问题1：端口被占用
```powershell
netstat -ano | findstr :3000
taskkill /F /PID <进程ID>
```

### 问题2：依赖缺失
```powershell
npm install
```

### 问题3：代码未更新
检查文件修改时间：
```powershell
Get-Item src\app\login\page.tsx | Select-Object LastWriteTime
```
