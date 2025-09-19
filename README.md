# Next.js SSR Monorepo

## 简介

本项目采用 **monorepo 架构**，基于 **Next.js SSR 模式** 构建 Web 应用。  
项目特点：

- `server` 作为主应用运行 SSR（服务端渲染），提高首屏加载速度和 SEO。
- `packages/ui` 提供可复用 UI 组件库，通过 Client 组件形式在 server 页面中使用。
- 使用 pnpm 管理依赖，实现多包协同开发、统一版本管理和快速构建。

## 目录结构

```
/monorepo
  /apps
    /server      # 主应用（Next.js 服务端）
  /packages
    /ui          # 可复用的 UI 组件库
```

## 快速开始

1. 安装依赖

   ```bash
   pnpm install
   ```

2. 构建所有包

   ```bash
   pnpm run build
   ```

3. 启动开发服务器

   ```bash
   pnpm dev
   ```

## 常用命令

- 安装新依赖到指定包：

  ```bash
  pnpm add <package> -F <workspace>
  ```

- 运行某个包的脚本：

  ```bash
  pnpm -F <workspace> <script>
  ```

- 清理依赖和构建产物：

  ```bash
  pnpm clean
  ```

## 说明

- 推荐使用 [pnpm](https://pnpm.io/) 进行依赖管理，确保依赖一致性和高效性。
- 所有包和应用均位于 `apps` 和 `packages` 目录下，便于统一管理和复用。
- 如需新增包或应用，请参考 pnpm workspace 相关文档。

## 参考

- [Next.js 官方文档](https://nextjs.org/docs)
- [pnpm workspace 文档](https://pnpm.io/workspaces)
