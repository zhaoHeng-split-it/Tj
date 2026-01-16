import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/common/registration/teamRegistration',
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
      url: '/common/registration/getArchive',
      method: 'get',
      params: {id: id}
    })
  },

  savePerson: function (inputForm) {
    return request({
      url: '/common/registration/updateArchive',
      method: 'post',
      data: inputForm
    })
  },

  list: function (params) {
    return request({
      url: '/common/registration/companyRecordList',
      method: 'get',
      params: params
    })
  },
  // 正式登记
  register: function (inputForm) {
    return request({
      url: '/common/registration/updateState',
      method: 'post',
      data: inputForm
    })
  },

  // 更新项目
  update: function (ids) {
    return request({
      url: '/common/registration/updateItems',
      method: 'post',
      params: {ids: ids}
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/company/companyBatch/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  exportTemplate: function () {
    return request({
      url: '/combo/tjPackage/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/company/companyBatch/import',
      method: 'post',
      data: data
    })
  }
}
