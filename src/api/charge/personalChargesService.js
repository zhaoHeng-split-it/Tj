import request from '@/utils/httpRequest'

export default {
  list: function (params) {
    return request({
      url: '/cost/tjPersonalCost/recordList',
      method: 'get',
      params: params
    })
  },
  // 收费 组合项目查询
  findListByRecordId: function (params) {
    return request({
      url: '/cost/tjPersonalCost/findListByRecordId',
      method: 'get',
      params: params
    })
  },
  // 收费保存
  enterPayment: function (data) {
    return request({
      url: '/cost/tjPersonalCost/enterPayment',
      method: 'post',
      data: data
    })
  },
  // 退费查询
  findItemGroupByRecord: function (params) {
    return request({
      url: '/cost/tjPersonalCost/findItemGroupByRecord',
      method: 'get',
      params: params
    })
  },
  // 退费保存
  enterRefund: function (data) {
    return request({
      url: '/cost/tjPersonalCost/enterRefund',
      method: 'post',
      data: data
    })
  },
  // 费用记录
  recordList: function (params) {
    return request({
      url: '/cost/tjPersonalCost/list',
      method: 'get',
      params: params
    })
  },
  // 费用明细
  recordQueryById: function (params) {
    return request({
      url: '/cost/tjPersonalCost/queryById',
      method: 'get',
      params: params
    })
  },
  // 个人收费费用记录详情列表查询
  findPersonalCostDetailPage: function (params) {
    return request({
      url: '/cost/tjPersonalCost/findPersonalCostDetailPage',
      method: 'get',
      params: params
    })
  }
}
