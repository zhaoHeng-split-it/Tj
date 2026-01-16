import request from '@/utils/httpRequest.js'
export default {
  login: function (data) {
    return request({
      url: '/sys/login',
      method: 'post',
      data: data
    })
  },
  logout: function () {
    return request({
      url: '/sys/logout',
      method: 'get'
    })
  },
  getMenus: function () {
    return request({
      url: '/sys/user/getFrontMenus',
      method: 'get'
    })
  },
  getWebEndMenus: function () {
    return request({
      url: '/sys/user/getMenus',
      method: 'get'
    })
  }
}
