import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/physical/tjPhysical/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/physical/tjPhysical/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/physical/tjPhysical/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/physical/tjPhysical/list',
      method: 'get',
      params: params
    })
  },

  // 获取所有题目
  getTagList: function (params) {
    return request({
      url: '/tag/tjZybTag/getTagList',
      method: 'get',
      params: params
    })
  },

  // 回显
  getRecord: function (params) {
    return request({
      url: '/tag/tjZybTag/getRecord',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/company/company/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/company/company/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/company/company/import',
      method: 'post',
      data: data
    })
  }
}
