import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/company/company/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/company/company/delete',
      method: 'delete',
      params: { ids: ids }
    })
  },

  queryById: function (id) {
    return request({
      url: '/company/company/queryById',
      method: 'get',
      params: { id: id }
    })
  },

  list: function (params) {
    return request({
      url: '/company/company/findList',
      method: 'get',
      params: params
    })
  },

  change: function (inputForm) {
    return request({
      url: '/company/company/change',
      method: 'post',
      data: inputForm
    })
  },

  exportTemplate: function () {
    return request({
      url: '/company/company/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/company/company/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/company/company/import',
      method: 'post',
      data: data
    })
  }
}
