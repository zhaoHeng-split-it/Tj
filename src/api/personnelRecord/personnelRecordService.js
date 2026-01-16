import request from '@/utils/httpRequest'

export default {
  // 档案保存
  save: function (inputForm) {
    return request({
      url: '/archive/tjArchive/save',
      method: 'post',
      data: inputForm
    })
  },
  // 档案列表
  list: function (params) {
    return request({
      url: '/archive/tjArchive/list',
      method: 'get',
      params: params
    })
  },
  // 档案删除
  delete: function (params) {
    return request({
      url: '/archive/tjArchive/delete',
      method: 'delete',
      params: params
    })
  },
  // 查询
  queryById: function (params) {
    return request({
      url: '/archive/tjArchive/queryById',
      method: 'get',
      params: params
    })
  },
  // 体检记录列表
  findRecordList: function (params) {
    return request({
      url: '/archive/tjArchive/findRecordList',
      method: 'get',
      params: params
    })
  },
  // 体检记录历次对比-苟佳磊版本
  /* recordResultList: function (params) {
    return request({
      url: '/archive/tjArchive/recordResultList',
      method: 'get',
      params: params
    })
  }, */
  // 体检记录历次对比-安淼版本-使用中
  findResultList: function (params) {
    return request({
      url: '/item/itemResult/findResultList',
      method: 'get',
      params: params
    })
  },
  // 人员档案合并
  mergingDataFiles: function (params) {
    return request({
      url: '/archive/tjArchive/mergingDataFiles',
      method: 'get',
      params: params
    })
  },
  // 根据档案id得到最早体检信息
  getRecordByArchive: function (params) {
    return request({
      url: '/record/tjRecord/getRecordByArchive',
      method: 'get',
      params: params
    })
  },
  // 体检历次对比导出
  expTaxation: function (params, headers = {}) {
    return request({
      url: '/item/itemResult/expTaxation',
      method: 'get',
      params: params,
      headers: headers
    })
  },
  // 体检单位列表
  comList: function (params) {
    return request({
      url: '/company/company/list',
      method: 'get',
      params: params
    })
  }
}
