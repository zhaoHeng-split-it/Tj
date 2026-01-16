import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCardType/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCardType/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCardType/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCardType/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCardType/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCardType/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCardType/import',
      method: 'post',
      data: data
    })
  }
}
