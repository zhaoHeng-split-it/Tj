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

  // 请求当前人员信息
  queryById: function (id) {
    return request({
      url: '/record/tjRecord/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  // // 请求当前人员检查结果
  // getDeptResult: function (id) {
  //   return request({
  //     url: '/record/tjDeptEx/getDeptList',
  //     method: 'get',
  //     params: {recordId: id}
  //   })
  // },

  // 请求当前人员科室-检查项目列表
  getDeptList: function (id) {
    return request({
      url: '/record/tjDeptEx/getDept',
      method: 'get',
      params: {recordId: id}
    })
  },

  // list列表
  list: function (params) {
    return request({
      url: '/record/tjRecord/list',
      method: 'get',
      params: params
    })
  },
  customUrllist: function (list, params) {
    return request({
      url: list,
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

  // 获取医生list
  doctorList: function (params) {
    return request({
      url: '/staffmanagement/tjWorkers/list',
      method: 'get',
      params: params
    })
  },

  // 保存科室小结模板
  saveTemplate: function (inputForm) {
    return request({
      url: '/departmentmanagement/tjDeptResultTemplate/save',
      method: 'post',
      data: inputForm
    })
  },

  // 查看/编辑小结模板
  queryTemplate: function (params) {
    return request({
      url: '/departmentmanagement/tjDeptResultTemplate/queryById',
      method: 'get',
      params: params
    })
  },

  // 删除小结模板
  deleteTemplate: function (ids) {
    return request({
      url: '/departmentmanagement/tjDeptResultTemplate/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  // 选择科室小结模板
  templateList: function (params) {
    return request({
      url: '/departmentmanagement/tjDeptResultTemplate/list',
      method: 'get',
      params: params
    })
  },

  // 选择结果模板
  resultList: function (params) {
    return request({
      url: '/item/itemResultTemplate/list',
      method: 'get',
      params: params
    })
  },

  // 保存结果模板
  saveResult: function (inputForm) {
    return request({
      url: '/item/itemResultTemplate/save',
      method: 'post',
      data: inputForm
    })
  },

  // 查看/编辑结果模板
  queryResult: function (params) {
    return request({
      url: '/item/itemResultTemplate/queryById',
      method: 'get',
      params: params
    })
  },

  // 删除结果模板
  deleteResult: function (ids) {
    return request({
      url: '/item/itemResultTemplate/delete',
      method: 'delete',
      params: {ids: ids}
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

  // 获取体检编号list
  physicalList: function (params) {
    return request({
      url: '/record/tjRecord/list',
      method: 'get',
      params: params
    })
  },

  // 历次对比list数据
  comparisonsList: function (params) {
    return request({
      url: '/item/itemResult/getComparisons',
      method: 'get',
      params: params
    })
  },

  // 减项-列表数据
  minusList: function (params) {
    return request({
      url: '/item/itemGroupEx/findGroup',
      method: 'get',
      params: params
    })
  },

  // 减项-删除
  minusDel: function (params) {
    return request({
      url: '/item/itemResult/updateEx',
      method: 'get',
      params: params
    })
  },

  // 加项-列表数据
  plusList: function (params) {
    return request({
      url: '/item/itemGroupEx/findList',
      method: 'get',
      params: params
    })
  },

  // 组合项目获取(加项项目获取)
  findItemGroup: function (params) {
    return request({
      url: '/item/itemGroup/findItemGroup',
      method: 'get',
      params: params
    })
  },

  // 加项保存
  plusSave: function (data) {
    return request({
      url: '/item/itemResult/saveInfo',
      method: 'post',
      data: data
    })
  },

  // 自动正常
  automaticNormal: function (params) {
    return request({
      url: '/item/itemResult/automaticNormal',
      method: 'get',
      params: params
    })
  },

  // 自动小结
  automaticSummary: function (params) {
    return request({
      url: '/item/itemResult/automaticSummary',
      method: 'get',
      params: params
    })
  },

  // 保存按钮
  saveDeptAndResult: function (data) {
    return request({
      url: '/record/tjDeptEx/saveDeptAndResult',
      method: 'post',
      data: data
    })
  },

  // 科室压力统计
  pressureStatistics: function (params) {
    return request({
      url: '/record/tjDeptEx/pressureStatistics',
      method: 'get',
      params: params
    })
  },

  // 图片查看
  pictureList: function (params) {
    return request({
      url: '/workstation/tjItemWorkstationReport/list',
      method: 'get',
      params: params
    })
  },

  // 图片保存
  saveImage: function (data) {
    return request({
      url: '/workstation/tjItemWorkstationReport/saveUpload',
      method: 'post',
      data: data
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
