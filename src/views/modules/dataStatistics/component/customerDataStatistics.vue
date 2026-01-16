<template>
  <el-container class="pages">
    <iframe v-if="baseUrl" style="width: 100%; height: 100%" :src="reportUrl" frameborder="0"></iframe>
    <el-empty style="width: 100%;" v-else description="暂无自定义报表配置"></el-empty>

<!--    <el-aside width="200px" style="border-right: 1px solid #EBEEF5;padding: 16px;">-->
<!--      <el-radio-group v-model="selectBB" @change="changeBBHandel">-->
<!--        <el-radio v-for="item in bbList" :label="item.cid" :key="item.cid">{{ item.cbbmc }}</el-radio>-->
<!--      </el-radio-group>-->
<!--    </el-aside>-->
<!--    <el-main style="width: calc(100% - 200px); height: 100%">-->
<!--      <iframe style="width: 100%; height: 100%" :src="reportUrl" frameborder="0"></iframe>-->
<!--    </el-main>-->
  </el-container>
</template>
<script>
export default {
  data () {
    return {
      selectBB: '',
      bbList: [],
      reportUrl: '',
      baseUrl: ''
    }
  },
  methods: {
    init () {
      this.baseUrl = this.$dictUtils.getDictList('customerDataUrl')[0].value
      // this.reportUrl = 'http://192.168.20.54:8098/?RecordId=0&CLX=0&Rprint=6'
      this.reportUrl = this.baseUrl + '?RecordId=0&CLX=0&Rprint=6'
      // this.$http({
      //   url: '/record/tjRecord/getBBInfo',
      //   method: 'get'
      // }).then(({data}) => {
      //   console.log(data)
      //   this.bbList = data
      //   this.selectBB = data[0].cid
      //   // this.reportUrl = this.$store.state.config.fastReportUrl + '?RecordId=0&CLX=0&Rprint=6'
      // })
    },
    changeBBHandel () {
      this.reportUrl = this.baseUrl + '?cid=' + this.selectBB + '&CLX=' + '0'
    }
  }
}
</script>

<style scoped lang="scss">
.pages{
  width: 100%;
  height: 100%;
  background-color: #fff;
  overflow: auto;
}
::v-deep .el-radio{
  display: block;
  margin:10px 0;
}
</style>