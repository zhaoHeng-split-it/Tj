<template>
  <el-input
    class="id-card-reader-input"
    v-model="searchIdCard"
    :placeholder="placeholder"
    clearable
    :size="size"
    @clear="handleInputClear"
  >
    <el-button
      slot="append"
      @click="handleRead"
    >
      {{readBtnText}}
    </el-button>
  </el-input>
</template>

<script>
export default {
  name: 'IdCardReader',
  props: {
    // 身份证号双向绑定值
    value: {
      type: String,
      default: ''
    },
    // 证件类型（01代表身份证）
    idType: {
      type: String,
      default: '01'
    },
    // 输入框占位符
    placeholder: {
      type: String,
      default: '请输入身份证号'
    },
    // 读取按钮文字
    readBtnText: {
      type: String,
      default: '读取'
    },
    // WebSocket 连接地址
    wsUrl: {
      type: String,
      default: 'ws://127.0.0.1:8081'
    },
    // 读卡器指令前缀
    wsSendCmd: {
      type: String,
      default: 'DK_T10|'
    },
    size: {
      type: String,
      default: 'medium'
    }
  },
  data () {
    return {
      // 内部维护的身份证号（解决v-model双向绑定）
      searchIdCard: this.value,
      // 读取状态
      isReading: false,
      // WebSocket 实例
      wsInstance: null
    }
  },
  watch: {
    // 监听外部值变化，同步到内部
    value (newVal) {
      this.searchIdCard = newVal
    },
    // 监听内部值变化，同步到外部
    searchIdCard (newVal) {
      this.$emit('input', newVal)
    }
  },
  beforeDestroy () {
    // 组件销毁时关闭WebSocket连接
    this.closeWebSocket()
  },
  methods: {
    /**
     * 处理身份证读取
     */
    async handleRead () {
      // 防止重复点击
      if (this.isReading) return
      try {
        this.isReading = true
        // 关闭已有连接
        this.closeWebSocket()
        // 创建新的WebSocket连接
        this.wsInstance = new WebSocket(this.wsUrl)
        // 连接成功回调
        this.wsInstance.onopen = () => {
          // 发送读取指令
          this.wsInstance.send(this.wsSendCmd)
        }
        // 接收消息回调
        this.wsInstance.onmessage = async (event) => {
          try {
            const data = JSON.parse(event.data)
            // 验证消息类型
            if (data.messageType === '2') {
              // 组装身份证信息
              // idCardGender 男1女2 需转为DICT_SEX字典  男1女0
              const idCardInfo = {
                realName: data.idCardName,
                idCard: data.idCardNumber,
                photo: `data:image/png;base64,${data.picture}`,
                nation: data.idNation,
                sex: data.idCardGender === '1' ? '1' : '0'
              }
              // 更新输入框身份证号
              this.searchIdCard = data.idCardNumber
              this.isReading = false
              // 向外抛出读取成功事件
              this.$emit('readSuccess', idCardInfo)
              this.closeWebSocket()
            }
          } catch (parseError) {
            console.error('身份证数据解析失败:', parseError)
          }
        }
        // 连接关闭回调
        this.wsInstance.onclose = (event) => {
          this.isReading = false
        }
        // 连接错误回调
        this.wsInstance.onerror = (error) => {
          this.isReading = false
          console.error('WebSocket错误:', error)
        }
      } catch (error) {
        this.isReading = false
      }
    },

    /**
     * 关闭WebSocket连接
     */
    closeWebSocket () {
      if (this.wsInstance) {
        try {
          this.wsInstance.close()
        } catch (error) {
          console.error('关闭WebSocket失败:', error)
        } finally {
          this.wsInstance = null
        }
      }
    },

    /**
     * 处理输入框清空事件
     */
    handleInputClear () {
      this.$emit('input', '')
      this.$emit('clear')
    }
  }
}
</script>

<style scoped>
.id-card-reader-input {
  width: 100%;
}

/* 可根据需要自定义样式 */
::v-deep .el-input__append {
  padding: 0 10px;
}
::v-deep .el-input__inner {
  width: 200px !important;
}
</style>