<template>
  <ul class="book-grid">
    <li v-for="book in books" :key="book.path">
      <RouterLink class="book-card" :to="book.path">
        <div class="book-cover">
          <img
            v-if="book.frontmatter.heroImage"
            :src="$withBase(book.frontmatter.heroImage)"
            alt=""
            decoding="async"
          >
          <span v-else aria-hidden="true">{{ book.title }}</span>
        </div>
        <div class="book-info">
          <strong>{{ book.title }}</strong>
          <span v-if="book.frontmatter.tagline">{{ book.frontmatter.tagline }}</span>
        </div>
      </RouterLink>
    </li>
  </ul>
</template>

<script>
export default {
  computed: {
    books() {
      const pagesByPath = new Map(this.$site.pages.map(page => [page.path, page]))
      return this.$site.themeConfig.books.map(path => pagesByPath.get(path)).filter(Boolean)
    }
  }
}
</script>
