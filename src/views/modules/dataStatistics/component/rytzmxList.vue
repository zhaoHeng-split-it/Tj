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
          <el-table-column fixed="id" type="index" label="体检编号" align="center" ></el-table-column>
          <el-table-column prop="realName" align="center" show-overflow-tooltip label="姓名" ></el-table-column>
          <el-table-column prop="sex" align="center" show-overflow-tooltip label="性别"></el-table-column>
          <el-table-column prop="birthDay" align="center" show-overflow-tooltip label="出生日期"></el-table-column>
          <el-table-column prop="physical" align="center" show-overflow-tooltip label="体质"></el-table-column>
          <el-table-column prop="createDate" align="center" show-overflow-tooltip label="检查日期"></el-table-column>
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
      startTime: '',
      endTime: '',
      visible: false,
      id: '',
      realName: '',
      sex: '',
      birthDay: '',
      physical: '',
      createDate: '',
      loading: false,
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      }
    }
  },
  methods: {
    handleBeforeClose (done) {
      done()
    },
    init (physical, startTime, endTime) {
      this.startTime = startTime
      this.endTime = endTime
      this.physical = physical
      this.visible = true
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.$http({
        url: `/physical/tjPhysical/statisticalDetails`,
        method: 'get',
        params: {
          'current': this.tablePage.currentPage,
          'size': this.tablePage.pageSize,
          physical: this.physical,
          startTime: this.startTime,
          endTime: this.endTime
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