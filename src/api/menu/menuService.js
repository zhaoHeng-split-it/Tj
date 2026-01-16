/**
 * Created by 赵小赵先生 on 2023/12/15
 */
import request from '@/utils/httpRequest'

export default {
  getChildMenu: function (params) {
    return request({
      url: '/sys/menu/queryByIdChildren',
      method: 'get',
      params: params
    })
  }
}
