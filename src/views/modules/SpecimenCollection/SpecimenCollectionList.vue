<!-- 中医体质辨识 -->
<template>
  <div class="content">
    <el-form style="height: 86px;" :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
      <!-- 搜索框-->
      <el-form-item label="体检号:" prop="recordId">
        <el-input style="width: 100px;" size="mini" v-model="searchForm.recordId" placeholder="体检号" clearable></el-input>
      </el-form-item>
      <el-form-item label="档案号:" prop="archive.id">
        <el-input style="width: 100px;" size="mini" v-model="searchForm.archive.id" placeholder="档案号" clearable></el-input>
      </el-form-item>
      <el-form-item label="姓名:" prop="realName">
        <el-input style="width: 100px;" size="mini" v-model="searchForm.realName" placeholder="姓名" clearable></el-input>
      </el-form-item>
      <el-form-item prop="sex" label="性别:">
        <el-select
          style="width: 100px;"
          clearable
          size="mini"
          v-model="searchForm.sex"
          placeholder="请选择"
        >
          <el-option
            v-for="item in $dictUtils.getDictList('DICT_SEX')"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="isCom" label="分类:">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.isCom"
          placeholder="请选择"
          style="width: 100px"
        >
          <el-option label="个人体检" value="0"></el-option>
          <el-option label="单位体检" value="1"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="tjType" label="体检类型:">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.tjType"
          placeholder="请选择"
          style="width: 120px"
        >
          <el-option
            v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="tjState" label="录入状态:">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.tjState"
          placeholder="请选择"
          style="width: 100px"
        >
          <el-option label="预登记" value="0"></el-option>
          <el-option label="未录入" value="2"></el-option>
          <el-option label="录入中" value="3"></el-option>
          <el-option label="录入结束" value="4"></el-option>
          <el-option label="弃检" value="5"></el-option>
          <el-option label="延检" value="6"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="caiJiState" label="采集状态:">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.caiJiState"
          placeholder="请选择"
          style="width: 100px"
        >
          <el-option label="未采集" value="0"></el-option>
          <el-option label="已采集" value="1"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="tjTime" label="体检时间:">
        <el-date-picker
          style="width: 210px;"
          v-model="tjTime"
          size="mini"
          unlink-panels
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          type="daterange"
          value-format="yyyy-MM-dd"
        ></el-date-picker>
      </el-form-item>
      <el-form-item
        label="单位:"
        prop="com.id"
      >
        <GridSelectZH
          style="width: 160px;margin-top: 6px;"
          :limit="1"
          size="mini"
          title="选择单位"
          labelName="name"
          labelValue="id"
          :value="searchForm.com.id"
          @getValue="getValue"
          placeholder="单位名称"
          :columns="[
            {
              prop: 'name',
              label: '单位名称'
            },
            {
              prop: 'code',
              label: '单位编码'
            },
            {
              prop: 'comNum',
              label: '团体编号'
            },
            {
              prop: 'name',
              label: '联系人'
            },
            {
              prop: 'contactTel',
              label: '联系电话'
            },
            {
              prop: 'createDate',
              label: '创建时间'
            },
          ]"
          :searchs="[
            {
              prop: 'name',
              label: '单位名称',
            },
          ]"
          dataListUrl="/company/company/list"
          queryEntityUrl="/company/company/queryById"
        ></GridSelectZH>
      </el-form-item>
      <el-form-item prop="comDept.id" label="部门:">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.comDept.id"
          placeholder="请选择"
          style="width: 180px"
        >
          <el-option
            v-for="item in depList"
            :key="item.id"
            :label="item.deptName"
            :value="item.id"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="comBatch.id" label="批次:">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.comBatch.id"
          placeholder="请选择"
          style="width: 100px"
        >
          <el-option
            v-for="item in batchList"
            :key="item.value"
            :label="item.batchName"
            :value="item.id"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="comGroup.id" label="分组:">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.comGroup.id"
          placeholder="请选择"
          style="width: 100px"
        >
          <el-option
            v-for="item in groupList"
            :key="item.value"
            :label="item.groupName"
            :value="item.id"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <!-- <el-form-item prop="deptId" label="科室:">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.deptId"
          placeholder="请选择"
          style="width: 100px"
        >
          <el-option
            v-for="item in classList"
            :key="item.id"
            :label="item.deptName"
            :value="item.id"
          >
          </el-option>
        </el-select>
      </el-form-item> -->
      <el-form-item>
        <el-button class="custom-button" @click="refreshList()" size="mini">查询</el-button>
        <el-button @click="resetSearch()" size="mini">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 单位信息列表 -->
    <div class="contain border-primary">
      <el-row>
