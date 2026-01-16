import request from '@/utils/httpRequest'

export default {
  // 人员登记
  individualRegistration: function (inputForm) {
    return request({
      url: '/common/registration/individualRegistration',
      method: 'post',
      data: inputForm
    })
  },
  // 获取套餐
  findPackage: function (params) {
    return request({
      url: '/common/registration/findPackage',
      method: 'get',
      params: params
    })
  },
  // 套餐ID获取组合项目
  findItemGroup: function (params) {
    return request({
      url: '/common/registration/findItemGroup',
      method: 'get',
      params: params
    })
  },
  // 获取组合项目属性结构
  findItemGroup2: function (params) {
    return request({
      url: '/common/registration/findItemGroup2',
      method: 'get',
      params: params
    })
  },
  // 根据身份证号查询体检记录
  findRecordByCard: function (params) {
    return request({
      url: '/common/registration/findRecordByCard',
      method: 'get',
      params: params
    })
  },

  // 根据身份证号查询个人档案
  findArchiveByCard: function (params) {
    return request({
      url: '/common/registration/findArchiveByCard',
      method: 'get',
      params: params
    })
  },
  // 人员列表
  /* list: function (params) {
    return request({
      url: '/archive/tjArchive/list',
      method: 'get',
      params: params
    })
  }, */
  list: function (params) {
    return request({
      url: '/record/tjRecord/getLeftPersonList',
      method: 'get',
      params: params
    })
  },
  // 职业病人员列表
  zyblist: function (params) {
    return request({
      url: '/record/tjRecord/zyblist',
      method: 'get',
      params: params
    })
  },
  // 人员删除
  delete: function (params) {
    return request({
      url: '/record/tjRecord/batchDel',
      method: 'get',
      params: params
    })
  },
  // 人员详情
  queryById: function (params) {
    return request({
      // url: '/archive/tjArchive/queryById',
      url: '/common/registration/getRecordById',
      method: 'get',
      params: params
    })
  },
  // 问卷模板
  getQuestTemplate: function (params) {
    return request({
      url: '/common/registration/getQuestTemplate',
      method: 'get',
      params: params
    })
  },
  // 问卷关联组合项目
  findItemGroupByQuest: function (params) {
    return request({
      url: '/common/registration/findItemGroupByQuest',
      method: 'get',
      params: params
    })
  },
  // 科室查询接口 /departmentmanagement/tjDept/list
  tjDeptList: function (params) {
    return request({
      url: '/departmentmanagement/tjDept/list',
      method: 'get',
      params: params
    })
  },
  // 延检项目查询
  getYjItemGroup: function (params) {
    return request({
      url: '/common/registration/getYjItemGroup',
      method: 'get',
      params: params
    })
  },
  // 设备获取身份证
  queryTheLatest: function (params) {
    return request({
      url: '/cardreader/cardReader/queryTheLatest',
      method: 'get',
      params: params
    })
  },
  // 获取危害因素
  findByprofession: function (params) {
    return request({
      url: '/common/registration/findHazard',
      method: 'get',
      params: params
    })
  },
  // 根据危害因素ID获取项目
  findByhazardId: function (params) {
    return request({
      url: '/tjhazard/tjHazardFactors/findByhazardId',
      method: 'get',
      params: params
    })
  },
  hazardItemGroup: function (params) {
    return request({
      url: '/common/registration/hazardItemGroup',
      method: 'get',
      params: params
    })
  },
  findItemGroupByQuestNew: function (params) {
    return request({
      url: '/common/registration/recItems',
      method: 'post',
      data: params
    })
  },

  // 职业病危害因素查询
  findByprofessionNew: function (params) {
    return request({
      url: '/tjhazard/tjHazardFactors/findHazard',
      method: 'get',
      params: params
    })
  },
  // 职业病危害因素查询
  findItemGroupByHistory: function (params) {
    return request({
      url: '/common/registration/getItemGroupExByRecord',
      method: 'get',
      params: params
    })
  }
}
