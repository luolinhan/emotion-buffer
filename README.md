# 匿名情绪缓冲带

> 一个安全的情绪倾诉平台，让用户可以匿名表达情绪，获得 AI 陪伴式首响。

## 项目状态

- **开发服务器**: http://100.64.93.19:3000
- **技术栈**: Next.js 16 + TypeScript + Tailwind CSS v4 + shadcn/ui
- **开发环境**: Windows 远程服务器 (100.64.93.19)

## 快速开始

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 远程开发

```bash
# SSH 到远程 Windows
ssh -i ~/.ssh/id_ed25519_win Administrator@100.64.93.19

# 启动开发服务器
cd C:\Users\Administrator\emotion-buffer
npm run dev
```

### 构建

```bash
npm run build
npm run start
```

## 项目结构

```
emotion-buffer/
├── src/
│   ├── app/              # Next.js App Router 页面
│   ├── components/       # React 组件
│   │   └── ui/           # shadcn/ui 基础组件
│   ├── lib/              # 工具函数
│   └── types/            # TypeScript 类型定义
├── public/               # 静态资源
├── db/                   # 数据库相关
├── docs/                 # 项目文档
└── tests/                # 测试文件
```

## 核心功能

1. **手机号登录** - 验证码登录
2. **18+ 年龄确认** - 首次进入引导
3. **匿名发声** - 场景标签 + 回应偏好
4. **AI 首响** - 陪伴式情绪回应
5. **我的记录** - 历史倾诉查看
6. **真人认真回复** - 付费人工服务（待实现）
7. **举报/删除/拉黑** - 自我保护

## 环境变量

复制 `.env.example` 为 `.env` 并配置：

```bash
DATABASE_URL=          # 数据库连接
JWT_SECRET=            # JWT 密钥
SMS_PROVIDER=          # 短信服务商
AI_PROVIDER=mock      # AI 服务商 (mock/openai/anthropic)
```

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run lint` | 代码检查 |
| `npm run start` | 启动生产服务器 |

## 文档

- [AGENTS.md](./AGENTS.md) - AI Agent 开发规范
- [PRODUCT.md](./PRODUCT.md) - 产品需求文档
- [PRD.md](./PRD.md) - 需求规格说明