<!--        <el-button class="custom-button" size="small"  @click="add()">新建</el-button>-->
        <span class="pull-right">
          <el-button type="default" size="small" icon="el-icon-refresh" @click="refreshList"> </el-button>
        </span>
      </el-row>
      <el-table  height="calc( 100% - 56px - 36px)" :data="dataList" border size="medium" @selection-change="selectionChangeHandle" @sort-change="sortChangeHandle" v-loading="loading" class="table">
        <el-table-column type="selection" header-align="center" align="center" width="50"> </el-table-column>
        <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
        <el-table-column prop="id" align="center" min-width="110px" show-overflow-tooltip label="体检号"></el-table-column>
        <el-table-column prop="archive.id" label="档案号" align="center" min-width="120px" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="tjState" label="录入状态" align="center" min-width="80px" show-overflow-tooltip>
          <template slot-scope="scope">
            {{ scope.row.tjState === '0' ? '预登记' : scope.row.tjState === '2' ? '未录入' : scope.row.tjState === '3' ? '录入中' : scope.row.tjState === '4' ? '录入结束' : scope.row.tjState === '5' ? '弃检' : scope.row.tjState === '4' ? '延检' : '-'}}
          </template>
        </el-table-column>
        <el-table-column prop="tjType" label="体检类型" align="center" min-width="110px" show-overflow-tooltip>
          <template slot-scope="scope">
            {{ $dictUtils.getDictLabel('DICT_TJ_TYPE', scope.row.tjType, '-') }}
          </template>
        </el-table-column>
        <el-table-column prop="age" label="年龄" align="center" width="60px" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="archive.realName" label="姓名" align="center" width="80px" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="archive.sex" label="性别" align="center" min-width="60px" show-overflow-tooltip>
          <template slot-scope="scope">
            {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.archive.sex, '-') }}
          </template>
        </el-table-column>
        <el-table-column prop="tjDate" label="体检日期" align="center" min-width="110px" show-overflow-tooltip>
          <template slot-scope="scope">
            {{ scope.row.tjDate ? scope.row.tjDate.slice(0, 10) : ''}}
          </template>
        </el-table-column>
        <el-table-column prop="caiJiState" label="采集状态" align="center" width="140px" show-overflow-tooltip>
          <template slot-scope="scope">
            <el-select style="width: 100%" v-model="scope.row.caiJiState" @change="changeState(scope.row, scope.row.caiJiState)" placeholder="采集状态" size="small">
              <el-option label="未采集" value="0"></el-option>
              <el-option label="已采集" value="1"></el-option>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column prop="remarks" label="备注" align="center"> </el-table-column>
        <el-table-column prop="com.name" label="单位" align="center" width="100"> </el-table-column>
        <el-table-column prop="comDept.deptName" label="单位部门" align="center" width="100"> </el-table-column>
        <el-table-column prop="comBatch.batchName" label="批次" align="center" width="100"> </el-table-column>
        <el-table-column prop="comGroup.groupName" label="单位分组" align="center" width="100"> </el-table-column>
        <el-table-column header-align="center" align="center" fixed="right" width="100" label="操作">
          <template slot-scope="scope">
            <el-button :disabled="scope.row.caiJiState === '1'" type="text" icon="el-icon-view" size="small" @click="gather(scope.row.id)">采集</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination @size-change="sizeChangeHandle"
                     @current-change="currentChangeHandle"
                     :current-page="pageNo"
                     :page-sizes="[10, 10, 20, 50, 100]"
                     :page-size="pageSize" :total="total" background layout="->,total, prev, pager, next, sizes, jumper"> </el-pagination>
    </div>
    <!-- 弹窗, 新增 / 修改 -->
    <SpecimenCollectionForm ref="specimenCollectionForm" @refreshDataList="refreshList"></SpecimenCollectionForm>
  </div>
</template>

