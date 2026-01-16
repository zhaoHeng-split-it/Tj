<!-- 报告打印 -->
<template>
  <div class="pages">
    <div class="search border-primary">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm"
               @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item prop="realName" label="姓名">
          <el-input size="mini" v-model="searchForm.realName" placeholder="姓名"
                    clearable></el-input>
        </el-form-item>
        <el-form-item prop="record.id" label="体检号">
          <el-input size="mini" v-model="searchForm.record.id" placeholder="体检号"
                    clearable></el-input>
        </el-form-item>
        <el-form-item prop="date" label="回访日期">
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
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="mini">查询</el-button>
          <el-button @click="resetSearch()" size="mini">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格统计 -->
    <div class="table">
      <el-table height="calc(100% - 50px)" :data="dataList" border size="mini" @selection-change="selectionChangeHandle"
                v-loading="loading">
        <el-table-column fixed="left" type="selection" header-align="center" align="center"
                         width="50"></el-table-column>
        <el-table-column fixed="left" type="index" label="序号" align="center" width="50"></el-table-column>
        <el-table-column prop="record.tjDate" align="center" show-overflow-tooltip label="体检日期"
                         width="100"></el-table-column>
        <el-table-column prop="realName" label="姓名" align="center"
                         width="100"></el-table-column>
        <el-table-column prop="record.id" align="center" show-overflow-tooltip label="体检号"
                         width="100"></el-table-column>
        <el-table-column prop="phoneNumber" label="电话" align="center"></el-table-column>
        <el-table-column prop="signValues" align="center" show-overflow-tooltip label="异常项目及结果"></el-table-column>
        <el-table-column prop="notify" align="center" show-overflow-tooltip
                         label="被通知人">
          <template slot-scope="scope">
            {{scope.row.notify === '1' ? '本人' : '直系亲属'}}
          </template>
        </el-table-column>
        <el-table-column prop="followUpDate" align="center" show-overflow-tooltip
                         label="回访日期"></el-table-column>
        <el-table-column prop="followUpText" align="center" show-overflow-tooltip
                         label="回访结果"></el-table-column>
        <el-table-column prop="followUpText" align="center" show-overflow-tooltip
                         label="回访状态">
          <template slot-scope="scope">
            <el-tag v-if="!scope.row.followUpText" type="danger">未回访</el-tag>
            <el-tag v-else type="info">已回访</el-tag>
          </template>
        </el-table-column>
        <el-table-column header-align="center" align="left" fixed="right" width="100" label="操作">
          <template slot-scope="scope">
            <el-button
              v-if="!scope.row.followUpText"
              type="text"
                       icon="el-icon-edit" size="small"
                       @click="visit(scope.row)">回访
            </el-button>
            <el-button
              v-if="scope.row.followUpText"
              type="text"
              icon="el-icon-edit" size="small"
              @click="visit(scope.row)">修改
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        @size-change="sizeChangeHandle"
        @current-change="currentChangeHandle"
        :current-page="pageNo"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        :total="total"
        background
        layout="->, total, prev, pager, next, sizes, jumper">
      </el-pagination>
    </div>
    <visitForm ref="visitForm" @refreshDataList="refreshList"></visitForm>
  </div>
</template>

<script>
import visitForm from './inputForm.vue'
export default {
  data () {
    return {
      reviewCount: '',
      loading: false,
      dataList: [],
      dataListSelections: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      searchForm: {
        realName: '',
        record: {
          id: ''
        },
        date: []
      }
    }
  },
  components: {
    visitForm
  },
  mounted () {
    this.refreshList()
  },
  methods: {
    visit (row) {
      this.$refs.visitForm.init(row)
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
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      let searchForm = this.lodash.omit(this.searchForm, 'date')
      this.$http({
        url: `/item/significant/significantAbnormalReturnVisit/findVisitList`,
        method: 'get',
        params: {
          current: this.pageNo,
          size: this.pageSize,
          ...searchForm,
          beginFollowUpDate: this.searchForm.date && this.searchForm.date[0],
          endFollowUpDate: this.searchForm.date && this.searchForm.date[1]
        }
      }).then(({ data }) => {
        this.dataList = data.records
        this.total = data.total
        this.loading = false
      })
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

  .search {
    padding: 8px 16px;
    background-color: #E6F0FF;
    margin-bottom: 16px;
    max-height: 120px;

    ::v-deep .el-form-item {
      margin-bottom: 5px;

      .el-input__inner {
        width: 140px;
      }

      .id-card {
        .el-input__inner {
          width: 200px;
        }
      }
    }
  }

  .table {
    height: calc(100% - 80px - 30px - 32px);
    margin-bottom: 16px;

    .el-table {
      margin-bottom: 16px;
    }
  }

  .control_btn {
    text-align: center;
    height: 30px;

    .el-button {
      margin-bottom: 10px;
    }
  }
}

.custom-button {
  background-color: #3DD0FF !important;
  color: #fff !important;
}

.mark_red {
  color: red !important;
}

.mark_green {
  color: green !important;
}

.mark_gray {
  color: gray !important;
}

.mark_blue {
  color: blue !important;
}

.mark_crimson {
  color: crimson !important;
}

.mark_darkgoldenrod {
  color: darkgoldenrod !important;
}
</style>