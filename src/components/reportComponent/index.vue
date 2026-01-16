<template>
  <el-dialog
          :title="title"
          :visible.sync="dialogVisible"
          :before-close="close"
          width="85%">
    <div style="width: 100%; height: 80vh" v-loading="loading">
      <iframe id="iframe" ref="iframe" :src="url" width="100%" v-if="url" height="100%" frameborder="0"></iframe>
    </div>
    <span slot="footer" class="dialog-footer">
    <el-button type="primary" @click="dialogButton">确 定</el-button>
  </span>
  </el-dialog>
</template>

<script>
export default {
  data () {
    return {
      dialogVisible: false,
      params: {},
      url: '',
      title: '',
      loading: false
    }
  },
  methods: {
    close (done) {
      this.url = ''
      done()
    },
    dialogButton () {
      this.url = ''
      this.dialogVisible = false
    },
    init (params) {
      this.url = ''
      this.params = params
      this.title = params.title
      let paramsDataString = ''
      if (params.paramsData && params.paramsData.length > 0) {
        paramsDataString = this.convertToQueryString(params.paramsData)
      }
      this.dialogVisible = true
      this.url = this.$store.state.config.fastReportUrl + '?RecordId=' + params.recordId + '&CLX=' + params.type + paramsDataString
      this.loading = true
      this.$nextTick(() => {
        this.$refs.iframe.onload = () => {
          this.loading = false
        }
      })
    },
    convertToQueryString (arr) {
      // 遍历数组，将每个对象转换为 "prop=value" 格式
      const parts = arr.map(item => `${item.prop}=${item.value}`)
      // 用 & 连接所有部分，如果数组为空则返回空字符串
      return parts.length ? `&${parts.join('&')}` : ''
    }
  }
}
</script>

<style scoped>

</style>