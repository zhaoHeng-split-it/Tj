import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from '@/store'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import '@/assets/scss/public.css'
import '@/assets/font/font.css'
import cloneDeep from 'lodash/cloneDeep'
import lodash from 'lodash/object'
import dictUtils from '@/utils/dictUtils'
import utils from '@/utils'
import '@/utils/directive'
import validator from '@/utils/validator'
import '@/assets/scss/index.scss'
import httpRequest from '@/utils/httpRequest'
import XEUtils from 'xe-utils'
import '@/assets/img/icons/iconfont/iconfont.css'
import '@/assets/img/icons/iconfont/iconfont.js'
import VXETablePluginExportXLSX from 'vxe-table-plugin-export-xlsx'
// 引入echarts图表
import * as echarts from 'echarts'

// 引入moment.js
import moment from 'moment'
import {
  // 核心
    VXETable,
    // 功能模块
    Icon,
    Filter,
    Menu,
    Edit,
    Export,
    Keyboard,
    Validator,
    Header,
    Footer,
    // 可选组件
    Column,
    Colgroup,
    Grid,
    Toolbar,
    Pager,
    Checkbox,
    CheckboxGroup,
    Radio,
    RadioGroup,
    RadioButton,
    Input,
    Textarea,
    Button,
    Modal,
    Tooltip,
    Form,
    FormItem,
    FormGather,
    Select,
    Optgroup,
    Option,
    Switch,
    List,
    Pulldown,
    // 表格
    Table
  } from 'vxe-table'
import zhCN from 'vxe-table/lib/locale/lang/zh-CN'
import VueCookie from 'vue-cookie'
import './utils/reportHelper.js'
import '@/utils/globalMask'

// 按需加载的方式默认是不带国际化的，自定义国际化需要自行解析占位符 '{0}'，例如：
VXETable.setup({
  i18n: (key, args) => XEUtils.toFormatString(XEUtils.get(zhCN, key), args)
})
VXETable.use(VXETablePluginExportXLSX)

Vue.use(Header)
  .use(Footer)
  .use(Icon)
  .use(Filter)
  .use(Edit)
  .use(Menu)
  .use(Export)
  .use(Keyboard)
  .use(Validator)

  // 可选组件
  .use(Column)
  .use(Colgroup)
  .use(Grid)
  .use(Toolbar)
  .use(Pager)
  .use(Checkbox)
  .use(CheckboxGroup)
  .use(Radio)
  .use(RadioGroup)
  .use(RadioButton)
  .use(Input)
  .use(Textarea)
  .use(Button)
  .use(Modal)
  .use(Tooltip)
  .use(Form)
  .use(FormItem)
  .use(FormGather)
  .use(Select)
  .use(Optgroup)
  .use(Option)
  .use(Switch)
  .use(List)
  .use(Pulldown)

  // 安装表格
  .use(Table)

// 挂载bus原型
Vue.prototype.$bus = new Vue()

// 监听来自其他标签页的消息
window.addEventListener('storage', (event) => {
  if (event.key === '_user_switch_message_' && event.newValue) {
    try {
      const message = JSON.parse(event.newValue)
      // 处理用户切换消息
      if (message.type === 'USER_SWITCHED') {
        ElementUI.MessageBox.alert('检测到用户信息变化，请刷新页面以同步状态', '提示', {
          confirmButtonText: '确定',
          callback: action => {
            // 跳转到首页而不是刷新当前页面
            window.location.hash = '#/'
            window.location.reload()
          }
        })
      }
    } catch (e) {
      console.warn('[Main] 解析消息失败:', e)
    }
  }
})

Vue.use(VueCookie)
Vue.use(ElementUI)
Vue.prototype.$http = httpRequest // ajax请求方法
Vue.prototype.validator = validator
Vue.config.productionTip = false
Vue.prototype.$dictUtils = dictUtils
Vue.prototype.lodash = lodash
Vue.prototype.$utils = utils
Vue.prototype.recover = utils.recover
Vue.prototype.$echarts = echarts
Vue.prototype.moment = moment
Vue.prototype.hasPermission = utils.hasPermission // 菜单权限方法
Vue.prototype.hasMenu = utils.hasMenu // 权限方法
// 保存整站vuex本地储存初始状态
window.SITE_CONFIG = {}
window.SITE_CONFIG['storeState'] = cloneDeep(store.state)

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
