<!-- 体检人员管理 -->
<template>
  <div class="pages">
    <!-- 条件按查询 -->
    <div class="search">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="体检结束时问">
          <el-date-picker
            style="width: 240px;"
            v-model="searchForm.date"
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
        <el-form-item label="科室" prop="deptId">
          <GridSelect
              title="选择体检科室"
              placeholder="请选择体检科室"
              labelName = 'deptName'
              labelValue = 'id'
              :value = "searchForm.deptId"
              :limit="1"
              size="mini"
              @getValue='getDeptValue'
              :columns="[
                    {
                      prop: 'deptName',
                      label: '科室名称'
                    },
                    {
                      prop: 'deptCode',
                      label: '编号'
                    }
                    ]"
              :searchs="[
                     {
                      prop: 'deptName',
                      label: '科室名称'
                    }
                    ]"
              dataListUrl="/departmentmanagement/tjDept/list"
              queryEntityUrl="/departmentmanagement/tjDept/queryById">
          </GridSelect>
        </el-form-item>
		<el-form-item label="疾病名称" prop="diseaseName">
		  <el-input v-model="searchForm.diseaseName" placeholder="请输入疾病名称" clearable></el-input>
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
        <el-table-column prop="deptname" align="center" show-overflow-tooltip label="科室" ></el-table-column>
        <el-table-column prop="diseasename" align="center" show-overflow-tooltip label="疾病名称" ></el-table-column>
		<!-- 合计 -->
        <el-table-column label="发病人数" align="center">
          <el-table-column prop="sickcount" align="center" show-overflow-tooltip label="合计"></el-table-column>
          <el-table-column prop="sickcountnan" align="center" show-overflow-tooltip label="男生"></el-table-column>
          <el-table-column prop="sickcountnv" align="center" show-overflow-tooltip label="女生"></el-table-column>
        </el-table-column>

        <!-- 29岁以下 -->
        <el-table-column label="29岁以下" align="center">
          <el-table-column prop="thirtynan" align="center" show-overflow-tooltip label="男生"></el-table-column>
          <el-table-column prop="thirtynv" align="center" show-overflow-tooltip label="女生"></el-table-column>
        </el-table-column>
		  <!-- 30-45 -->
        <el-table-column label="30-45岁" align="center">
          <el-table-column prop="fortynan" align="center" show-overflow-tooltip label="男生"></el-table-column>
          <el-table-column prop="fortynv" align="center" show-overflow-tooltip label="女生" ></el-table-column>
        </el-table-column>
		<!-- 46-50 -->
        <el-table-column label="46-50岁" align="center">
          <el-table-column prop="fiftynan" align="center" show-overflow-tooltip label="男生"></el-table-column>
          <el-table-column prop="fiftynv" align="center" show-overflow-tooltip label="女生" ></el-table-column>
        </el-table-column>
		<!-- 51-60 -->
        <el-table-column label="51-60岁" align="center">
          <el-table-column prop="sixtynan" align="center" show-overflow-tooltip label="男生"></el-table-column>
          <el-table-column prop="sixtynv" align="center" show-overflow-tooltip label="女生" ></el-table-column>
        </el-table-column>
		<!-- 61-70 -->
        <el-table-column label="61-70岁" align="center">
          <el-table-column prop="seventynan" align="center" show-overflow-tooltip label="男生"></el-table-column>
          <el-table-column prop="seventynv" align="center" show-overflow-tooltip label="女生" ></el-table-column>
        </el-table-column>
		<!-- 71-80 -->
        <el-table-column label="71-80岁" align="center">
          <el-table-column prop="eightnan" align="center" show-overflow-tooltip label="男生"></el-table-column>
          <el-table-column prop="eightnv" align="center" show-overflow-tooltip label="女生" ></el-table-column>
        </el-table-column>

		<!-- 80以上 -->
        <el-table-column label="80以上" align="center">
          <el-table-column prop="greaternan" align="center" show-overflow-tooltip label="男生"></el-table-column>
          <el-table-column prop="greaternv" align="center" show-overflow-tooltip label="女生" ></el-table-column>
        </el-table-column>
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
	 <personInfoList ref="personInfoList"></personInfoList>
  </div>
</template>

<script>
import GridSelect from '@/components/gridSelect/index.vue'
import personInfoList from './personInfoList'
export default {
  components: {GridSelect, personInfoList},
  data () {
    return {
      tcbList: [],
      searchForm: {
        startSummaryDate: '',
        endSummaryDate: '',
        isCom: '',
        comId: '',
        tcbId: '',
        date: [],
        tjType: '',
        sex: '',
        deptId: '',
        diseaseName: ''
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
      let searchForm = this.lodash.omit(this.searchForm, ['date', 'startSummaryDate', 'endSummaryDate'])
      this.$http({
        url: `/statistical/spread/spreadInfoList`,
        method: 'get',
        params: {
          'current': this.tablePage.currentPage,
          'size': this.tablePage.pageSize,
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
    // 疾病统计人员明细
    detail (row) {
      this.$refs.personInfoList.init(row.diseaseid, this.searchForm)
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
    },
    getDeptValue (data) {
      this.searchForm.deptId = data.id
    },
    resetDate () {
      this.searchForm.date = [this.moment().subtract(1, 'month').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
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