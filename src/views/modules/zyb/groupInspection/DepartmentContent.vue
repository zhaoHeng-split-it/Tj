<!-- 部门登记 -->
<template>
  <div>
    <div class="table-cell border-primary">
      <!-- 条件查询 -->
      <div class="search border-primary">
        <div class="search--add">
          <span>部门： </span>
          <el-button size="small" class="custom-button" @click="add">新建部门</el-button>
        </div>
        <div class="search-input">
          <el-input size="mini" clearable v-model="searchForm.deptName" placeholder="请输入部门名称">
            <el-button slot="append" size="mini" icon="el-icon-search" class="custom-button" @click="refreshList"></el-button>
          </el-input>
        </div>
      </div>
      <el-table max-height="550" :data="dataList" border size="mini" @selection-change="selectionChangeHandle" v-loading="loading" class="table">
        <el-table-column type="selection" header-align="center" align="center" width="50"> </el-table-column>
        <el-table-column type="index" label="序号" align="center" width="50"></el-table-column>
        <!-- <el-table-column prop="comId" align="center" show-overflow-tooltip label="单位名称"></el-table-column> -->
        <el-table-column prop="deptName" label="部门名称" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="dispOrder" label="显示顺序" align="center"></el-table-column>
        <el-table-column prop="createDate" label="创建时间" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="updateDate" label="修改时间" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column header-align="center" align="center" fixed="right" width="230" label="操作">
          <template slot-scope="scope">
            <el-button type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看</el-button>
            <el-button type="text" icon="el-icon-edit" size="small" @click="edit(scope.row.id)">修改</el-button>
            <el-button type="text" icon="el-icon-delete" size="small" @click="del(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle" :current-page="pageNo" :page-sizes="[10, 20, 50, 100]" :page-size="pageSize" :total="total" background layout="->, total, prev, pager, next, sizes, jumper"> </el-pagination>
    </div>
    <!-- 提示信息 -->
    <div class="notice border-primary">
      <p>操作说明</p>
      <p>第一步: 左侧点击选择单位(选择新建部门单位)</p>
      <p>第二步: 点击新建部门(填写自定义部门名称)</p>
      <p>第三步: 点击保存部门(保存单位部门信息)</p>
    </div>
    <DepartmentForm ref="departmentForm"  @refreshDataList="refreshList"></DepartmentForm>
  </div>
</template>

<script>
import DepartmentForm from './DepartmentForm'
import departmentService from '@/api/groupInspection/departmentService'
export default {
  data () {
    return {
      searchForm: {
        deptName: ''
      },
      dataList: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      dataListSelections: [],
      loading: false
    }
  },
  components: {
    DepartmentForm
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
  activated () {
    this.$bus.$on('TRANSFERUNIT', async (data) => {
      Object.assign(this.searchForm, data)
      this.refreshList()
    })
  },
  watch: {},
  methods: {
    // 获取数据列表
    refreshList () {
      this.loading = true
      departmentService.list({
        'current': this.pageNo,
        'size': this.pageSize,
        ...this.searchForm
      }
      ).then(({ data }) => {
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
    // 新增
    add () {
      this.$refs.departmentForm.init('add', '', this.searchForm.comId)
    },
    // 修改
    edit (id) {
      id =
        id ||
        this.dataListSelections.map((item) => {
          return item.id
        })[0]
      this.$refs.departmentForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.departmentForm.init('view', id)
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
        departmentService.delete(ids).then(({ data }) => {
          // if (data && data.success) {
          this.$message.success(data)
          this.refreshList()
          // }
          this.loading = false
        })
      })
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    }
  },
  deactivated () {
    this.$bus.$off('TRANSFERUNIT')
  }
}
</script>
<style lang="less" scoped>

.table-cell {
  margin: 16px;
  display: inline-block;
  background-color: #fff;
  width: calc(100% - 32px - 2px);
  padding: 16px;
  .search {
    height: 48px;
    padding: 0 16px;
    margin-bottom: 16px;
    background-color: #EEF3FF;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .search--add {
      &>span {
        color: #548AFF;
        font-size: 14px;
      }
    }
  }
  .el-table {
    margin-bottom: 10px;
  }
}
.notice {
  // height: calc(168px - 16px * 2);
  margin: 0 16px 16px;
  padding: 16px 16px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #EEF3FF;
  p {
    color: #868686;
    font-size: 14px;
    font-family: Source Han Sans CN;
    margin: 0;
    margin-bottom: 16px;
  }
}
.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}
.sort-click {
  cursor: pointer;
  padding: 0 10px;
}
</style>