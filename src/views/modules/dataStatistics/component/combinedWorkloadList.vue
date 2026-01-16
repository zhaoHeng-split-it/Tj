<!-- 组合工作量统计 -->
<template>
  <div class="pages">
    <!-- 条件按查询 -->
    <div class="search">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="体检分类" prop="isCom">
          <el-select v-model="searchForm.isCom" placeholder="请选择">
            <el-option label="个人" value="0"/>
            <el-option label="单位" value="1"/>
          </el-select>
        </el-form-item>
        <el-form-item label="体检类型" prop="tjType">
          <el-select v-model="searchForm.tjType" placeholder="请选择">
            <el-option
                v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')"
                :key="item.value"
                :label="item.label"
                :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="起始日期">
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
        <el-form-item v-if="searchForm.isCom === '1'" label="单位名称" prop="com">
          <GridSelect
              title="选择体检单位"
              placeholder="请选择体检单位"
              labelName = 'name'
              labelValue = 'id'
              :value = "searchForm.com"
              :limit="1"
              @getValue='getValue1'
              :columns="[
                    {
                      prop: 'name',
                      label: '单位名称'
                    },
                    {
                      prop: 'code',
                      label: '编号'
                    }
                    ]"
              :searchs="[
                     {
                      prop: 'name',
                      label: '单位名称'
                    },
                    {
                      prop: 'code',
                      label: '编号'
                    }
                    ]"
              size="mini"
              dataListUrl="/company/company/findList"
              queryEntityUrl="/company/company/queryById">
          </GridSelect>
        </el-form-item>
        <el-form-item v-if="searchForm.isCom === '1'" label="批次名称" prop="comBatch">
          <el-select v-model="searchForm.comBatch" placeholder="请选择">
            <el-option v-for="item in tcbList" :label="item.batchName" :value="item.id" :key="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item label="科室名称" prop="dept">
          <GridSelect
              title="选择体检科室"
              placeholder="请选择体检科室"
              labelName = 'deptName'
              labelValue = 'id'
              :value = "searchForm.dept"
              :limit="1"
              size="mini"
              @getValue='getValue'
              :columns="[
                    {
                      prop: 'deptName',
                      label: '单位名称'
                    },
                    {
                      prop: 'deptCode',
                      label: '编号'
                    }
                    ]"
              :searchs="[
                     {
                      prop: 'deptName',
                      label: '单位名称'
                    }
                    ]"
              dataListUrl="/departmentmanagement/tjDept/list"
              queryEntityUrl="/departmentmanagement/tjDept/queryById">
          </GridSelect>
        </el-form-item>
        <el-form-item label="组合项目名称" prop="groupName">
          <el-input v-model="searchForm.groupName" placeholder="请输入组合项目名称" clearable></el-input>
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
        <el-table-column prop="deptName" align="center" show-overflow-tooltip label="科室名称" ></el-table-column>
        <el-table-column prop="groupName" align="center" show-overflow-tooltip label="组合项目名称"></el-table-column>
        <el-table-column prop="itemGroupCount"  align="center" show-overflow-tooltip label="实检人数"></el-table-column>
        <el-table-column prop="groupPaid"  align="center" show-overflow-tooltip label="金额（元）"></el-table-column>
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

    <detailsOfCombinedList ref="detailsOfCombinedList"></detailsOfCombinedList>
  </div>
</template>

<script>
import GridSelect from '@/components/gridSelect/index.vue'
import detailsOfCombinedList from './detailsOfCombinedList'
export default {
  components: {
    GridSelect,
    detailsOfCombinedList
  },
  data () {
    return {
      tcbList: [],
      daterange: '',
      searchForm: {
        beginTime: '',
        endTime: '',
        tjType: '',
        deptName: '',
        isCom: '',
        com: '',
        comBatch: '',
        dept: ''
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
      this.searchForm.dept = data.id
    },
    getValue1 (data) {
      this.searchForm.com = data.id
      this.$http({
        url: '/company/companyBatch/list?comId=' + data.id + '&size=-1',
        method: 'get'
      }).then(({data}) => {
        this.tcbList = data.records
      })
    },
    // 组合工作量人员明细
    detail (row) {
      this.$refs.detailsOfCombinedList.init(row.itemGroupId, this.searchForm.isCom, this.searchForm.com, this.searchForm.comBatch,
          this.searchForm.tjType, this.searchForm.beginTime, this.searchForm.endTime)
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.searchForm.beginTime = this.daterange.length ? this.daterange[0] : ''
      this.searchForm.endTime = this.daterange.length ? this.daterange[1] : ''
      this.$http({
        url: `/record/tjRecord/itemGroupWorkload`,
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