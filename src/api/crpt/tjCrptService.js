import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/crpt/tjCrpt/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/crpt/tjCrpt/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/crpt/tjCrpt/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/crpt/tjCrpt/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/crpt/tjCrpt/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/crpt/tjCrpt/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/crpt/tjCrpt/import',
      method: 'post',
      data: data
    })
  }
}
