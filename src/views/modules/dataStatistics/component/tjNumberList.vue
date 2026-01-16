<!-- 体检人数统计 -->
<template>
  <div class="pages">
    <!-- 条件按查询 -->
    <div class="search">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="体检时间">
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
        <el-form-item label="体检分类" prop="isCom">
          <el-select v-model="searchForm.isCom" placeholder="请选择">
            <el-option label="个人" value="0"/>
            <el-option label="单位" value="1"/>
          </el-select>
        </el-form-item>
        <el-form-item label="体检状态" prop="tjState">
          <el-select v-model="searchForm.tjState" placeholder="请选择">
            <el-option label="未录入" value="2"/>
            <el-option label="录入中" value="3"/>
            <el-option label="录入结束" value="4"/>
          </el-select>
        </el-form-item>
        <el-form-item v-if="searchForm.isCom === '1'" label="体检单位" prop="com">
          <GridSelect
            title="选择体检单位"
            placeholder="请选择体检单位"
            labelName = 'name'
            labelValue = 'id'
            :value = "searchForm.com"
            :limit="1"
            size="small"
            @getValue='getValue'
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
            dataListUrl="/company/company/findList"
            queryEntityUrl="/company/company/queryById">
          </GridSelect>
        </el-form-item>
        <el-form-item v-if="searchForm.isCom === '1'" label="批次号" prop="comBatch">
          <el-select v-model="searchForm.comBatch" placeholder="请选择">
            <el-option v-for="item in tcbList" :label="item.batchName" :value="item.id" :key="item.id"/>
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
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="mini">查询</el-button>
          <el-button type="success" @click="exportData()" size="mini">导出</el-button>
          <el-button @click="resetSearch()" size="mini">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格统计 -->
    <div class="table" style="height: calc(100% - 100px)">
      <el-table :row-class-name="rowClass" height="100%" :data="dataList" border size="mini"  v-loading="loading">
        <el-table-column type="index" label="序号" align="center" width="50"></el-table-column>
        <el-table-column prop="ages" align="center" show-overflow-tooltip label="年龄组（岁）" ></el-table-column>
        <el-table-column prop="countsnan" align="center" show-overflow-tooltip label="男性人数"></el-table-column>
        <el-table-column prop="countsnv" align="center" show-overflow-tooltip label="女性人数" ></el-table-column>
        <el-table-column prop="nan" align="center" show-overflow-tooltip label="男性比例（%）"></el-table-column>
        <el-table-column prop="nv" align="center" show-overflow-tooltip label="女性比例（%）" ></el-table-column>
        <el-table-column prop="hej" align="center" show-overflow-tooltip label="合计" ></el-table-column>
      </el-table>
<!--	  <vxe-pager-->
<!--	    background-->
<!--	    size="small"-->
<!--	    :current-page="tablePage.currentPage"-->
<!--	    :page-size="tablePage.pageSize"-->
<!--	    :total="tablePage.total"-->
<!--	    :page-sizes="[10, 20, 100, 1000, {label: '全量数据', value: 1000000}]"-->
<!--	    :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"-->
<!--	    @page-change="currentChangeHandle">-->
<!--	  </vxe-pager>-->
    </div>
  </div>
</template>

<script>
import GridSelect from '@/components/gridSelect/index.vue'

export default {
  components: {GridSelect},
  data () {
    return {
      tcbList: [],
      daterange: '',
      searchForm: {
        beginTime: '',
        endTime: '',
        tjType: '',
        tjState: '',
        isCom: '',
        com: '',
        comBatch: ''
      },
      dataListSelections: [],
      loading: false,
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 9999999
      }
    }
  },
  methods: {
    exportData () {
      let filename = ''
      if (this.searchForm.beginTime && this.searchForm.endTime) {
        filename = this.searchForm.beginTime + '至' + this.searchForm.endTime + '体检人数统计'
      }
      this.$http({
        url: `/record/tjRecord/tjNumberExport`,
        method: 'get',
        params: {
          current: this.tablePage.currentPage,
          size: this.tablePage.pageSize,
          ...this.searchForm,
          filename
        },
        responseType: 'blob'
      }).then(({ data }) => {
        this.$utils.downloadExcel(data, filename)
        // this.dataList = data
        // this.loading = false
      })
    },
    rowClass ({row, column, rowIndex, columnIndex}) {
      if (rowIndex === this.dataList.length - 1) {
        return 'table-row-last'
      }
    },
    init () {
      this.daterange = [this.moment().startOf('month').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
      this.refreshList()
    },
    getValue (data) {
      this.searchForm.com = data.id
      this.$http({
        url: '/company/companyBatch/list?comId=' + data.id + '&size=-1',
        method: 'get'
      }).then(({data}) => {
        this.tcbList = data.records
      })
    },
    // 获取数据列表
    refreshList () {
      console.log(this.daterange)
      this.loading = true
      this.searchForm.beginTime = this.daterange.length ? this.daterange[0] : ''
      this.searchForm.endTime = this.daterange.length ? this.daterange[1] : ''
      this.$http({
        url: `/record/tjRecord/personNumStatistics`,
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
<style lang="scss" scoped>
.pages {
  width: 100%;
  height: 100%;
  background-color: #fff;
  padding: 16px;
  overflow: auto;
}
::v-deep .el-table .table-row-last {
  color: red;
  display: table-row;
  position: sticky;
  bottom:0;
  width: 100%;
  td{
    border: 1px solid #EBEEF5;
  }
}
</style>