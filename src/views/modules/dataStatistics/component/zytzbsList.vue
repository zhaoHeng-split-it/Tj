<!-- 中医体质辨识统计 -->
<template>
  <div class="pages">
    <!-- 条件按查询 -->
    <div class="search">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="日期">
          <el-date-picker
            style="width: 240px;"
            v-model="daterange"
            type="daterange"
            clearable
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="mini">查询</el-button>
          <el-button @click="resetSearch()" size="mini">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格统计 -->
    <div class="table" style="height: calc(100% - 100px)">
      <el-table height="100%" :data="dataList" border size="mini"  v-loading="loading">
        <el-table-column fixed="left" type="index" label="序号" align="center" width="50"></el-table-column>
        <el-table-column prop="physical" align="center" show-overflow-tooltip label="体质" ></el-table-column>
        <el-table-column prop="rs" align="center" show-overflow-tooltip label="人数"></el-table-column>
        <el-table-column align="center" show-overflow-tooltip label="详情">
          <template  slot-scope="scope">
            <el-button type="text" icon="el-icon-view" size="small" @click="detail(scope.row)">查看</el-button>
          </template>
        </el-table-column>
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

    <rytzmxList ref="rytzmxList"></rytzmxList>
  </div>
</template>

<script>
import rytzmxList from './rytzmxList'

export default {
  data () {
    return {
      daterange: '',
      searchForm: {
        startTime: '',
        endTime: ''
      },
      dataListSelections: [],
      loading: false,
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      }
    }
  },
  components: {
    rytzmxList
  },
  methods: {
    init () {
      this.daterange = [this.moment().startOf('month').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.searchForm.startTime = this.daterange.length ? this.daterange[0] : ''
      this.searchForm.endTime = this.daterange.length ? this.daterange[1] : ''
      this.$http({
        url: `/physical/tjPhysical/physicalStatistics`,
        method: 'get',
        params: {
          'current': this.tablePage.currentPage,
          'size': this.tablePage.pageSize,
          ...this.searchForm
        }
      }).then(({ data }) => {
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      })
    },
    // 人员体质明细
    detail (row) {
      this.$refs.rytzmxList.init(row.physical, this.searchForm.startTime, this.searchForm.endTime)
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