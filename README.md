# [Junnuo's Blog](https://jnlin-re.github.io/)

林君诺的学术主页与技术博客，记录具身智能、VLA 与世界动作模型（WAM）的研究。

Junnuo Lin’s academic homepage and research notes on embodied AI, VLA and World Action Models.

## 架构 · Architecture

Astro 5 + Tailwind CSS + [Axi-Theme](https://github.com/Axi404/Axi-Theme) (Apache-2.0)

- `src/site.config.ts` — 个人资料、导航与集成设置 · Profile, navigation and integrations
- `src/pages/` — 中文页面，英文版位于 `en/` · Chinese pages with English counterparts under `en/`
- `src/content/` — 博客内容 · Blog posts
- `public/` — 静态资源与友链 · Static assets and links

## 本地开发 · Local development

使用 Node.js 22 和 pnpm 10。Use Node.js 22 and pnpm 10.

```sh
pnpm install && pnpm dev
```

运行 `pnpm build` 检查并生成静态站点，再用 `pnpm preview` 预览。
Run `pnpm build` to check the site and generate `dist/`, then `pnpm preview` to serve it locally.

## 部署 · GitHub Pages

1. 在 `jnlin-re/jnlin-re.github.io` 的 **Settings → Pages → Source** 选择 **GitHub Actions**。Select **GitHub Actions** as the Pages source in the repository settings.
2. 推送到 `main`，在 **Actions** 查看部署结果。Push to `main` and check **Actions** for the build and deployment status.
