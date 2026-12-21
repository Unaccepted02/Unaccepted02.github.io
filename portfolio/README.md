# Unaccepted02 · Astro 作品集

需要 Node.js 22.19 或更新的 LTS 版本以及 npm。在本目录运行：

```bash
npm ci
npm run dev
```

开发预览默认地址为 http://localhost:4321。

## 更新作品

```bash
npm run sync
npm run build
npm run preview
```

同步脚本从 Unaccepted02 的 GitHub 公开资料和仓库读取内容，默认按 Stars 排序，同分按最近推送时间排序，取前三个原创且未归档的仓库。详情页展示仓库介绍和 README。同步成功后写入 src/github.json，开发和构建可直接使用该快照。GitHub 限流时，可在当前终端设置 GITHUB_TOKEN 后重试。

## 发布到 GitHub Pages

GitHub Pages 使用 GitHub Actions 发布。工作流每天 17:23 UTC 同步公开仓库，也会在作品集源码或保留的旧站页面变更时触发。也可以在 Actions 手动运行 Sync and deploy portfolio。

工作流把同步后的内容与线上版本比较。有变化时构建 Astro，并把 apps/ 和 legacy.html 一起发布。同步生成的快照随当次构建使用，无需提交回仓库。
