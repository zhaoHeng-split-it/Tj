<!-- 体检人员管理 -->
<template>
  <div class="pages">
    <!-- 条件按查询 -->
    <div class="search">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="体检时间/收费时间">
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
        <el-form-item label="科室名称" prop="deptName">
          <el-input v-model="searchForm.deptName" placeholder="请输入科室名称" clearable></el-input>
        </el-form-item>
        <el-form-item label="项目名称" prop="groupName">
          <el-input v-model="searchForm.groupName" placeholder="请输入项目名称" clearable></el-input>
        </el-form-item>
        <el-form-item label="体检分类" prop="isCom">
          <el-select v-model="searchForm.isCom" placeholder="请选择">
            <el-option label="个人" value="0"/>
            <el-option label="单位" value="1"/>
          </el-select>
        </el-form-item>
        <el-form-item v-if="searchForm.isCom === '1'" label="体检单位" prop="comId">
          <GridSelect
            title="选择体检单位"
            placeholder="请选择体检单位"
            labelName = 'name'
            labelValue = 'id'
            :value = "searchForm.comId"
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
        <el-form-item v-if="searchForm.isCom === '1'" label="批次号" prop="tcbId">
          <el-select v-model="searchForm.tcbId" placeholder="请选择">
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
        <el-form-item label="付款状态" prop="payState">
          <el-select v-model="searchForm.payState" placeholder="请选择">
            <el-option label="未付款" value="0"/>
            <el-option label="已付款" value="1"/>
          </el-select>
        </el-form-item>
        <el-form-item label="支付方式" prop="payType">
          <el-select v-model="searchForm.payType" placeholder="请选择">
            <el-option label="工费" value="0"/>
            <el-option label="自费" value="1"/>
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
      <el-table height="100%" :data="dataList" border size="mini"  v-loading="loading">
        <el-table-column fixed="left" type="index" label="序号" align="center" width="50"></el-table-column>
        <el-table-column prop="deptName" align="center" show-overflow-tooltip label="科室名称" ></el-table-column>
        <el-table-column prop="groupName" align="center" show-overflow-tooltip label="项目名称"></el-table-column>
        <el-table-column prop="amountReceivable" align="center" show-overflow-tooltip label="原价" ></el-table-column>
        <el-table-column prop="discount" align="center" show-overflow-tooltip label="折扣"></el-table-column>
        <el-table-column prop="amountActual" align="center" show-overflow-tooltip label="现价" ></el-table-column>
        <el-table-column prop="counts" align="center" show-overflow-tooltip label="体检人数" ></el-table-column>
        <el-table-column prop="costPrice" align="center" show-overflow-tooltip label="应收金额" ></el-table-column>
        <el-table-column prop="tjCost" align="center" show-overflow-tooltip label="实收金额" ></el-table-column>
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
</template>

<script>
import GridSelect from '@/components/gridSelect/index.vue'

export default {
  components: {GridSelect},
  data () {
    return {
      tcbList: [],
      daterange: '',
      daterange1: '',
      searchForm: {
        startTjDate: '',
        endTjDate: '',
        startPayDate: '',
        endPayDate: '',
        deptName: '',
        groupName: '',
        isCom: '',
        comId: '',
        tcbId: '',
        tjType: '',
        payState: ''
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
  activated () {
  },
  methods: {
    exportData () {
      let filename = ''
      if (this.searchForm.startTjDate && this.searchForm.endTjDate) {
        filename = this.searchForm.startTjDate + '至' + this.searchForm.endTjDate + '项目费用统计'
      }
      if (this.searchForm.startPayDate && this.searchForm.endPayDate) {
        filename = this.searchForm.startPayDate + '至' + this.searchForm.endPayDate + '项目费用统计'
      }
      this.$http({
        url: `/statistical/cost/export`,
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
    getValue (data) {
      this.searchForm.comId = data.id
      this.$http({
        url: '/company/companyBatch/list?comId=' + data.id + '&size=-1',
        method: 'get'
      }).then(({data}) => {
        this.tcbList = data.records
      })
    },
    init () {
		this.daterange = [this.moment().startOf('month').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
		this.daterange1 = [this.moment().startOf('month').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      console.log(this.daterange)
      this.loading = true 
      this.searchForm.startTjDate = this.daterange.length ? this.daterange[0] : ''
      this.searchForm.endTjDate = this.daterange.length ? this.daterange[1] : ''
      this.searchForm.startPayDate = this.daterange1.length ? this.daterange[0] : ''
      this.searchForm.endPayDate = this.daterange1.length ? this.daterange[1] : ''
      this.$http({
        url: `/statistical/cost/groupCostList`,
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