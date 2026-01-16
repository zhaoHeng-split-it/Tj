import request from '@/utils/httpRequest'

export default {

  info: function () {
    return request({
      url: '/sys/user/info',
      method: 'get'
    })
  }
}
