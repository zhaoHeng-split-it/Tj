<!-- 医生工作量统计 -->
<template>
  <div class="pages">
    <!-- 条件按查询 -->
    <div class="search">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="检查日期">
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
        <el-form-item  label="医生姓名" prop="checkMan">
          <GridSelect
              ref="gridSelect"
              title="选择医生"
              placeholder="选择医生"
              labelName = 'workerName'
              labelValue = 'id'
              :value = "searchForm.checkMan"
              size="small"
              :limit = '1'
              @getValue='getValue'
              :columns="[
                      {
                        prop: 'workerName',
                        label: '职工姓名'
                      }, {
                        prop: 'dept.deptName',
                        label: '所属科室'
                      },{
                        prop: 'sex',
                        label: '性别',
                        dictName: 'DICT_SEX'
                      }
                    ]"
              :searchs="[
                      {
                        prop: 'workerName',
                        label: '职工姓名'
                      }
                    ]"
              dataListUrl="/staffmanagement/tjWorkers/list"
              queryEntityUrl="/staffmanagement/tjWorkers/queryById"
          ></GridSelect>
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
        <el-table-column prop="checkMan" align="center" show-overflow-tooltip label="医生名称" ></el-table-column>
        <el-table-column prop="checkManCount"  align="center" show-overflow-tooltip label="实检人数"></el-table-column>
        <el-table-column prop="checkPaid"  align="center" show-overflow-tooltip label="项目总额"></el-table-column>
        <el-table-column prop="bl"  align="center" show-overflow-tooltip label="所占比例"></el-table-column>
        <el-table-column align="center" show-overflow-tooltip label="操作">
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

    <detailsOfDoctorList ref="detailsOfDoctorList"></detailsOfDoctorList>
  </div>
</template>

<script>
import GridSelect from '@/components/gridSelect/index.vue'
import detailsOfDoctorList from './detailsOfDoctorList'
export default {
  components: {
    GridSelect,
    detailsOfDoctorList
  },
  data () {
    return {
      tcbList: [],
      daterange: '',
      searchForm: {
        beginTime: '',
        endTime: '',
        checkMan: ''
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
  methods: {
    init () {
      this.daterange = [this.moment().startOf('month').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
      this.refreshList()
    },
    getValue (data) {
      this.searchForm.checkMan = data.id
      this.$http({
        url: '/staffmanagement/tjWorkers/list',
        method: 'get'
      }).then(({data}) => {
        this.tcbList = data.records
      })
    },
    // 医生工作量人员明细
    detail (row) {
      this.$refs.detailsOfDoctorList.init(row.workersId, this.searchForm.beginTime, this.searchForm.endTime)
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.searchForm.beginTime = this.daterange.length ? this.daterange[0] : ''
      this.searchForm.endTime = this.daterange.length ? this.daterange[1] : ''
      this.$http({
        url: `/record/tjRecord/ysWorkStatistics`,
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