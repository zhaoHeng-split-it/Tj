<!-- 人员体质明细 -->
<template>
  <el-drawer
      :visible.sync="visible"
      size="45%"
      :withHeader="false"
      :modal="false"
      class="el-drawer-right"
      :before-close="handleBeforeClose"
      :destroy-on-close="true"
      append-to-body
  >
    <div class="pages">
      <!-- 表格统计 -->
      <div class="table" style="height: calc(100% - 100px)">
        <el-table height="100%" :data="dataList" border size="mini"  v-loading="loading">
			 <!-- <el-table-column fixed="id" type="index" label="体检编号" align="center" ></el-table-column> -->
            <el-table-column prop="recordId" align="center" show-overflow-tooltip label="体检编号"  ></el-table-column>
		   <el-table-column prop="archiveId" align="center" show-overflow-tooltip label="档案编号" ></el-table-column>
          <el-table-column prop="realName" align="center" show-overflow-tooltip label="姓名" ></el-table-column>
          <el-table-column prop="sex" align="center" show-overflow-tooltip label="性别"></el-table-column>
          <el-table-column prop="age" align="center" show-overflow-tooltip label="年龄"></el-table-column>
          <el-table-column prop="comname" align="center" show-overflow-tooltip label="单位"></el-table-column>
          <el-table-column prop="tjdate" align="center" show-overflow-tooltip label="检查日期"></el-table-column>
        </el-table>
        <vxe-pager
            background
            size="small"
            :current-page="tablePage.currentPage"
            :page-size="tablePage.pageSize"
            :total="tablePage.total"
            :page-sizes="[10, 20, 100, 1000, {label: '全量数据', value: 1000000}]"
            :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
            @page-change="currentChangeHandle">
        </vxe-pager>
      </div>
    </div>
  </el-drawer>

</template>

<script>
export default {
  data () {
    return {
      visible: false,
      diseaseId: '',
      id: '',
      recordId: '',
      archiveId: '',
      realName: '',
      sex: '',
      age: '',
      comname: '',
      tjdate: '',
      loading: false,
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      searchForm: {
        startSummaryDate: '',
        endSummaryDate: '',
        isCom: '',
        comId: '',
        tcbId: '',
        tjType: '',
        sex: '',
        date: [],
        deptId: ''
      }
    }
  },
  methods: {
    handleBeforeClose (done) {
      done()
    },
    init (diseaseId, searchForm) {
      this.searchForm = this.recover(this.searchForm, searchForm)
      this.diseaseId = diseaseId
      this.visible = true
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      let searchForm = this.lodash.omit(this.searchForm, ['date', 'startSummaryDate', 'endSummaryDate'])
      this.$http({
        url: `/statistical/spread/personInfoList`,
        method: 'get',
        params: {
          'current': this.tablePage.currentPage,
          'size': this.tablePage.pageSize,
          diseaseid: this.diseaseId,
          startSummaryDate: this.searchForm.date && this.searchForm.date[0],
          endSummaryDate: this.searchForm.date && this.searchForm.date[1],
          ...searchForm
        }
      }).then(({ data }) => {
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      })
    },
    // 当前页
    currentChangeHandle ({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
    resetSearch () {
      this.dialogVisible = false
      this.$refs.searchForm.resetFields()
      this.refreshList()
    }
  }
}
</script>
<style lang="less" scoped>
.pages {
  width: 100%;
  height: 100%;
  background-color: #fff;
  padding: 16px;
  overflow: auto;
}
</style>