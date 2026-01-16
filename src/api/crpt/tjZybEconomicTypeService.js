import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/crpt/tjZybEconomicType/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/crpt/tjZybEconomicType/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/crpt/tjZybEconomicType/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/crpt/tjZybEconomicType/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/crpt/tjZybEconomicType/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/crpt/tjZybEconomicType/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/crpt/tjZybEconomicType/import',
      method: 'post',
      data: data
    })
  }
}
