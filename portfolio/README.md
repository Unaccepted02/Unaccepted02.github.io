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

Unaccepted02.github.io 从 main 分支的根目录发布。Astro 源码位于仓库的 portfolio/。重新构建后，将 dist/ 中的文件复制到仓库根目录，并提交源码和构建产物。apps/ 和 legacy.html 分别保留旧站应用与旧首页。
