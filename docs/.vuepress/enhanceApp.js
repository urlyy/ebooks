import ThemeToggle from './components/ThemeToggle.vue'

// 把夜间模式开关挂到应用之外：主题的导航栏由 Vue 管理，
// 独立挂载可以避免路由切换或导航栏重渲染时把按钮清掉。
export default ({ Vue, isServer }) => {
  if (isServer || document.querySelector('.theme-toggle')) {
    return
  }

  const instance = new (Vue.extend(ThemeToggle))().$mount(document.createElement('div'))
  document.body.appendChild(instance.$el)
}
