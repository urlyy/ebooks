<template>
  <button
    class="theme-toggle"
    type="button"
    :title="label"
    aria-label="夜间模式"
    :aria-pressed="dark ? 'true' : 'false'"
    @click="toggle"
  >
    <svg
      v-if="dark"
      class="theme-toggle-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
    <svg
      v-else
      class="theme-toggle-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  </button>
</template>

<script>
const STORAGE_KEY = 'bookshelf-color-scheme'
const DARK_QUERY = '(prefers-color-scheme: dark)'
const META_COLOR = { light: '#ffffff', dark: '#16181d' }

// 读取用户手动选择的配色；返回 null 表示跟随系统。
function readStoredScheme () {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'dark' || value === 'light' ? value : null
  } catch (error) {
    return null
  }
}

function storeScheme (dark) {
  try {
    window.localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  } catch (error) {
    // 隐私模式下 localStorage 可能不可写，忽略即可。
  }
}

function prefersDark () {
  return Boolean(window.matchMedia && window.matchMedia(DARK_QUERY).matches)
}

// 同步移动端浏览器地址栏的颜色。
function syncMetaTheme (dark) {
  let meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', 'theme-color')
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', dark ? META_COLOR.dark : META_COLOR.light)
}

export default {
  name: 'ThemeToggle',

  data () {
    return {
      dark: document.documentElement.classList.contains('dark')
    }
  },

  computed: {
    label () {
      return this.dark ? '切换到日间模式' : '切换到夜间模式'
    }
  },

  mounted () {
    this.mediaQuery = window.matchMedia ? window.matchMedia(DARK_QUERY) : null
    if (this.mediaQuery) {
      // Safari < 14 只支持已废弃的 addListener。
      if (this.mediaQuery.addEventListener) {
        this.mediaQuery.addEventListener('change', this.onSystemChange)
      } else if (this.mediaQuery.addListener) {
        this.mediaQuery.addListener(this.onSystemChange)
      }
    }

    window.addEventListener('storage', this.onStorage)
    syncMetaTheme(this.dark)
  },

  beforeDestroy () {
    if (this.mediaQuery) {
      if (this.mediaQuery.removeEventListener) {
        this.mediaQuery.removeEventListener('change', this.onSystemChange)
      } else if (this.mediaQuery.removeListener) {
        this.mediaQuery.removeListener(this.onSystemChange)
      }
    }

    window.removeEventListener('storage', this.onStorage)
  },

  methods: {
    apply (dark, persist) {
      this.dark = dark
      document.documentElement.classList.toggle('dark', dark)
      syncMetaTheme(dark)

      if (persist) {
        storeScheme(dark)
      }
    },

    toggle () {
      this.apply(!this.dark, true)
    },

    // 只有用户没做过选择时，才跟随系统设置的变化。
    onSystemChange (event) {
      if (readStoredScheme() === null) {
        this.apply(event.matches, false)
      }
    },

    // 在其他标签页切换后保持同步。
    onStorage (event) {
      if (event.key !== STORAGE_KEY && event.key !== null) {
        return
      }

      const stored = readStoredScheme()
      this.apply(stored === null ? prefersDark() : stored === 'dark', false)
    }
  }
}
</script>
