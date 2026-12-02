const fs = require('fs')
const path = require('path')
const books = require('./books.json')

const basePath = (process.env.SITE_BASE || '').replace(/^\/+|\/+$/g, '')
const base = basePath ? `/${basePath}/` : '/'

const sidebar = {}

for (const [book, editions] of Object.entries(books)) {
  const bookPath = `/books/${book}/`

  // Each edition gets its own chapter sequence and previous/next links.
  for (const [edition, title] of Object.entries(editions)) {
    const editionPath = `${bookPath}${edition}/`
    const chapters = fs.readdirSync(path.join(__dirname, '..', editionPath))
      .filter(file => /^\d+.*\.md$/.test(file))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))

    sidebar[editionPath] = [
      [bookPath, '返回本书'],
      { title, collapsable: false, children: chapters }
    ]
  }
}

// 在首屏渲染前套用已保存的配色，避免先亮后暗的闪白。
// 存储键与 components/ThemeToggle.vue 中的 STORAGE_KEY 保持一致。
const colorSchemeScript = `(function () {
  try {
    var stored = window.localStorage.getItem('bookshelf-color-scheme')
    var prefersDark = Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
    if (stored === 'light' || (stored !== 'dark' && !prefersDark)) {
      return
    }
    document.documentElement.classList.add('dark')
    var meta = document.querySelector('meta[name="theme-color"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'theme-color')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', '#16181d')
  } catch (error) {}
})()`

module.exports = {
  base,
  dest: path.resolve(__dirname, '../../dist'),
  locales: {
    '/': {
      lang: 'zh-CN',
      title: '电子书架',
      description: '在线电子书书架'
    }
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['script', {}, colorSchemeScript]
  ],
  themeConfig: {
    nav: [{ text: '书架', link: '/' }],
    lastUpdated: '上次更新',
    sidebarDepth: 2,
    sidebar,
    books: Object.keys(books).map(book => `/books/${book}/`)
  }
}
