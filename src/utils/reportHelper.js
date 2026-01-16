import Vue from 'vue'
import reportComponent from '@/components/reportComponent/index.vue'
import store from '@/store'

/**
 * 2025/12/16 16:36
 * 作者：赵小赵先生
 * 全局调用报表组件的init方法
 * @param {Object} options - init 方法的入参
 * @returns {Function} 销毁组件的方法（可选）
 **/
export function callReportInit (options) {
  // 动态创建组件实例
  const reportVM = new Vue({
    store,
    render: h => h(reportComponent) // 渲染组件
  }).$mount() // 挂载（不指定DOM节点，仅生成组件实例）

  // 将组件DOM追加到body（如果组件需要渲染DOM，可省略这步：纯逻辑组件无需）
  document.body.appendChild(reportVM.$el)

  // 获取组件实例并调用 init 方法
  const compInstance = reportVM.$children[0] // 拿到 reportComponent 实例
  if (typeof compInstance.init === 'function') {
    compInstance.init(options) // 执行 init 并传参
  } else {
    console.error('reportComponent 组件未定义 init 方法！')
  }

  // 可选：返回销毁方法（如果组件使用后需要清理）
  return () => {
    reportVM.$destroy() // 销毁组件实例
    document.body.removeChild(reportVM.$el) // 移除DOM
    reportVM.$el = null // 清理引用
  }
}

// 挂载到 Vue 原型，全局可通过this.$callReportInit 调用
Vue.prototype.$callReportInit = callReportInit