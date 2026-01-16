import Vue from 'vue'

// 定义全局遮罩层实例变量（单例）
let maskInstance = null

/**
 * 显示全局遮罩层
 * @param {Object} options 配置项（同ElementUI loading配置）
 * @property {String} text 加载文本
 * @property {String} spinner 加载图标类名
 * @property {String} background 遮罩背景色
 * @property {Boolean} lock 是否锁定滚动条
 */
function showMask (options = {}) {
  // 如果已有遮罩层实例，先关闭（避免重复创建）
  if (maskInstance) {
    maskInstance.close()
  }

  // 默认配置
  const defaultOptions = {
    text: '加载中...',
    spinner: 'el-icon-loading',
    background: 'rgba(0, 0, 0, 0.7)',
    lock: true, // 锁定body滚动
    fullscreen: true // 全屏遮罩（全局必备）
  }

  // 合并配置并创建全局遮罩层
  maskInstance = Vue.prototype.$loading({
    ...defaultOptions,
    ...options
  })
}

/**
 * 隐藏全局遮罩层
 */
function hideMask () {
  if (maskInstance) {
    maskInstance.close()
    maskInstance = null // 清空实例
  }
}

// 挂载到Vue原型，实现全局调用
Vue.prototype.$showMask = showMask
Vue.prototype.$hideMask = hideMask

// 导出方法，方便非组件环境使用
export { showMask, hideMask}