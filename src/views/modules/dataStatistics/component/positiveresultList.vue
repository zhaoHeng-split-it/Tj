<!-- 体检人员管理 -->
<template>
  <div class="pages">
    <!-- 条件按查询 -->
    <div class="search">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="体检结束时问">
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
		
		<el-form-item label="体检类型" prop="isCom">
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
    
        <el-form-item label="性别" prop="sex">
          <el-select v-model="searchForm.sex" placeholder="请选择">
            <el-option label="女" value="0"/>
            <el-option label="男" value="1"/>
          </el-select>
        </el-form-item>
		<!-- <el-form-item label="疾病名称" prop="diseaseName">
		  <el-input v-model="searchForm.diseaseName" placeholder="请输入疾病名称" clearable></el-input>
		</el-form-item> -->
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
        <el-table-column prop="recordId" align="center" show-overflow-tooltip label="体检编号" width="120"></el-table-column>
        <el-table-column prop="archiveId" align="center" show-overflow-tooltip label="档案编号" width="120"></el-table-column>
        <el-table-column prop="realName" align="center" show-overflow-tooltip label="姓名" width="120"></el-table-column>
        <el-table-column prop="sex" align="center" show-overflow-tooltip label="性别" width="100"></el-table-column>
        <el-table-column prop="age" align="center" show-overflow-tooltip label="年龄" width="100"></el-table-column>
        <el-table-column prop="contactTel" align="center" show-overflow-tooltip label="电话" width="180"></el-table-column>
		 <!-- <el-table-column prop="idcard" align="center" show-overflow-tooltip label="身份证号" width="120"></el-table-column> -->
		  <!-- <el-table-column prop="tjdate" align="center" show-overflow-tooltip label="体检日期" width="120"></el-table-column> -->
        <el-table-column prop="isyangvalue" align="center" show-overflow-tooltip label="阳性项目结果" ></el-table-column>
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
      daterange: [],
      searchForm: {
        beginTime: '',
        endTime: '',
        isCom: '',
        comId: '',
        tcbId: '',
        tjType: '',
        sex: ''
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
      if (this.searchForm.beginTime && this.searchForm.endTime) {
        filename = this.searchForm.beginTime + '至' + this.searchForm.endTime + '阳性项目结果统计'
      }
      this.$http({
        url: `/statistical/positive/export`,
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
      this.resetDate()
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.searchForm.beginTime = this.daterange.length ? this.daterange[0] : ''
      this.searchForm.endTime = this.daterange.length ? this.daterange[1] : ''
      console.log(this.searchForm.startSummaryDate, this.searchForm.endSummaryDate)
      this.$http({
        url: `/statistical/positive/positiveInfoList`,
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
      this.daterange = []
      this.dialogVisible = false
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    resetDate () {
      this.daterange = [this.moment().subtract(1, 'month').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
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