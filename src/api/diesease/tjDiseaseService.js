import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/diesease/tjDisease/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/diesease/tjDisease/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/diesease/tjDisease/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/diesease/tjDisease/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/diesease/tjDisease/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/diesease/tjDisease/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/diesease/tjDisease/import',
      method: 'post',
      data: data
    })
  },
  deptList: function (params) {
    return request({
      url: '/departmentmanagement/tjDept/list',
      method: 'get',
      params: params
    })
  },
}
