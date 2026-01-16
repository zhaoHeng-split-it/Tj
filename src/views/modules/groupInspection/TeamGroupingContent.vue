<!-- 团检分组 -->
<template>
  <div>
    <!-- 条件查询 -->
    <el-form :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
      <!-- 搜索框-->
      <el-form-item label="批次:" prop="comBatchId">
        <el-select size="mini" v-model="searchForm.comBatchId" placeholder="请选择批次" clearable>
          <el-option v-for="item in batchList" :key="item.id" :label="item.batchName" :value="item.id"> </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="分组名称:" prop="groupName">
        <el-input clearable size="mini" v-model="searchForm.groupName" placeholder="请输入分组名称"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button  class="custom-button" @click="refreshList()" size="mini">查询</el-button>
        <el-button @click="resetSearch()" size="mini">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 列表 -->
    <div class="table-cell border-primary">
      <!-- 操作按钮 -->
      <div class="search border-primary">
        <div class="search--add">
          <span>体检批次登记： </span>
          <el-button size="small" class="custom-button" @click="add()">新建分组</el-button>
          <el-button :disabled="dataListSelections.length == '0'" size="small" class="custom-button" @click="edit()">编辑分组</el-button>
          <!-- <el-popover
              style="margin-left: 12px"
              placement="right"
              trigger="click">
              <el-button-group>
                <el-button type="primary">操作1</el-button>
                <el-button type="primary">操作2</el-button>
              </el-button-group>
              <el-button slot="reference" type="info" size="small">更多操作</el-button>
            </el-popover> -->
        </div>
      </div>
      <div class="table-content">
        <el-table max-height="550" :data="dataList" border size="mini" @selection-change="selectionChangeHandle" v-loading="loading" class="table">
          <el-table-column type="selection" header-align="center" align="center" width="50"> </el-table-column>
          <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
          <el-table-column prop="groupName" align="center" show-overflow-tooltip label="分组名称"> </el-table-column>
          <el-table-column prop="comName" label="单位名称" align="center" show-overflow-tooltip> </el-table-column>
          <el-table-column prop="batchName" label="批次名称" align="center" show-overflow-tooltip> </el-table-column>
          <el-table-column prop="deptName" label="部门名称" align="center" show-overflow-tooltip> </el-table-column>
          <el-table-column prop="tjType" label="体检类型" align="center" show-overflow-tooltip>
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_TJ_TYPE', scope.row.tjType, '-') }}
            </template>
          </el-table-column>
          <el-table-column prop="sex" label="分组性别" align="center">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '不限制') }}
            </template>
          </el-table-column>
          <el-table-column prop="isRestrictAge" label="限制年龄" align="center">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('yes_no', scope.row.isRestrictAge, '不限制') }}
            </template>
          </el-table-column>
          <el-table-column label="年龄限制（岁）" align="center" width="120">
            <template slot-scope="scope">
              <div v-if="!(scope.row.ageHigh && scope.row.ageLow)">不限制</div>
              <div v-else>
                {{ scope.row.ageLow }}
                ~
                {{ scope.row.ageHigh }}
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="maritalStatus" label="婚姻状况" align="center">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_MARITAL_STATUS', scope.row.maritalStatus, '不限制') }}
            </template>
          </el-table-column>
          <el-table-column prop="createDate" label="创建时间" align="center" show-overflow-tooltip> </el-table-column>
          <el-table-column header-align="center" align="center" fixed="right" width="200" label="操作">
            <template slot-scope="scope">
              <el-button type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看</el-button>
              <el-button type="text" icon="el-icon-edit" size="small" @click="edit(scope.row)">修改</el-button>
              <el-button type="text" icon="el-icon-delete" size="small" @click="del(scope.row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle" :current-page="pageNo" :page-sizes="[10, 20, 50, 100]" :page-size="pageSize" :total="total" background layout="->, total, prev, pager, next, sizes, jumper"> </el-pagination>
      </div>
    </div>
    <!-- 提示信息 -->
    <div class="notice border-primary">
      <p>操作说明</p>
      <p>第一步: 左侧点击选择单位（选择新建分组单位）</p>
      <p>第二步: 点击新建分组（填写自定义分组名称）</p>
      <p>第三步: 点击选择单位名称（单位名称，默认显示）</p>
      <p>第四步: 点击选择批次名称（选择批次名称）</p>
      <p>第五步: 点击选择分组优先级（选择创建的分组优先级情况）</p>
      <p>第六步: 点击套餐选择此分组的体检套餐（选择套餐适用于该分组人员）</p>
      <p>第七步: 点击单项组合添加套餐外体检项目（选择体检项目适用于该分组人员）</p>
      <p>第八步: 点击保存分组（保存分组信息）</p>
    </div>
    <TeamGroupingForm ref="teamGroupingForm" @refreshDataList="refreshList1"> </TeamGroupingForm>
  </div>
