# Monorepo 项目

## 项目概述

这是一个使用 pnpm 管理的 monorepo 项目，包含以下主要部分：

- **apps/vue-project**：一个基于 Vue 3 + TypeScript 的前端应用
- **packages/utils**：一个共享的工具函数库

## 技术栈

### 根项目
- **包管理器**：pnpm 10.22.0
- **构建工具**：Turbo 2.8.13
- **代码质量**：oxlint 1.51.0、oxfmt 0.36.0
- **提交规范**：commitlint、cz-git
- **类型系统**：TypeScript 5.9.3

### Vue 项目
- **框架**：Vue 3.5.29
- **状态管理**：Pinia 3.0.4
- **路由**：Vue Router 5.0.3
- **构建工具**：Vite 7.3.1
- **类型检查**：vue-tsc 3.2.5

### 工具库
- **构建工具**：tsdown 0.20.3

## 项目结构

```
monorepo/
├── apps/
│   └── vue-project/       # Vue 3 前端应用
│       ├── public/         # 静态资源
│       ├── src/            # 源代码
│       │   ├── assets/     # 资源文件
│       │   ├── components/ # 组件
│       │   ├── router/     # 路由配置
│       │   ├── stores/     # Pinia 状态管理
│       │   ├── views/      # 页面视图
│       │   ├── App.vue     # 根组件
│       │   └── main.ts     # 入口文件
│       └── package.json    # 项目配置
├── packages/
│   └── utils/              # 工具函数库
│       ├── index.ts        # 工具函数
│       └── package.json    # 包配置
├── package.json            # 根项目配置
├── pnpm-workspace.yaml     # pnpm 工作区配置
├── turbo.json              # Turbo 配置
└── tsconfig.json           # TypeScript 配置
```

## 快速开始

### 前提条件

- Node.js >= 20.19.0 或 >= 22.12.0
- pnpm 10.22.0+

### 安装依赖

```bash
pnpm install
```

### 开发命令

#### 启动 Vue 项目开发服务器

```bash
cd apps/vue-project
pnpm dev
```

#### 构建项目

```bash
# 构建所有项目
pnpm build

# 仅构建 Vue 项目
pnpm build:vue

# 仅构建 utils 包
pnpm build:utils

# 以 watch 模式构建 utils 包
pnpm build:utils:watch
```

#### 代码质量检查

```bash
# 运行 lint 检查
pnpm lint

# 自动修复 lint 问题
pnpm lint:fix

# 格式化代码
pnpm fmt

# 检查代码格式
pnpm fmt:check
```

#### 提交代码

```bash
pnpm commit
```

## 工具库使用

### 安装

```bash
# 在项目中安装
pnpm add @monorepo/utils
```

### 使用示例

```typescript
import { add } from '@monorepo/utils';

const result = add(1, 2);
console.log(result); // 输出: 3
```

## 提交规范

项目使用 commitlint 和 cz-git 来规范提交信息。提交时请使用：

```bash
pnpm commit
```

这将启动交互式提交界面，引导你按照规范填写提交信息。

## 构建流程

项目使用 Turbo 来优化构建流程，确保只构建发生变化的部分，提高构建速度。

## 许可证

ISC
