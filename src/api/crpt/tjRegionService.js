import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/crpt/tjRegion/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/crpt/tjRegion/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/crpt/tjRegion/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/crpt/tjRegion/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/crpt/tjRegion/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/crpt/tjRegion/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/crpt/tjRegion/import',
      method: 'post',
      data: data
    })
  }
}
