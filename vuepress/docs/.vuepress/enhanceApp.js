// import vue from 'vue/dist/vue.esm.browser'
const BAIDU_HM_ID = '31b818a73b8dd8d2f51d66b25da84ead'

function loadBaiduTongji() {
  if (typeof window === 'undefined' || window.__baiduTongjiLoaded) {
    return
  }
  window.__baiduTongjiLoaded = true
  window._hmt = window._hmt || []
  const hm = document.createElement('script')
  hm.src = `https://hm.baidu.com/hm.js?${BAIDU_HM_ID}`
  hm.async = true
  document.head.appendChild(hm)
}

function scheduleBaiduTongji() {
  const schedule = () => {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(loadBaiduTongji, { timeout: 3000 })
    } else {
      window.setTimeout(loadBaiduTongji, 0)
    }
  }
  if (document.readyState === 'complete') {
    schedule()
  } else {
    window.addEventListener('load', schedule, { once: true })
  }
}

export default ({
  Vue, // VuePress 正在使用的 Vue 构造函数
  options, // 附加到根实例的一些选项
  router, // 当前应用的路由实例
  siteData // 站点元数据
}) => {
  if (process.env.NODE_ENV === 'production' && typeof window !== 'undefined') {
    window._hmt = window._hmt || []
    scheduleBaiduTongji()

    const base = (siteData.base || '/').replace(/\/$/, '')
    let isInitialNav = true
    router.afterEach((to) => {
      if (isInitialNav) {
        isInitialNav = false
        return
      }
      window._hmt.push(['_trackPageview', base + to.fullPath])
    })
  }

  /**
   * 路由切换事件处理
   */
  router.beforeEach((to, from, next) => {
    // continue
    next();
  });
}
