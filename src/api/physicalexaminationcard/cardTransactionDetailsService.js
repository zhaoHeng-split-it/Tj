import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/physicalexaminationcard/cardTransactionDetails/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/physicalexaminationcard/cardTransactionDetails/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/physicalexaminationcard/cardTransactionDetails/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/physicalexaminationcard/cardTransactionDetails/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/physicalexaminationcard/cardTransactionDetails/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/physicalexaminationcard/cardTransactionDetails/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/physicalexaminationcard/cardTransactionDetails/import',
      method: 'post',
      data: data
    })
  }
}
