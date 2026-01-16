<!-- 体检管理入口 -->
<template>
  <div class="pages1">
    <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="项目费用统计" name="0">
        <groupCostList ref="tab0"></groupCostList>
      </el-tab-pane>
      <el-tab-pane label="查询导出" name="21">
        <searchReport ref="tab21"></searchReport>
      </el-tab-pane>
	  <el-tab-pane label="患病人员明细" name="1">
	    <personInfoList ref="tab1"></personInfoList>
	  </el-tab-pane>
      <el-tab-pane label="中医体质辨识统计" name="2">
        <zytzbsList ref="tab2"></zytzbsList>
      </el-tab-pane>
      <el-tab-pane label="体检人数统计" name="3">
        <tjNumberList ref="tab3"></tjNumberList>
      </el-tab-pane>
      <el-tab-pane label="体检正常人员统计" name="4">
        <tjNormalPeopleList ref="tab4"></tjNormalPeopleList>
      </el-tab-pane>
      <el-tab-pane label="体检完成情况汇总" name="5">
        <tjFinishList ref="tab5"></tjFinishList>
      </el-tab-pane>
      <el-tab-pane label="体检加减项目统计" name="6">
        <addOrMinusItemList ref="tab6"></addOrMinusItemList>
      </el-tab-pane>
      <el-tab-pane label="科室费用统计" name="7">
        <deptCostList ref="tab7"></deptCostList>
      </el-tab-pane>
      <el-tab-pane label="套餐费用统计" name="8">
        <packageCostList ref="tab8"></packageCostList>
      </el-tab-pane>
      <el-tab-pane label="审核工作量统计" name="9">
        <auditWorkloadList ref="tab9"></auditWorkloadList>
      </el-tab-pane>
      <el-tab-pane label="组合工作量统计" name="10">
        <combinedWorkloadList ref="tab10"></combinedWorkloadList>
      </el-tab-pane>
      <el-tab-pane label="总检工作量统计" name="11">
        <zjWorkloadList ref="tab11"></zjWorkloadList>
      </el-tab-pane>
      <el-tab-pane label="医生工作量统计" name="12">
        <doctorWorkloadList ref="tab12"></doctorWorkloadList>
      </el-tab-pane>
      <el-tab-pane label="科室工作量统计" name="13">
        <deptWorkloadList ref="tab13"></deptWorkloadList>
      </el-tab-pane>
      <el-tab-pane label="登记工作量统计" name="14">
        <registerWorkloadList ref="tab14"></registerWorkloadList>
      </el-tab-pane>
      <el-tab-pane label="人员体检记录" name="15">
        <tjRecordList ref="tab15"></tjRecordList>
      </el-tab-pane>
	  <el-tab-pane label="疾病上报" name="16">
	    <diseasereportList ref="tab16"></diseasereportList>
	  </el-tab-pane>
	  <el-tab-pane label="查环人员明细" name="17">
	    <chahuanList ref="tab17"></chahuanList>
	  </el-tab-pane>
	  <el-tab-pane label="阳性结果汇总" name="18">
	    <positiveresultList ref="tab18"></positiveresultList>
	  </el-tab-pane>
	  <el-tab-pane label="疾病统计分布" name="19">
	    <diseasespreadList ref="tab19"></diseasespreadList>
	  </el-tab-pane>
      <el-tab-pane label="自定义统计" name="20">
        <customerDataStatistics ref="tab20"></customerDataStatistics>
      </el-tab-pane>
    </el-tabs>
	 
  </div>
</template>

<script>
import groupCostList from './component/groupCostList.vue'
import personInfoList from './disease/personInfoList.vue'
import zytzbsList from './component/zytzbsList.vue'
import tjNumberList from './component/tjNumberList.vue'
import tjNormalPeopleList from './component/tjNormalPeopleList.vue'
import tjFinishList from './component/tjFinishList.vue'
import addOrMinusItemList from './component/addOrMinusItemList.vue'
import deptCostList from './component/deptCostList.vue'
import packageCostList from './component/packageCostList.vue'
import auditWorkloadList from './component/auditWorkloadList.vue'
import combinedWorkloadList from './component/combinedWorkloadList.vue'
import zjWorkloadList from './component/zjWorkloadList.vue'
import doctorWorkloadList from './component/doctorWorkloadList.vue'
import deptWorkloadList from './component/deptWorkloadList.vue'
import registerWorkloadList from './component/registerWorkloadList.vue'
import tjRecordList from './component/tjRecordList.vue'
import diseasereportList from './component/diseasereportList.vue'
import chahuanList from './component/chahuanList.vue'
import positiveresultList from './component/positiveresultList.vue'
import diseasespreadList from './component/diseasespreadList.vue'
import customerDataStatistics from './component/customerDataStatistics'
import searchReport from './component/searchReport'
export default {
  data () {
    return {
      activeName: '0'
    }
  },
  components: {
    searchReport,
    groupCostList,
    personInfoList,
    zytzbsList,
    tjNumberList,
    tjNormalPeopleList,
    tjFinishList,
    addOrMinusItemList,
    deptCostList,
    packageCostList,
    auditWorkloadList,
    combinedWorkloadList,
    zjWorkloadList,
    doctorWorkloadList,
    deptWorkloadList,
    registerWorkloadList,
    tjRecordList,
    diseasereportList,
    chahuanList,
    positiveresultList,
    diseasespreadList,
    customerDataStatistics
  },
  computed: {},
  watch: {},
  methods: {
    handleClick (tab, event) {
      this.$nextTick(() => {
        this.$refs['tab' + this.activeName].init()
      })
    }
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