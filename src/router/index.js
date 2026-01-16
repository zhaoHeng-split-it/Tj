import Vue from 'vue'
import Router from 'vue-router'
import { clearLoginInfo } from '@/utils'
import { isURL } from '@/utils/validate'
Vue.use(Router)
const routerPush = Router.prototype.push
Router.prototype.push = function push (location) {
  return routerPush.call(this, location).catch(error => error)
}
// 开发环境不使用懒加载
const _import = require('./import-' + process.env.NODE_ENV)
// 全局路由
const globalRoutes = [
  { path: '/login', component: _import('modules/sys/login/login'), name: 'login', meta: { title: '登录' } },
  {path: '/authorize', component: _import('modules/sys/authorize/authorize'), name: 'authorize', meta: {title: '授权'}}
]
const mainRoutes = {
  path: '/',
  component: _import('main'),
  name: 'main',
  meta: { title: '整体布局' },
  redirect: { name: 'home' },
  children: [
    {
      path: '/home',
      component: _import('modules/sys/home/index'),
      name: 'home'
    }
    // {
    //   path: '/individualIndex',
    //   component: _import('modules/IndividualRegistration/individualIndex'),
    //   name: 'individualIndex'
    // },
    // {
    //   path: '/departmentList',
    //   component: _import('modules/groupInspection/DepartmentList'),
    //   name: 'departmentList'
    // },
    // {
    //   path: '/personnelRecordList',
    //   component: _import('modules/personnelRecord/personnelRecordList'),
    //   name: 'personnelRecordList'
    // }
  ]
}
const router = new Router({
  mode: 'hash',
  scrollBehavior: () => ({ y: 0 }),
  isAddDynamicMenuRoutes: false, // 是否已经添加动态(菜单)路由
  routes: globalRoutes.concat(mainRoutes)
})
// 添加动态(菜单)路由
router.beforeEach((to, from, next) => {
  let token = Vue.cookie.get('token')
  if (!token || !/\S/.test(token)) { // token为空，跳转到login登录
    clearLoginInfo()
    if (fnCurrentRouteType(to, globalRoutes) === 'global') {
      next()
    } else {
      next({ name: 'login' })
    }
  } else if (router.options.isAddDynamicMenuRoutes) { // 如果已经包含权限
    next()
  } else { // 请求权限
    let routerList = localStorage.getItem('routerFrontList')
    if (routerList) {
      router.options.isAddDynamicMenuRoutes = true
      fnAddDynamicMenuRoutes(JSON.parse(routerList), [])
      next({ ...to, replace: true })
    } else {
      clearLoginInfo()
      next()
      console.log(`请求菜单列表和权限失败，跳转至登录页！！`, 'color:blue')
    }
  }
})
/**
 * 判断当前路由类型, global: 全局路由, main: 主入口路由
 * @param {*} route 当前路由
 */
function fnCurrentRouteType (route, globalRoutes = []) {
  let temp = []
  for (let i = 0; i < globalRoutes.length; i++) {
    if (route.path === globalRoutes[i].path) {
      return 'global'
    } else if (globalRoutes[i].children && globalRoutes[i].children.length >= 1) {
      temp = temp.concat(globalRoutes[i].children)
    }
  }
  return temp.length >= 1 ? fnCurrentRouteType(route, temp) : 'main'
}

/**
 * 添加动态(菜单)路由
 * @param {*} menuList 菜单列表
 * @param {*} routes 递归创建的动态(菜单)路由
 */
// eslint-disable-next-line no-unused-vars
function fnAddDynamicMenuRoutes (menuList = [], routes = []) {
  let temp = []
  for (let i = 0; i < menuList.length; i++) {
    if (menuList[i].children && menuList[i].children.length >= 1) {
      temp = temp.concat(menuList[i].children)
    }

    if (menuList[i].href && /\S/.test(menuList[i].href)) {
      menuList[i].href = menuList[i].href.replace(/[/]$/, '')
      // console.log(menuList[i].href, menuList[i].name, menuList[i].href.replace(/^\//g, '').replace(/[/]/g, '-').replace(/[?]/g, '-').replace(/&/g, '-').replace(/=/g, '-'))
      const route = {
        path: menuList[i].href.split('?')[0],
        component: null,
        name: menuList[i].href.replace(/^\//g, '').replace(/[/]/g, '-').replace(/[?]/g, '-').replace(/&/g, '-').replace(/=/g, '-'),
        meta: {
          parentIds: menuList[i].parentIds,
          menuId: menuList[i].id,
          title: menuList[i].name,
          isDynamic: true,
          type: menuList[i].target,
          affix: menuList[i].affix === '1',
          iframeUrl: ''
        }
      }
      // url以http[s]://开头, 通过iframe展示
      if (menuList[i].target === 'iframe') {
        route.path = '/' + route.meta.menuId
        if (isURL(menuList[i].href)) {
          route['meta']['iframeUrl'] = menuList[i].href
        } else {
          route['meta']['iframeUrl'] = `${process.env.VUE_APP_SERVER_URL}${menuList[i].href}`
        }
      } else {
        try {
          if (menuList[i].href) {
            route['component'] = _import(`modules${menuList[i].href.split('?')[0]}`) || null
          }
        } catch (e) {
          // 未找到页面
          // console.log(e)
        }
      }
      let exist = routes.filter(r =>
          r.path === route.path && r.name === route.name
      ).length === 0 && mainRoutes.children.filter(c =>
          c.path === route.path && c.name === route.name
      ).length === 0
      if (exist) { // 如果路由不存在则添加
        routes.push(route)
      }
    }
  }
  if (temp.length >= 1) {
    fnAddDynamicMenuRoutes(temp, routes)
  } else {
    mainRoutes.name = 'main-dynamic'
    mainRoutes.children = routes
    router.addRoute(mainRoutes)
    router.addRoute({ path: '*', redirect: { name: '404' } })
    localStorage.setItem('dynamicMenuRoutes', JSON.stringify(mainRoutes.children || []))
  }
}
export default router
