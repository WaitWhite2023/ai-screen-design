# ai-screen-design

## 项目概述

可视化大屏编辑器前端，基于 Vue 3 + TypeScript + Vite+。

编辑器界面由 `src/editor/index.vue` 组合：顶部工具栏、左侧物料面板与图层面板、中间画布、右侧属性面板；面板显隐由 Pinia store 控制。`src/App.vue` 直接渲染 `src/editor/index.vue`，`src/pages/Home.vue` 是路由预留页面。

## 技术栈与关键约定

| 领域 | 方案 | 约定 |
| --- | --- | --- |
| 框架 | Vue 3 | `<script setup lang="ts">` + Composition API，组件用 `defineOptions({ name })` 声明名称 |
| 状态 | Pinia | setup store 写法，统一放 `src/stores/`，如 `useEditorStore`；编辑器级状态（面板显隐等）放 store，不在组件间透传 |
| 路由 | Vue Router | 配置在 `src/router/index.ts`，页面组件放 `src/pages/` |
| UI 组件 | Element Plus | 通过 `unplugin-vue-components` 的 `ElementPlusResolver` 自动按需引入，模板里直接用 `<el-xxx>`，无需手写 import；Vue API（`ref`、`computed`、`watch` 等）由 `unplugin-auto-import` 自动引入，脚本中直接使用 |
| 样式 | Tailwind CSS v4 | `@tailwindcss/vite` 接入，`@theme { --spacing: 1px }` 让间距数值类直接对应像素（`h-56` 即 56px、`w-300` 即 300px）；组件局部样式用 `<style scoped lang="scss">` |
| 主题变量 | CSS 变量 | 定义在 `src/styles/variable.scss`（`--bg-color`、`--border-color`），样式里用 `var(--xxx)`；新增全局主题变量统一放该文件 |
| 图标 | `@iconify/vue` | 用 `<Icon icon="集合:图标名" />`，需在组件内手动 `import { Icon } from '@iconify/vue'`，不在自动导入范围内 |
| 生成文件 | 自动导入声明 | `auto-imports.d.ts`、`components.d.ts` 由插件生成，不要手动修改 |

## 目录结构

```
src/
├── editor/              编辑器主体
│   ├── index.vue        编辑器整体布局（工具栏 + 物料/图层/画布/属性）
│   └── toolbar/         顶部工具栏（ToolbarLeft / ToolbarRight）
├── panels/              编辑器面板
│   └── material/        物料面板
├── stores/              Pinia 状态
├── pages/               路由页面
├── router/              路由配置
└── styles/              全局样式与主题变量
```

## 编码约定

- **路径别名**：统一使用 `@/`（指向 `src/`），只在 `tsconfig.json` 的 `paths` 维护一份；`vite.config.ts` 通过 `resolve.tsconfigPaths: true` 复用，不要再配 `resolve.alias`。
- **TypeScript**：`verbatimModuleSyntax` 要求仅类型导入写成 `import type`；`erasableSyntaxOnly` 禁止 `enum`、`namespace`、构造函数参数属性等不可擦除语法；`noUnusedLocals` / `noUnusedParameters` 会拦截未使用的变量和参数。
- **格式化**：由 `vite.config.ts` 的 `fmt` 配置决定（无分号、单引号、尾逗号、`printWidth: 100`、LF 换行），Tailwind 类名由 `prettier-plugin-tailwindcss` 自动排序。改代码后跑 `vp check --fix` 即可。
- **提交前检查**：`vite.config.ts` 的 `staged` 会在暂存时自动执行 `vp check --fix`。
- **文件头注释**：Vue 组件顶部可保留 `@author` / `@since` 注释头，与现有文件保持一致。

## 常用命令

| 命令                      | 作用                                              |
| ------------------------- | ------------------------------------------------- |
| `vp install`              | 安装依赖（拉取代码后先执行）                      |
| `vp dev`（`npm run dev`） | 启动开发服务器                                    |
| `npm run build`           | `tsc` 类型检查 + `vp build` 生产构建              |
| `vp check`                | 格式化、lint、类型检查；`vp check --fix` 自动修复 |
| `vp preview`              | 预览构建产物                                      |
| `vp env doctor`           | 环境或包管理异常时排查                            |

项目尚未配置测试用例，验证改动以 `vp check` 和 `npm run build` 为准。

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+ release. Add a tool name to select part of the graph. For example, run `vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use `vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
