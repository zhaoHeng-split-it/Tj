<!-- 中医体质辨识 -->
<template>
  <div class="content">
    <el-form :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
      <!-- 搜索框-->
      <el-form-item label="编号:" prop="recordId">
        <el-input size="mini" v-model="searchForm.recordId" placeholder="请输入体检编号" clearable></el-input>
      </el-form-item>
      <el-form-item label="姓名:" prop="realName">
        <el-input size="mini" v-model="searchForm.realName" placeholder="请输入体检编号" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button class="custom-button" @click="refreshList()" size="mini">查询</el-button>
        <el-button @click="resetSearch()" size="mini">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 单位信息列表 -->
    <div class="contain border-primary">
      <el-row>
        <el-button class="custom-button" size="small"  @click="add()">新建</el-button>
        <span class="pull-right">
          <el-button type="default" size="small" icon="el-icon-refresh" @click="refreshList"> </el-button>
        </span>
      </el-row>
      <el-table  height="calc( 100% - 56px - 36px)" :data="dataList" border size="medium" @selection-change="selectionChangeHandle" @sort-change="sortChangeHandle" v-loading="loading" class="table">
        <el-table-column type="selection" header-align="center" align="center" width="50"> </el-table-column>
        <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
        <el-table-column prop="realName" align="center" show-overflow-tooltip label="姓名">
          <template slot-scope="scope">
            <el-link type="primary" :underline="false" v-if="hasPermission('groupInspection:groupInspection:edit')" @click="edit(scope.row.id)">{{ scope.row.realName }}</el-link>
            <el-link type="primary" :underline="false" v-else-if="hasPermission('groupInspection:groupInspection:view')" @click="view(scope.row.id)">{{ scope.row.realName }}</el-link>
            <span v-else>{{ scope.row.realName }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="id" label="编号" align="center"> </el-table-column>
        <el-table-column prop="sex" label="性别" align="center"> </el-table-column>
        <el-table-column prop="birthDay" label="出生日期" align="center"> </el-table-column>
        <el-table-column prop="contactTel" label="联系电话" align="center"> </el-table-column>
        <el-table-column prop="physical" label="体质" align="center"> </el-table-column>
        <el-table-column prop="updateDate" label="检查时间" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column header-align="center" align="center" fixed="right" width="200" label="操作">
          <template slot-scope="scope">
            <el-button type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看</el-button>
            <el-button type="text" icon="el-icon-edit" size="small" @click="edit(scope.row.id)">修改</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle" :current-page="pageNo" :page-sizes="[10, 20, 50, 100]" :page-size="pageSize" :total="total" background layout="->,total, prev, pager, next, sizes, jumper"> </el-pagination>
    </div>
    <!-- 弹窗, 新增 / 修改 -->
    <ChineseMedicineConstitutionForm ref="chineseMedicineConstitutionForm" @refreshDataList="refreshList"></ChineseMedicineConstitutionForm>
  </div>
</template>

<script>
import ChineseMedicineConstitutionForm from './ChineseMedicineConstitutionForm'
import chineseMedicineConstitutionService from '@/api/chineseMedicineConstitution/chineseMedicineConstitutionService'
export default {
  data () {
    return {
      searchForm: {
        recordId: '',
        realName: ''
      },
      dataList: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      orders: [{ column: 'create_date', asc: false }],
      dataListSelections: [],
      loading: false
    }
  },
  components: {
    ChineseMedicineConstitutionForm
  },
  created () {
    this.refreshList()
  },
  activated () {
    this.refreshList()
  },
  methods: {
    // 获取数据列表
    refreshList () {
      this.loading = true
      chineseMedicineConstitutionService.list({
        'current': this.pageNo,
        'size': this.pageSize,
        'orders': this.orders,
        ...this.searchForm
      }).then(({ data }) => {
        // if (data && data.success) {
        this.dataList = data.records
        this.total = data.total
        this.loading = false
        // }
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
      this.$refs.chineseMedicineConstitutionForm.init('add', '')
    },
    // 修改
    edit (id) {
      id =
        id ||
        this.dataListSelections.map((item) => {
          return item.id
        })[0]
      this.$refs.chineseMedicineConstitutionForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.chineseMedicineConstitutionForm.init('view', id)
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
        chineseMedicineConstitutionService.delete(ids).then(({ data }) => {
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
  .table {
    margin: 16px 0
  }
}
.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}
</style>
