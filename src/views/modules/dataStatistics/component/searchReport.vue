<!-- 体检人员管理 -->
<template>
  <div class="pages">
    <!-- 条件按查询 -->
    <div class="search">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="检查医生" prop="workersId">
          <GridSelect
              size="mini"
              ref="gridSelect"
              title="选择检查医生"
              placeholder="选择检查医生"
              labelName = 'workerName'
              labelValue = 'id'
              :value = "searchForm.workersId"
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
        <el-form-item label="体检类型" prop="tjType">
          <el-select v-model="searchForm.tjType" placeholder="请选择" clearable>
            <el-option
                v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')"
                :key="item.value"
                :label="item.label"
                :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="年龄范围" prop="ageRange">
          <el-input style="width: 60px;" v-model="searchForm.minAge"></el-input>~
          <el-input style="width: 60px;" v-model="searchForm.maxAge"></el-input>
        </el-form-item>
        <!--        <el-form-item label="年龄" prop="ageRange">-->
        <!--          <el-select v-model="searchForm.ageRange" placeholder="请选择" clearable>-->
        <!--            <el-option-->
        <!--              v-for="item in $dictUtils.getDictList('age_range')"-->
        <!--              :key="item.value"-->
        <!--              :label="item.label"-->
        <!--              :value="item.value">-->
        <!--            </el-option>-->
        <!--          </el-select>-->
        <!--        </el-form-item>-->
        <el-form-item label="创建日期">
          <el-date-picker
              style="width: 240px;"
              v-model="daterange"
              type="daterange"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="体检日期">
          <el-date-picker
              style="width: 240px;"
              v-model="tjDate"
              type="daterange"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="体检套餐" prop="packageId">
          <GridSelect
              size="mini"
              title="选择体检套餐"
              placeholder="请选择体检套餐"
              labelName = 'packageName'
              labelValue = 'id'
              :value = "searchForm.packageId"
              :limit="1"
              @getValue='getPackageValue'
              :columns="[
                    {
                      prop: 'packageName',
                      label: '套餐名称'
                    },
                    {
                      prop: 'sex',
                      label: '性别',
                      dictName: 'DICT_SEX'
                    },
                     {
                      prop: 'type',
                      label: '类型',
                      dictName: 'DICT_TYPE'
                    }
                    ]"
              :searchs="[
                     {
                      prop: 'packageName',
                      label: '套餐名称'
                    }
                    ]"
              dataListUrl="/combo/tjPackage/list"
              queryEntityUrl="/combo/tjPackage/queryById">
          </GridSelect>
        </el-form-item>
        <el-form-item label="组合项目" prop="itemGroupId">
          <GridSelect
              size="mini"
              title="选择体检组合项目"
              placeholder="请选择体检组合项目"
              labelName = 'groupName'
              labelValue = 'id'
              :value = "searchForm.itemGroupId"
              :limit="1"
              @getValue='getItemGroupValue'
              :columns="[
                    {
                      prop: 'groupName',
                      label: '组合名称'
                    },
                    {
                      prop: 'dept.deptName',
                      label: '所属科室'
                    }
                    ]"
              :searchs="[
                     {
                      prop: 'groupName',
                      label: '组合名称'
                    }
                    ]"
              dataListUrl="/item/itemGroup/list"
              queryEntityUrl="/item/itemGroup/queryById">
          </GridSelect>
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
        <el-form-item label="体检分类" prop="isCom">
          <el-select clearable v-model="searchForm.isCom" placeholder="请选择">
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
              size="mini"
              @getValue='getComIdValue'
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
              dataListUrl="/company/company/findList?delFlag=0"
              queryEntityUrl="/company/company/queryById">
          </GridSelect>
        </el-form-item>
          <el-form-item v-if="searchForm.isCom === '1'" label="批次名称" prop="comBatchId">
            <el-select clearable v-model="searchForm.comBatchId" placeholder="请选择" @change="getGroupList">
              <el-option v-for="item in tcbList" :label="item.batchName" :value="item.id" :key="item.id"/>
            </el-select>
          </el-form-item>
        <el-form-item v-if="searchForm.isCom === '1'" label="分组" prop="comGroupId">
          <el-select clearable size="mini" v-model="searchForm.comGroupId" placeholder="请选择"
          >
            <el-option
                v-for="item in groupList"
                :key="item.id"
                :label="item.groupName"
                :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="searchForm.isCom === '1'" label="部门" prop="comDeptId">
          <el-select
              clearable
              size="mini"
              v-model="searchForm.comDeptId"
              placeholder="请选择"
          >
            <el-option
                v-for="item in deptList"
                :key="item.id"
                :label="item.deptName"
                :value="item.id"
            >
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
    <div class="table" style="height: calc(100% - 130px)">
      <el-table height="100%" :data="dataList" border size="mini"  v-loading="loading">
        <el-table-column fixed="left" type="index" label="序号" align="center" width="50"></el-table-column>
        <el-table-column prop="recordId" align="center" show-overflow-tooltip label="体检编号" ></el-table-column>
        <el-table-column prop="archiveId" align="center" show-overflow-tooltip label="档案编号" ></el-table-column>
        <el-table-column prop="realName" align="center" show-overflow-tooltip label="姓名" ></el-table-column>
        <el-table-column prop="idCard" align="center" show-overflow-tooltip label="身份证号" ></el-table-column>
        <el-table-column prop="gender" align="center" show-overflow-tooltip label="性别"></el-table-column>
        <el-table-column prop="age" align="center" show-overflow-tooltip label="年龄"></el-table-column>
        <el-table-column prop="phone" align="center" show-overflow-tooltip label="电话" ></el-table-column>
        <el-table-column prop="tjDate" align="center" show-overflow-tooltip label="体检日期" ></el-table-column>
        <el-table-column prop="tjType" align="center" show-overflow-tooltip label="体检类型" ></el-table-column>
        <el-table-column prop="comName" align="center" show-overflow-tooltip label="单位" ></el-table-column>
        <el-table-column prop="comBatchName" align="center" show-overflow-tooltip label="批次" ></el-table-column>
        <el-table-column prop="comGroupName" align="center" show-overflow-tooltip label="分组" ></el-table-column>
        <el-table-column prop="comDeptName" align="center" show-overflow-tooltip label="部门" ></el-table-column>
        <el-table-column prop="amountReceivable" align="center" show-overflow-tooltip label="应收金额" ></el-table-column>
        <el-table-column prop="totalCost" align="center" show-overflow-tooltip label="体检费用" ></el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import GridSelect from '@/components/gridSelect/index.vue'
