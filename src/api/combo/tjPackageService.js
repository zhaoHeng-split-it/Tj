import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/combo/tjPackage/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/combo/tjPackage/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/combo/tjPackage/queryById',
      method: 'get',
      params: {id: id}
    })
  },
  // 根据危害因素获取项目
  queryHazardId: function (id){
    return request({
      url: '/common/registration/hazardItemGroup',
      method: 'get',
      params: {hazardIds: id}
    })
  },

  list: function (params) {
    return request({
      url: '/combo/tjPackage/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/combo/tjPackage/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/combo/tjPackage/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/combo/tjPackage/import',
      method: 'post',
      data: data
    })
  }
}
