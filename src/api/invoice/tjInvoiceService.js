import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/invoice/tjInvoice/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/invoice/tjInvoice/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/invoice/tjInvoice/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/invoice/tjInvoice/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/invoice/tjInvoice/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/invoice/tjInvoice/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/invoice/tjInvoice/import',
      method: 'post',
      data: data
    })
  }
}
