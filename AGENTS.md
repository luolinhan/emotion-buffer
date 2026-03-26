# AI Agent 开发规范

本文档定义项目技术规范，所有 AI Agent 必须遵守。

## 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS v4 + shadcn/ui
- **状态管理**: React Hooks + Server Actions
- **数据库**: PostgreSQL (待定)
- **AI**: 支持 Mock / OpenAI / Anthropic 切换

## 目录规范

```
src/
├── app/                    # 页面 (App Router)
│   ├── (auth)/            # 认证相关页面组
│   │   ├── login/         # 登录页
│   │   └── onboarding/   # 首次引导
│   ├── (main)/            # 主功能页面组
│   │   ├── post/          # 发声页
│   │   ├── reply/         # AI 回复页
│   │   └── records/       # 我的记录
│   ├── (admin)/           # 后台管理
│   └── api/               # API 路由
├── components/
│   ├── ui/                # 基础 UI 组件 (shadcn)
│   ├── forms/             # 表单组件
│   └── features/          # 业务功能组件
├── lib/
│   ├── db.ts              # 数据库客户端
│   ├── auth.ts            # 认证逻辑
│   ├── ai.ts              # AI 服务封装
│   └── utils.ts           # 工具函数
├── types/                  # TypeScript 类型
│   ├── user.ts
│   ├── post.ts
│   └── index.ts
└── constants/
    ├── index.ts           # 枚举常量
    └── config.ts          # 配置
```

## 命名规范

### 文件命名

- **组件**: PascalCase (如 `Button.tsx`, `LoginForm.tsx`)
- **工具函数**: camelCase (如 `formatDate.ts`, `validatePhone.ts`)
- **常量**: SCREAMING_SNAKE_CASE (如 `MAX_CONTENT_LENGTH`)
- **路由目录**: kebab-case (如 `login/`, `post-submit/`)

### 变量命名

- **组件**: PascalCase
- **函数/变量**: camelCase
- **常量**: SCREAMING_SNAKE_CASE
- **布尔值**: `isXxx`, `hasXxx`, `canXxx`

### CSS 类名

- 使用 Tailwind CSS 工具类
- 自定义类名: kebab-case

## UI 规范

### 移动端优先

- 默认设计 375px 宽度
- 使用 `max-w-md mx-auto` 限制最大宽度
- 考虑安全区域: `safe-area-inset-*`

### 组件原则

- 组件必须可复用
- 使用 TypeScript 严格类型
-  Props 必须有类型定义
- 事件处理器使用 `onXxx` 命名

### 响应式断点

```css
sm: 640px   # 手机横屏
md: 768px   # 平板
lg: 1024px  # 桌面
xl: 1280px  # 大屏
```

### 颜色使用

- 主色: `primary` (默认黑色)
- 背景: `background` (默认白色)
- 强调: `accent` (用于次要操作)
- 危险: `destructive` (用于删除等)

## 禁止事项

1. **禁止直接操作 DOM** - 使用 React 声明式写法
2. **禁止内联样式** - 使用 Tailwind 类或 CSS 变量
3. **禁止 `any` 类型** - 必须使用具体类型或 `unknown`
4. **禁止同步阻塞操作** - 使用 async/await
5. **禁止敏感信息明文** - 环境变量必须加密存储
6. **禁止未处理的 Promise** - 必须 await 或 .catch()
7. **禁止魔法数字** - 使用具名常量

## 代码风格

### 函数定义

```typescript
// 推荐
function formatPhone(phone: string): string {
  // ...
}

// 不推荐
function formatPhone(phone) {
  // ...
}
```

### 组件定义

```typescript
// 推荐: 使用函数组件 + TypeScript
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export function Button({ children, onClick, variant = 'primary' }: ButtonProps) {
  return <button onClick={onClick}>{children}</button>;
}
```

### 错误处理

```typescript
// 推荐: 明确错误处理
try {
  const result = await fetchUser(id);
  return result;
} catch (error) {
  console.error('Failed to fetch user:', error);
  return null;
}
```

## Server Actions

- 文件放在对应模块的 `actions.ts`
- 使用 `'use server'`
- 导入时解构 `import { submitPost } from '@/lib/actions'`
- 必须在客户端组件中通过 `useAction` 或表单 action 调用

## 数据库操作

- 使用 Server-only 模式
- 禁止在客户端组件直接访问数据库
- 使用 Prisma/Drizzle 等 ORM (待定)

## 测试要求

- 关键业务逻辑必须有测试
- 使用 Vitest 或 Jest
- E2E 使用 Playwright (待定)

## 常用命令

```bash
npm run dev          # 开发服务器
npm run build        # 构建
npm run lint         # 代码检查
npm run type-check   # 类型检查

# shadcn/ui 组件
npx shadcn@latest add button
npx shadcn@latest add input
```

## 如何写任务卡

请参考任务清单模板，任务必须包含：

1. **任务编号**: TASK-XXX
2. **任务名称**: 简洁描述
3. **背景**: 上下文说明
4. **目标**: 最终交付物
5. **输入输出**: 接口定义
6. **涉及文件**: 影响的文件列表
7. **验收标准**: 可测试的通过条件
8. **禁止修改范围**: 明确不做的内容