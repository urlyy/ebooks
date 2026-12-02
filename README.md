# 电子书架

基于 VuePress 的静态电子书架。首页展示书籍封面，点击后进入该书的详情页，阅读时可通过侧栏切换章节。

## 本地预览和打包

使用 Node.js 24，并在仓库根目录运行以下命令。

```sh
npm ci
npm run docs:dev
```

本地预览地址为 `http://localhost:8080/`。执行 `npm run docs:build` 后，静态文件输出到根目录的 `dist/`。

如果托管地址带有子路径，构建时设置 `SITE_BASE`。例如 `SITE_BASE=/ebooks/ npm run docs:build`。

## 添加书籍

1. 在 `docs/books/<书籍标识>/` 创建 `README.md`。参考现有书页设置 `title`、`heroText`、`tagline` 和 `actionLink`。有封面时，将文件放进 `docs/.vuepress/public/covers/`，并设置 `heroImage: /covers/<文件名>`。
2. 每个版本使用一个子目录，例如 `edition/`，将 Markdown 章节命名为 `01.md`、`02.md` 等。书页中的 `actionLink` 指向第一章的页面地址，例如 `/books/my-book/edition/01.html`。有多个版本时，可在书页正文加上各版本第一章的链接。
3. 在 `docs/.vuepress/books.json` 添加条目。外层键是书籍目录名，内层键是版本目录名，值是侧栏显示的名称。例如 `"my-book": { "edition": "目录" }`。书架按配置顺序显示书籍，侧栏自动按章节编号排序。修改配置后可重启本地预览。

## GitHub Pages 部署

在仓库的 **Settings → Pages → Build and deployment** 中，将 **Source** 设置为 **GitHub Actions**。推送到 `main` 后，工作流会自动获取站点子路径、构建并发布 `dist/`。也可以在 **Actions** 页手动运行 **Deploy bookshelf to GitHub Pages**。

## 来源

《我们时代的神经症人格》的冯川译本、郭本禹与方红译本、封面和阅读主题来自 [qb-eBook/wmsddsjzrg](https://github.com/qb-eBook/wmsddsjzrg)。
