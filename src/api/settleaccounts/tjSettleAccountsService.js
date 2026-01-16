import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/settleaccounts/tjSettleAccounts/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/settleaccounts/tjSettleAccounts/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/settleaccounts/tjSettleAccounts/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/settleaccounts/tjSettleAccounts/list',
      method: 'get',
      params: params
    })
  },

  list1: function (params) {
    return request({
      url: '/settleaccounts/tjSettleAccounts/list1',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/settleaccounts/tjSettleAccounts/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/settleaccounts/tjSettleAccounts/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/settleaccounts/tjSettleAccounts/import',
      method: 'post',
      data: data
    })
  }
}
