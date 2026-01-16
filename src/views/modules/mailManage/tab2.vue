<!-- 报告打印 -->
<template>
    <div class="pages">
        <div class="search border-primary">
            <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm"
                     @keyup.enter.native="refreshList()" @submit.native.prevent>
                <el-form-item prop="recordId">
                    <el-input size="small" v-model="searchForm.recordId" placeholder="体检编号" clearable></el-input>
                </el-form-item>
                <el-form-item prop="receiveMan">
                    <el-input size="small" v-model="searchForm.receiveMan" placeholder="姓名" clearable></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="refreshList()" size="mini">查询</el-button>
                    <el-button @click="resetSearch()" size="mini">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <!-- 表格统计 -->
        <div class="table">
            <el-table ref="tableData" height="calc(100% - 50px)" :data="dataList" border size="mini" @selection-change="selectionChangeHandle" v-loading="loading">
<!--                <el-table-column fixed="left" type="selection" header-align="center" align="center" width="50"> </el-table-column>-->
                <el-table-column fixed="left" type="index" label="序号" align="center" width="50"></el-table-column>
                <el-table-column prop="recordId" align="center" show-overflow-tooltip label="体检号" width="100"></el-table-column>
                <el-table-column prop="receiveMan" label="姓名" align="center" show-overflow-tooltip width="120"> </el-table-column>
                <el-table-column prop="mobile" label="手机号" align="center" width="120"> </el-table-column>
                <el-table-column prop="sendType" label="发送类型" align="center" show-overflow-tooltip width="120">
                  <template slot-scope="scope">
                    <span>{{scope.row.sendType === '0' ? '短信' : '邮件'}}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="sendMan.workerName" label="发送人" align="center" width="120"> </el-table-column>
                <el-table-column prop="createDate" label="发送时间" align="center" show-overflow-tooltip width="150"> </el-table-column>
                <el-table-column prop="smsSendContent" label="发送内容" align="center" show-overflow-tooltip> </el-table-column>
                <el-table-column prop="sendState" label="发送状态" align="center" show-overflow-tooltip width="120">
                    <template slot-scope="scope">
                      <span>
                          <el-tag v-if="scope.row.sendState == '0'" type="danger"> {{ $dictUtils.getDictLabel('sms_send_status', scope.row.sendState, '-') }}</el-tag>
                          <el-tag v-else > {{scope.row.sendState}}--{{ $dictUtils.getDictLabel('sms_send_status', scope.row.sendState, '-') }}</el-tag>
                      </span>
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
    </div>
</template>
<script>
export default {
  data () {
    return {
      templateId: '',
      selectDataIds: '',
      loading: false,
      dataList: [],
      dataListSelections: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      searchForm: {
        receiveMan: '',
        recordId: ''
      },
      sendType: ''
    }
  },
  components: {
  },
  computed: {
  },
  watch: {},
  mounted () {
    this.refreshList()
  },
  methods: {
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
    getSendTypeText (sendType) {
      console.log(sendType)
      if (sendType === 0) {
        return '短信'
      } else if (sendType === 1) {
        return '邮件'
      }
      return ''
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.$http({
        url: `/smssend/smsSend/list`,
        method: 'get',
        params: {
          'current': this.pageNo,
          'size': this.pageSize,
          ...this.searchForm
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
.mark_darkgoldenrod{
  color: darkgoldenrod !important;
}
</style>