# 远程服务器更新说明

## 问题诊断

登录按钮无响应的原因：
1. 按钮需要手机号（11位）+ 验证码（6位）才会启用
2. 必须先点击"发送验证码"按钮

## 更新步骤

### 方法1：在远程服务器上手动替换文件

1. 在远程 Windows 服务器上打开文件：
   ```
   C:\Users\Administrator\emotion-buffer\src\app\login\page.tsx
   ```

2. 完整替换为本地的 `src/app/login/page.tsx` 文件内容

3. 重启开发服务器（如果需要）

### 方法2：使用 Git 同步

```bash
cd C:\Users\Administrator\emotion-buffer
git pull origin main
```

## 测试步骤

1. 打开浏览器：http://100.64.93.19:3000/login
2. 按 F12 打开开发者工具 → Console 标签
3. 输入手机号：13800138000（必须11位）
4. 点击"发送验证码"按钮
5. 等待提示"验证码已发送"
6. 输入验证码：123456（必须6位）
7. 此时"登录"按钮应该变为可点击状态
8. 点击"登录"按钮
9. 查看 Console 日志输出

## 调试日志

更新后的代码会在 Console 中输出：
- 发送验证码到: 13800138000
- 验证码发送结果: {...}
- 登录按钮点击 {...}
- 登录结果: {...}

## 快速测试 API

在浏览器 Console 中执行：

```javascript
// 测试发送验证码
fetch('/api/sms/send', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({phone: '13800138000'})
}).then(r => r.json()).then(console.log)

// 预期输出：
// {success: true, message: "验证码已发送（开发环境固定为123456）"}
```
