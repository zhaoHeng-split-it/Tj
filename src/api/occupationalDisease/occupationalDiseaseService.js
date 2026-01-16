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
      url: '/record/tjRecord/list',
      method: 'get',
      params: params
    })
  },

  // 获取部门list
  depList: function (params) {
    return request({
      url: '/company/companyDept/list',
      method: 'get',
      params: params
    })
  },

  // 获取批次list
  batchList: function (params) {
    return request({
      url: '/company/companyBatch/list',
      method: 'get',
      params: params
    })
  },

  // 获取分组list
  groupList: function (params) {
    return request({
      url: '/company/companyGroup/list',
      method: 'get',
      params: params
    })
  },

  // 获取科室list
  classList: function (params) {
    return request({
      url: '/departmentmanagement/tjDept/list',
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

  // 获取数据
  queryInfo: function (params) {
    return request({
      url: '/record/tjRecord/queryById',
      method: 'get',
      params: params
    })
  },

  // 保存
  saveRecord: function (data) {
    return request({
      url: '/zyb/tjZybRecord/saveRecord',
      method: 'post',
      data: data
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
