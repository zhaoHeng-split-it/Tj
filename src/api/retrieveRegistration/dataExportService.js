import request from '@/utils/httpRequest'

export default {
  // 人员信息导出
  exportPersonalInfo: function (inputForm) {
    return request({
      url: '/item/itemResult/exportPersonalInfo',
      method: 'post',
      data: inputForm,
      responseType: 'blob'
    })
  },
  // 体检结果导出
  exportItemResult: function (inputForm) {
    return request({
      url: '/item/itemResult/exportItemResult',
      method: 'post',
      data: inputForm,
      responseType: 'blob'
    })
  },
  // 项目明细导出
  exportProjectDetails: function (inputForm) {
    return request({
      url: '/item/itemResult/exportProjectDetails',
      method: 'post',
      data: inputForm,
      responseType: 'blob'
    })
  },
  // 小项导出
  exportSmallItem: function (inputForm) {
    return request({
      url: '/item/itemResult/exportSmallItem',
      method: 'post',
      data: inputForm,
      responseType: 'blob'
    })
  },
  // 总检汇总导出
  generalInspectionSummary: function (inputForm) {
    return request({
      url: '/item/itemResult/generalInspectionSummary',
      method: 'post',
      data: inputForm,
      responseType: 'blob'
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

  getItemList: function (params) {
    return request({
      url: '/item/itemGroup/findList',
      methods: 'get',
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
