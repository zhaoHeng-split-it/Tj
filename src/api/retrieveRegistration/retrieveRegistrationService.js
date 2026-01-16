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
      url: '/company/companyDept/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },
  // 查询人员信息
  queryById: function (id) {
    return request({
      url: '/record/tjRecord/queryById',
      method: 'get',
      params: {id: id}
    })
  },
  // 获取人员列表
  list: function (params) {
    return request({
      url: '/record/tjRecord/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/company/companyDept/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/company/companyDept/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/company/companyDept/import',
      method: 'post',
      data: data
    })
  }
}
