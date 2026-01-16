<!-- 体检管理入口 -->
<template>
    <div class="pages1">
        <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="发票列表管理" name="0">
                <TjInvoiceList ref="tab0"></TjInvoiceList>
            </el-tab-pane>
            <el-tab-pane label="发票票段管理" name="1">
                <TjInvoiceBiList ref="tab1"></TjInvoiceBiList>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import TjInvoiceList from '../invoice/TjInvoiceList'
import TjInvoiceBiList from '../invoice/TjInvoiceBiList.vue'
export default {
  data () {
    return {
      activeName: '0'
    }
  },
  components: {
    TjInvoiceList,
    TjInvoiceBiList
  },
  computed: {},
  watch: {},
  methods: {
    handleClick (tab, event) {
      this.$nextTick(() => {
        this.$refs['tab' + this.activeName].init()
      })
    }
  },
  activated () {
    this.activeName = this.$route.query.tab || '0'
    this.$nextTick(() => {
      this.$refs['tab' + this.activeName].init()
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