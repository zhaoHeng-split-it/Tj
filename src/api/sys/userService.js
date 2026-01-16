import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/sys/user/save',
      method: 'post',
      headers: { arrayFormat: 'repeat' },
      data: inputForm
    })
  },

  saveInfo: function (inputForm) {
    return request({
      url: '/sys/user/saveInfo',
      method: 'post',
      headers: { arrayFormat: 'repeat' },
      data: inputForm
    })
  },

  savePwd: function (inputForm) {
    return request({
      url: '/sys/user/savePwd',
      method: 'put',
      params: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/sys/user/delete',
      method: 'delete',
      params: { ids: ids }
    })
  },

  queryById: function (id) {
    return request({
      url: '/sys/user/queryById',
      method: 'get',
      params: { id: id }
    })
  },

  getMenus: function () {
    return request({
      url: '/sys/user/getMenus',
      method: 'get'
    })
  },

  info: function () {
    return request({
      url: '/sys/user/info',
      method: 'get'
    })
  },

  list: function (params) {
    return request({
      url: '/sys/user/list',
      method: 'get',
      params: params
    })
  },
  exportTemplate: function () {
    return request({
      url: '/sys/user/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/sys/user/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/sys/user/import',
      method: 'post',
      data: data
    })
  },

  // 用户数据权限
  findDataList: function (params) {
    return request({
      url: '/datapermission/tjDataRole/findDataList',
      method: 'get',
      params: params
    })
  },

  // 用户数据权限保存
  saveOrUpdate: function (data) {
    return request({
      url: '/datapermission/tjDataRole/saveOrUpdate',
      method: 'post',
      data: data
    })
  },

  // 更新主题
  updateTheme: function (params) {
    return request({
      url: '/sys/user/updateTheme',
      method: 'get',
      params: params
    })
  },
}
