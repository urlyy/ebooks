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
    ['link', { rel: 'icon', href: '/favicon.png' }]
  ],
  themeConfig: {
    nav: [{ text: '书架', link: '/' }],
    lastUpdated: '上次更新',
    sidebarDepth: 2,
    sidebar,
    books: Object.keys(books).map(book => `/books/${book}/`)
  }
}
