import request from '@/utils/httpRequest'

export default {
  // 生成总检建议
  createSuggest (params) {
    return request({
      url: '/common/Zj/createSuggest',
      method: 'get',
      params: params
    })
  },
  // 生成疾病诊断
  createDisease (params) {
    return request({
      url: '/common/Zj/createDisease',
      method: 'get',
      params: params
    })
  },
  // 科室小结
  getZj (params) {
    return request({
      url: '/common/Zj/getZj',
      method: 'get',
      params: params
    })
  },
  /**
   * 2024/1/31 11:12
   * 作者：赵小赵先生
   * 保存总检
   **/
  saveZJ (data) {
    return request({
      url: '/common/Zj/saveZj',
      method: 'post',
      data: data
    })
  },
  /**
   * 2024/2/19 10:38
   * 作者：赵小赵先生
   * 暂存总监
   **/
  storageZj (data) {
    return request({
      url: '/common/Zj/storageZj',
      method: 'post',
      data: data
    })
  },
  /**
   * 2024/2/19 15:40
   * 作者：赵小赵先生
   * 取消总检
   **/
  cancelZJ (data) {
    return request({
      url: '/common/Zj/cancelZJ',
      method: 'post',
      data: data
    })
  },
  /**
   * 2024/2/20 9:40
   * 作者：赵小赵先生
   * 获取历次体检记录 
   **/
  findZj (params) {
    return request({
      url: '/common/Zj/findZj',
      method: 'get',
      params: params
    })
  },
  /**
   * 2024/3/6 14:07
   * 作者：赵小赵先生
   * 总检审核
   **/
  ApproveZj (data) {
    return request({
      url: '/common/Zj/ApproveZj',
      method: 'post',
      data: data
    })
  },
  /**
   * 2024/3/28 9:50
   * 作者：赵小赵先生
   * 保存科室结果单条
   **/
  updateDeptSummary (data) {
    return request({
      url: '/common/Zj/updateDeptSummary',
      method: 'post',
      data: data
    })
  },

  refreshDeptSummaryResult (params) {
    return request({
      url: '/common/Zj/mergerDeptSummaryResult',
      method: 'get',
      params: params
    })
  },
  /**
   * 2024/12/28 11:07
   * 保存职业病总检
   **/
  saveZybZj (data) {
    return request({
      url: '/common/Zj/saveZybZj',
      method: 'post',
      data: data
    })
  },
  /**
   * 2024/12/28 11:07
   * 获取职业病总检
   **/
  getZybZj (params) {
    return request({
      url: '/common/Zj/getZybZj',
      method: 'get',
      params: params
    })
  },
  /**
   * 2024/12/28 11:07
   * 暂存职业病总检
   **/
  storageZybZj (data) {
    return request({
      url: '/common/Zj/storageZybZj',
      method: 'post',
      data: data
    })
  }
}
