import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/company/tjCompanyDepositReceived/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/company/tjCompanyDepositReceived/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/company/tjCompanyDepositReceived/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/company/tjCompanyDepositReceived/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/company/tjCompanyDepositReceived/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/company/tjCompanyDepositReceived/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/company/tjCompanyDepositReceived/import',
      method: 'post',
      data: data
    })
  }
}
