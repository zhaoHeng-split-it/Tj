import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/invoice/tjInvoiceBi/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/invoice/tjInvoiceBi/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/invoice/tjInvoiceBi/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/invoice/tjInvoiceBi/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/invoice/tjInvoiceBi/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/invoice/tjInvoiceBi/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/invoice/tjInvoiceBi/import',
      method: 'post',
      data: data
    })
  }
}
