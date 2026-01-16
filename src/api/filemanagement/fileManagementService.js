import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/filemanagement/fileManagement/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/filemanagement/fileManagement/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/filemanagement/fileManagement/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/filemanagement/fileManagement/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/filemanagement/fileManagement/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/filemanagement/fileManagement/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/filemanagement/fileManagement/import',
      method: 'post',
      data: data
    })
  }
}
