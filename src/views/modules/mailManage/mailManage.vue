<!-- 体检管理入口 -->
<template>
    <div class="pages1">
        <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="列表1" name="1">
                <tab1 ref="tab1"></tab1>
            </el-tab-pane>
            <el-tab-pane label="列表2" name="2">
                <tab2 ref="tab2"></tab2>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import tab1 from './tab1'
import tab2 from './tab2'
// import TjInvoiceList from '../invoice/TjInvoiceList'
// import TjInvoiceBiList from '../invoice/TjInvoiceBiList.vue'
export default {
  data () {
    return {
      activeName: '1'
    }
  },
  components: {
    tab1,
    tab2
  },
  computed: {},
  watch: {},
  methods: {
    handleClick (tab, event) {
      this.$nextTick(() => {
        // this.$refs['tab' + this.activeName].init()
      })
    }
  },
  activated () {
    console.log(123)
    this.activeName = this.$route.query.tab || '1'
    this.$nextTick(() => {
      // this.$refs['tab' + this.activeName].init()
    })
    // let type = this.$route.query.tab
    // console.log(type)
    // if (type === '1') {
    //   this.activeName = this.$route.query.tab
    // } else {
    //   this.activeName = this.$route.query.tab
    // }
  },
  mounted () {
  }
}
</script>
<style lang="less" scoped>
.pages1 {
  height: 100%;
  width: 100%;
  padding: 14px;
  ::v-deep .el-tabs {
    height: 100%;
    .el-tabs__header {
      margin: 0;
    }
    .el-tabs__content {
      height: calc(100% - 38px);
      .el-tab-pane {
        height: 100%;
      }
    }
  }
}
</style>