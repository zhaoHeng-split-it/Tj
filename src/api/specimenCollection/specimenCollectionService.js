import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/record/tjRecord/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/record/tjRecord/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/record/tjRecord/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/record/tjRecord/getList',
      method: 'get',
      params: params
    })
  },

  // 采集展示数据
  findList: function (params) {
    return request({
      url: '/sample/tjRecordSample/findSampleList',
      method: 'get',
      params: params
    })
  },

  // 采集状态修改
  updateCaijiStatus: function (params) {
    return request({
      url: '/record/tjRecord/updateCaijiStatus',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/record/tjRecord/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/record/tjRecord/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/record/tjRecord/import',
      method: 'post',
      data: data
    })
  }
}