<script>
import GridSelectZH from '@/components/gridSelectZH'
import SpecimenCollectionForm from './SpecimenCollectionForm'
import specimenCollectionService from '@/api/specimenCollection/specimenCollectionService'
import occupationalDiseaseService from '@/api/occupationalDisease/occupationalDiseaseService'
export default {
  data () {
    return {
      tjTime: [], // 体检时间
      searchForm: {
        recordId: '', // 体检号
        archive: {
          id: '' // 档案号
        },
        realName: '', // 姓名
        sex: '', // 性别
        isCom: '', // 分类
        tjType: this.$route.query.tj_type, // 体检类型
        tjState: '', // 录入状态
        caiJiState: '', // 采集状态
        // beginTjDate: '', // 开始检查日期
        // endTjDate: '', // 结束检查日期
        com: {
          id: ''  // 单位
        },
        comDept: {
          id: ''  // 部门
        },
        comBatch: {
          id: ''  // 批次
        },
        comGroup: {
          id: ''  // 分组
        }
        // deptId: '' //科室
      },
      depList: [], // 部门数据
      batchList: [], // 批次数据
      groupList: [], // 分组数据
      classList: [], // 科室数据
      dataList: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      // orders: [{ column: 'create_date', asc: false }],
      dataListSelections: [],
      loading: false
    }
  },
  components: {
    GridSelectZH,
    SpecimenCollectionForm
  },
  created () {
    this.refreshList()
  },
  activated () {
    this.refreshList()
  },
  watch: {
    // 先选单位，才有部门和批次；
    'searchForm.com.id': {
      handler: function (value) {
        this.getDepData(value)
        this.getBatchData(value)
      }
    },
    'searchForm.comDept.id': { // 分组需要部门id和批次id
      handler: function (value) {
        this.getGroupData()
      }
    },
    'searchForm.comBatch.id': {
      handler: function (value) {
        this.getGroupData()
      }
    }
  },
  methods: {
    // 获取数据列表
    refreshList () {
      this.loading = true
      specimenCollectionService.list({
        'current': this.pageNo,
        'size': this.pageSize,
        ...this.searchForm,
        beginTjDate: this.tjTime &&
          this.tjTime.length !== 0
          ? this.tjTime[0] + ' 00:00:00'
          : '',
        endTjDate: this.tjTime &&
          this.tjTime.length !== 0
          ? this.tjTime[1] + ' 23:59:59'
          : ''
      }).then(({ data }) => {
        this.dataList = data.records
        this.total = data.total
        this.loading = false
      })
    },
    // 选择单位
    getValue (e) {
      this.searchForm.com.id = e.id
    },
    // 获取“部门”数据
    getDepData (id) {
      this.loading = true
      occupationalDiseaseService.depList({
        'comId': id
      }).then(({ data }) => {
        this.depList = data.records
        this.loading = false
      })
    },
    // 获取“批次”数据
    getBatchData (id) {
      this.loading = true
      occupationalDiseaseService.batchList({
        'comId': id
      }).then(({ data }) => {
        this.batchList = data.records
        this.loading = false
      })
    },
    // 获取“分组”数据
    getGroupData () {
      this.loading = true
      occupationalDiseaseService.groupList({
        // 'comDeptId': this.searchForm.comDeptId,
        'comBatchId': this.searchForm.comBatch.id
      }).then(({ data }) => {
        this.groupList = data.records
        this.loading = false
      })
    },
    // 获取“科室”数据
    getClassData () {
      this.loading = true
      occupationalDiseaseService.classList().then(({ data }) => {
        this.classList = data.records
        this.loading = false
      })
    },
    // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageNo = 1
      this.refreshList()
    },
    // 当前页
    currentChangeHandle (val) {
      this.pageNo = val
      this.refreshList()
    },
    // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val
    },
    // 排序
    sortChangeHandle (obj) {
      if (obj.order === 'ascending') {
        this.orderBy = obj.prop + ' asc'
      } else if (obj.order === 'descending') {
        this.orderBy = obj.prop + ' desc'
      } else {
        this.orderBy = ''
      }
      this.refreshList()
    },
    // 新增
    add () {
      this.$refs.specimenCollectionForm.init('add', '')
    },
    // 采集
    gather (id) {
      this.$refs.specimenCollectionForm.init('gather', id)
    },
    // 改变采集状态
    changeState (row, status) {
      this.loading = true
      specimenCollectionService.updateCaijiStatus({
        recordId: row.id,
        status: status
      }).then(({data}) => {
        this.$message.success(data)
        this.refreshList()
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    // 修改
    edit (id) {
      id =
        id ||
        this.dataListSelections.map((item) => {
          return item.id
        })[0]
      this.$refs.specimenCollectionForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.specimenCollectionForm.init('view', id)
    },
    // 删除
    del (id) {
      let ids =
        id ||
        this.dataListSelections
          .map((item) => {
            return item.id
          })
          .join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        specimenCollectionService.delete(ids).then(({ data }) => {
          // if (data && data.success) {
          this.$message.success(data)
          this.refreshList()
          // }
          this.loading = false
        })
      })
    },
    resetSearch () {
      this.tjTime = []
      this.$refs.searchForm.resetFields()
      this.refreshList()
      this.depList = [] // 部门数据
      this.batchList = [] // 批次数据
      this.groupList = [] // 分组数据
    }
  }
}
</script>
<style lang="less" scoped>
.content {
  padding: 16px 16px 32px;
  height: 100%;
  background-color: #F8FAFF;
}
.query-form {
  height: 56px;
  padding-top: 0px;
  background-color: transparent;
  padding-left: 5px;
}
.contain {
  background-color: #fff;
  width: calc(100% - 2px);
  height: calc(100% - 56px);
  padding: 16px;
  // overflow: auto;
  .pull-right {
    float: right;
  }
  .table.el-table--scrollable-y { // 有滚动条时会多出现一个类名
    margin: 16px 0;
    ::v-deep .el-table__fixed-right {
      right: 16px !important; //其right为17，挡住了边框线，减1px
    }
  }
  .table {
    margin: 16px 0;
    ::v-deep .el-table__fixed-right {
      right: 0px !important; // 固定了right，会影响没有滚动条时的样式，所以设置其right为0
    }
  }
}
.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}
.el-form-item{
  margin-bottom: 0px;
}
</style>