</template>

<script>
import TeamGroupingForm from './TeamGroupingForm'
import teamGroupingService from '@/api/groupInspection/teamGroupingService'

export default {
  data () {
    return {
      searchForm: {
        comBatchId: '',
        groupName: ''
      },
      dataList: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      dataListSelections: [],
      loading: false,
      batchList: [],
      comId: ''
    }
  },
  components: {
    TeamGroupingForm
  },
  computed: {
    unitSidebarStatus: {
      get () {
        return this.$store.state.common.unitSidebarStatus
      },
      set (val) {
        this.$store.commit('common/UPDATE_UNITSIDEBAR', val)
      }
    }
  },
  watch: {},
  activated () {
    this.$bus.$on('TRANSFERUNIT', async (data) => {
      this.comId = data.comId
      await this.getBatchList()
      this.searchForm.comBatchId = ''
      this.dataList = []
      // this.refreshList()
    })
  },
  methods: {
    // 获取批次列表
    async getBatchList () {
      let { data } = await this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.comId
        }
      })
      this.batchList = data.records
      // this.searchForm.comBatchId = data.records[0] && data.records[0].id
    },
    refreshList1 (comBatchId) {
      this.searchForm.comBatchId = comBatchId
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      if (!this.searchForm.comBatchId) {
        return this.$message.warning('请先选择批次')
      }
      this.loading = true
      teamGroupingService
        .list({
          current: this.pageNo,
          size: this.pageSize,
          ...this.searchForm
        })
        .then(({ data }) => {
          this.dataList = data.records
          this.total = data.total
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
      this.$refs.teamGroupingForm.init('add', '', this.comId)
    },
    // 修改
    edit (row) {
      row =
        row ||
        this.dataListSelections.map((item) => {
          return item
        })[0]
      this.$refs.teamGroupingForm.init('edit', row.id, row.comId)
    },
    // 查看
    view (id) {
      this.$refs.teamGroupingForm.init('view', id)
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
        teamGroupingService.delete(ids).then(({ data }) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      })
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.dataList = []
      this.getBatchList()
      // this.refreshList()
    }
  },
  deactivated () {
    this.$bus.$off('TRANSFERUNIT')
  }
}
</script>
<style lang="less" scoped>
.query-form {
  height: 56px;
  padding-top: 0px;
  background-color: transparent;
  padding-left: 5px;
}
.table-cell {
  margin-bottom: 16px;
  border-radius: 4px;
  display: inline-block;
  background-color: #fff;
  width: 100%;
  padding: 16px;
  .search {
    height: 48px;
    padding: 0 16px;
    margin-bottom: 16px;
    background-color: #eef3ff;
    line-height: 46px;
    .search--add {
      & > span {
        color: #548aff;
        font-size: 14px;
      }
    }
  }
  .table-content {
    width: 100%;
    .el-table {
      margin-bottom: 10px;
    }
  }
}
.notice {
  // height: calc(358px - 16px * 2);
  margin-bottom: 16px;
  padding: 16px 16px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #eef3ff;
  p {
    color: #868686;
    font-size: 14px;
    font-family: Source Han Sans CN;
    margin: 0;
    margin-bottom: 16px;
  }
}

.custom-button {
  background-color: #548aff !important;
  color: #fff !important;
}
</style>