import {downloadExcel} from "@/utils";

export default {
  components: {GridSelect},
  data () {
    return {
      groupList: [],
      deptList: [],
      tcbList: [],
      daterange: [],
      tjDate: [],
      searchForm: {
        workersId: '',
        tjType: '',
        beginDate: '',
        endDate: '',
        tjBeginDate: '',
        tjEndDate: '',
        // ageRange: '',
        packageId: '',
        itemGroupId: '',
        deptId: '',
        comId: '',
        comBatchId: '',
        isCom: '',
        comGroupId: '',
        comDeptId: '',
        minAge: '',
        maxAge: ''
      },
      loading: false,
      dataList: []
    }
  },
  activated () {
  },
  methods: {
    exportData () {
      let filename = ''
      if (this.searchForm.beginDate && this.searchForm.endDate) {
        filename = this.searchForm.beginDate + '至' + this.searchForm.endDate + '体检数据'
      }
      if (this.searchForm.tjBeginDate && this.searchForm.tjEndDate) {
        filename = this.searchForm.tjBeginDate + '至' + this.searchForm.tjEndDate + '体检数据'
      }
      this.$http({
        url: `/query/export`,
        method: 'get',
        params: {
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
    getComIdValue (data) {
      this.searchForm.comId = data.id
      this.tcbList = []
      this.searchForm.comBatchId = ''
      this.$http({
        url: '/company/companyBatch/list?comId=' + data.id + '&size=-1',
        method: 'get'
      }).then(({data}) => {
        this.tcbList = data.records
      })
      this.getDeptList()
    },
    // 获取分组列表
    getGroupList () {
      this.groupList = []
      this.searchForm.comGroupId = ''
      this.$http({
        url: `/company/companyGroup/list`,
        method: 'get',
        params: {
          size: -1,
          comBatchId: this.searchForm.comBatchId
        }
      }).then(({ data }) => {
        this.groupList = data.records
      })
    },
    // 获取部门列表
    getDeptList () {
      this.deptList = []
      this.searchForm.comDeptId = ''
      this.$http({
        url: `/company/companyDept/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.searchForm.comId
        }
      }).then(({ data }) => {
        this.deptList = data.records
      })
    },
    getDeptValue (data) {
      this.searchForm.deptId = data.id
    },
    getItemGroupValue (data) {
      this.searchForm.itemGroupId = data.id
    },
    getPackageValue (data) {
      this.searchForm.packageId = data.id
    },
    getValue (data) {
      this.searchForm.workersId = data.id
    },
    init () {
      this.resetDate()
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.searchForm.beginDate = this.daterange.length ? this.daterange[0] : ''
      this.searchForm.endDate = this.daterange.length ? this.daterange[1] : ''
      this.searchForm.tjBeginDate = this.tjDate.length ? this.tjDate[0] : ''
      this.searchForm.tjEndDate = this.tjDate.length ? this.tjDate[1] : ''
      this.$http({
        url: `/query/statisticalQuery`,
        method: 'post',
        data: {
          ...this.searchForm
        }
      }).then(({ data }) => {
        this.dataList = data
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
      this.resetDate()
      this.refreshList()
    },
    resetDate () {
      this.tjDate = [this.moment().subtract(1, 'month').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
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