<!-- 体检管理入口 -->
<template>
  <div class="pages1">
    <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="体检卡管理" name="0">
        <PhysicalExaminationCardList ref="tab0"></PhysicalExaminationCardList>
      </el-tab-pane>
      <el-tab-pane label="体检卡类型" name="1">
        <PhysicalExaminationCardTypeList ref="tab1"></PhysicalExaminationCardTypeList>
      </el-tab-pane>
      <el-tab-pane label="体检卡详情" name="2">
        <CardTransactionDetailsList ref="tab2"></CardTransactionDetailsList>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import PhysicalExaminationCardList from './PhysicalExaminationCardList.vue'
import PhysicalExaminationCardTypeList from './PhysicalExaminationCardTypeList.vue'
import CardTransactionDetailsList from './CardTransactionDetailsList.vue'
export default {
  data () {
    return {
      activeName: '0'
    }
  },
  components: {
    PhysicalExaminationCardList,
    PhysicalExaminationCardTypeList,
    CardTransactionDetailsList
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