import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/save',
      method: 'post',
      data: inputForm
    })
  },

  saveAll: function (inputForm) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/saveAll',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (ids) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/delete',
      method: 'delete',
      params: {ids: ids}
    })
  },

  queryById: function (id) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/queryById',
      method: 'get',
      params: {id: id}
    })
  },

  list: function (params) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/list',
      method: 'get',
      params: params
    })
  },

  exportTemplate: function () {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/import/template',
      method: 'get',
      responseType: 'blob'
    })
  },

  exportExcel: function (params) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/export',
      method: 'get',
      params: params,
      responseType: 'blob'
    })
  },

  importExcel: function (data) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/import',
      method: 'post',
      data: data
    })
  },
// 绑定用户
  saveArchive: function (data) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/saveArchive',
      method: 'post',
      data: data
    })
  },
  // 充值
  recharge (inputForm) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/recharge',
      method: 'post',
      data: inputForm
    })
  },
  // 消费明细
  detailList (inputForm) {
    return request({
      url: '/physicalexaminationcard/cardTransactionDetails/queryByCardNumber',
      method: 'get',
      params: inputForm
    })
  },
  // 售卡
  sellCards: function (data) {
    return request({
      url: '/physicalexaminationcard/physicalExaminationCard/sellCards',
      method: 'post',
      data: data
    })
  }
}
