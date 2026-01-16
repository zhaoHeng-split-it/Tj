import request from '@/utils/httpRequest'

export default {
  list: function (params) {
    return request({
      url: '/cost/companyBatchCost/findCompanyPage',
      method: 'get',
      params: params
    })
  },
  // 单位拆分列表
  unitSplitList: function (params) {
    return request({
      url: '/invoiceleave/tjInvoiceLeave/list',
      method: 'get',
      params: params
    })
  },
  // 获取单位人员拆分接口
  getSplitStaff: function (params) {
    return request({
      url: '/invoiceleave/tjInvoiceLeave/getSplitStaff',
      method: 'get',
      params: params
    })
  },
  // 人员拆分保存
  personnelSplit: function (data) {
    return request({
      url: '/invoiceleave/tjInvoiceLeave/personnelSplit',
      method: 'post',
      data: data
    })
  },
  // 单位收费批次拆分合并接口
  splitRecordList: function (data) {
    return request({
      url: '/invoiceleave/tjInvoiceLeave/splitRecordList',
      method: 'post',
      data: data
    })
  },
  // 单位收费批次拆分删除接口
  delete: function (comBatchId, ids) {
    return request({
      url: '/invoiceleave/tjInvoiceLeave/delete',
      method: 'delete',
      params: {ids: ids, comBatchId: comBatchId}
    })
  },
  // 单位收费费用记录
  recordList: function (params) {
    return request({
      url: '/cost/companyBatchCost/list',
      method: 'get',
      params: params
    })
  },
  // 查询费用记录详情
  queryDetail: function (data) {
    return request({
      url: '/cost/companyBatchCostDetail/companyBatchCostView',
      method: 'post',
      data: data
    })
  },
  // 查询退费信息
  toRefund: function (data) {
    return request({
      url: '/cost/companyBatchCost/toRefund',
      method: 'post',
      data: data
    })
  },
  enterRefund: function (data) {
    return request({
      url: '/cost/companyBatchCost/enterRefund',
      method: 'post',
      data: data
    })
  }
}
