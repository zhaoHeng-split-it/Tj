import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/phealth/tjPhealthInfo/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/phealth/tjPhealthInfo/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/phealth/tjPhealthInfo/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/zybrecord/tjRecord/pList',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/phealth/tjPhealthInfo/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/phealth/tjPhealthInfo/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/phealth/tjPhealthInfo/import',
      method: 'post',
      data: data
    })
  }
}
