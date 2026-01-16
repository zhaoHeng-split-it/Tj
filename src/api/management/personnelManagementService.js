import request from '@/utils/httpRequest'

export default {
  save: function (inputForm) {
    return request({
      url: '/record/tjRecord/save',
      method: 'post',
      data: inputForm
    })
  },

  delete: function (parmas) {
    return request({
      url: '/record/tjRecord/batchDel',
      method: 'get',
      params: parmas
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
  // 获取体检人员回收列表
  list: function (params) {
    return request({
      url: '/record/tjRecord/recordList',
      method: 'get',
      params: params
    })
  },
  // 恢复体检人
  change: function (params) {
    return request({
      url: '/record/tjRecord/updateRecordRecycling',
      method: 'get',
      params: params
    })
  },
  // 彻底删除
  physicalDelete: function (id) {
    return request({
      url: '/record/tjRecord/deleteRecord',
      method: 'delete',
      params: { id: id }
    })
  },
  // 标记替检
  signRecord: function (id) {
    return request({
      url: '/record/tjRecord/signRecord',
      method: 'get',
      params: { id: id }
    })
  },
  // 取消替检
  cancelSignRecord: function (id) {
    return request({
      url: '/record/tjRecord/cancelSignRecord',
      method: 'get',
      params: { id: id }
    })
  },
  // 标记领取报告
  getReport: function (id) {
    return request({
      url: '/record/tjRecord/getReport',
      method: 'get',
      params: { id: id }
    })
  },
  // 标记未取报告
  unclaimedReport: function (id) {
    return request({
      url: '/record/tjRecord/unclaimedReport',
      method: 'get',
      params: { id: id }
    })
  },
  // 标记延检
  delayedCheck: function (id) {
    return request({
      url: '/record/tjRecord/delayedCheck',
      method: 'get',
      params: { id: id }
    })
  },
  // 到检确认
  arriveCheckNotarize: function (id) {
    return request({
      url: '/record/tjRecord/arriveCheckNotarize',
      method: 'get',
      params: { id: id }
    })
  },
  // 到检取消
  arriveCheckCancel: function (id) {
    return request({
      url: '/record/tjRecord/arriveCheckCancel',
      method: 'get',
      params: { id: id }
    })
  },
  // 回收导检单
  recycleCheckList: function (id, inputForm) {
    return request({
      url: '/record/tjRecord/recycleCheckList',
      method: 'post',
      params: { recordIds: id },
      data: inputForm
    })
  },
  // 补检确认
  repairCheck: function (id) {
    return request({
      url: '/record/tjRecord/repairCheck',
      method: 'get',
      params: { id: id }
    })
  },
  // 弃检
  giveUpCheck: function (id) {
    return request({
      url: '/record/tjRecord/giveUpCheck',
      method: 'get',
      params: { id: id }
    })
  },
  // 刷新barcode
  refreshBarcode: function (ids) {
    console.log(ids)
    return request({
      url: '/common/registration/refreshBarcode',
      method: 'put',
      data : ids 
    })
  }
}
