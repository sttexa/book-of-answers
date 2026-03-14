# 答案之书

一个基于 Next.js 15、React 19 和 Material UI 构建的单页应用。用户默念问题后点击按钮，页面会通过后端接口随机返回一句“答案之书”式的短句，并配合翻页动效展示结果。

## 特性

- 单页体验，界面简洁，适合直接部署
- 使用 Next.js Route Handler 提供随机答案接口
- 使用 Material UI 构建卡片、按钮和整体主题
- 带有翻页过渡与更深色的答案显示区域
- 轻量本地答案库，便于后续替换成数据库或 CMS

## 技术栈

- Next.js 15
- React 19
- TypeScript
- Material UI

## 项目结构

```text
book-of-answers
├─ app
│  ├─ api/answer/route.ts
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components
│  ├─ answer-card.tsx
│  ├─ app-theme-provider.tsx
│  └─ book-theme.ts
├─ data
│  └─ answers.ts
├─ public
├─ eslint.config.mjs
├─ next.config.ts
├─ package.json
└─ tsconfig.json
```

## 本地运行

1. 安装 Node.js 22 或更高版本
2. 进入项目目录
3. 安装依赖
4. 启动开发服务

```bash
cd /Users/tiantuoshi/Documents/Playground/book-of-answers
npm install
npm run dev
```

默认访问地址：

```text
http://127.0.0.1:3000
```

## 接口

`GET /api/answer`

返回示例：

```json
{
  "answer": "先停一停，再看一次全局。"
}
```

## 后续可扩展方向

- 支持用户输入问题并记录历史
- 接入 SQLite / Supabase 持久化答案
- 增加多主题或更完整的翻书交互动效
