<template>
    <div class="pages border-primary">
<!--        <div  class="search border-primary">-->
<!--            <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm"-->
<!--                     @keyup.enter.native="refreshList()" @submit.native.prevent>-->
<!--            </el-form>-->
<!--        </div>-->
        <div  class="table">
            <vxe-toolbar :refresh="{query: refreshList}">
                <template #buttons>
                    <el-button type="primary" size="small"
                               icon="el-icon-plus" @click="add()">申请发票号段
                    </el-button>
                </template>
            </vxe-toolbar>
            <div style="height: calc(100% - 90px);">
                <vxe-table
                        border="full"
                        auto-resize
                        resizable
                        height="100%"
                        :loading="loading"
                        size="small"
                        ref="tjInvoiceBiTable"
                        show-header-overflow
                        show-overflow
                        highlight-hover-row
                        :menu-config="{}"
                        :print-config="{}"
                        @sort-change="sortChangeHandle"
                        :sort-config="{remote:true}"
                        :data="dataList"
                        :checkbox-config="{}">
                    <vxe-column type="seq" width="40"></vxe-column>
                    <vxe-column type="checkbox" width="40px"></vxe-column>
                    <vxe-column
                            field="user.name"
                            title="用户名">
                        <template slot-scope="scope">
                            {{ scope.row.user && scope.row.user.name }}
                        </template>
                    </vxe-column>
                    <vxe-column
                            field="startNo"
                            title="票号起始号">
                    </vxe-column>
                    <vxe-column
                            field="endNo"
                            title="票号结束号">
                    </vxe-column>
                    <vxe-column
                            field="currentNum"
                            title="当前发票号">
                    </vxe-column>
                    <vxe-column
                            field="increasingValue"
                            title="递增值">
                    </vxe-column>
                    <vxe-column
                            field="createDate"
                            title="创建时间">
                    </vxe-column>
                    <vxe-column
                            field="iscanuse"
                            title="是否可用">
                        <template slot-scope="scope">
                            {{$dictUtils.getDictLabel('yes_no', scope.row.iscanuse, '-') }}
                        </template>
                    </vxe-column>
                    <!--      <vxe-column-->
                    <!--        fixed="right"-->
                    <!--        align="center"-->
                    <!--        width="200"-->
                    <!--        title="操作">-->
                    <!--        <template  slot-scope="scope">-->
                    <!--          <el-button v-if="hasPermission('invoice:tjInvoiceBi:view')" type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看</el-button>-->
                    <!--          <el-button v-if="hasPermission('invoice:tjInvoiceBi:edit')" type="text" icon="el-icon-edit" size="small" @click="edit(scope.row.id)">修改</el-button>-->
                    <!--          <el-button v-if="hasPermission('invoice:tjInvoiceBi:del')" type="text"  icon="el-icon-delete" size="small" @click="del(scope.row.id)">删除</el-button>-->
                    <!--        </template>-->
                    <!--      </vxe-column>-->
                </vxe-table>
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
        <!-- 弹窗, 新增 / 修改 -->
        <TjInvoiceBiForm ref="tjInvoiceBiForm" @refreshDataList="refreshList"></TjInvoiceBiForm>
    </div>
</template>

<script>
import TjInvoiceBiForm from './TjInvoiceBiForm'
import tjInvoiceBiService from '@/api/invoice/tjInvoiceBiService'

export default {
  data () {
    return {
      searchForm: {},
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: [{column: 'a.create_date', asc: false}]
      },
      loading: false
    }
  },
  components: {
    TjInvoiceBiForm
  },
  activated () {
    this.refreshList()
  },
  methods: {
    // 获取数据列表
    refreshList () {
      this.loading = true
      tjInvoiceBiService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        ...this.searchForm
      }).then(({data}) => {
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      })
    },
    // 当前页
    currentChangeHandle ({currentPage, pageSize}) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
    // 排序
    sortChangeHandle (obj) {
      this.tablePage.orders = []
      if (obj.order != null) {
        this.tablePage.orders = [{
          column: obj.column.sortBy || this.$utils.toLine(obj.property),
          asc: obj.order === 'asc'
        }]
      } else {
        this.tablePage.orders = [{column: 'a.create_date', asc: false}]
      }
      this.refreshList()
    },
    // 新增
    add () {
      this.$refs.tjInvoiceBiForm.init('add', '')
    },
    // 修改
    edit (id) {
      id = id || this.$refs.tjInvoiceBiTable.getCheckboxRecords().map(item => {
        return item.id
      })[0]
      this.$refs.tjInvoiceBiForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.tjInvoiceBiForm.init('view', id)
    },
    // 删除
    del (id) {
      let ids = id || this.$refs.tjInvoiceBiTable.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        tjInvoiceBiService.delete(ids).then(({data}) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    // 下载模板
    downloadTpl () {
      this.loading = true
      tjInvoiceBiService.exportTemplate().then(({data}) => {
        // 将二进制流文件写入excel表，以下为重要步骤
        this.$utils.downloadExcel(data, '请假表单导入模板')
        this.loading = false
      }).catch(function (err) {
        this.loading = false
        if (err.response) {
          console.log(err.response)
        }
      })
    },
    // 自定义服务端导入
    importMethod ({file}) {
      // 处理表单
      const formBody = new FormData()
      formBody.append('file', file)
      this.loading = true
      tjInvoiceBiService.importExcel(formBody).then(({data}) => {
        this.$message.success({
          dangerouslyUseHTMLString: true,
          message: data
        })
        this.refreshList()
      })
    },
    // 自定义服务端导出
    exportMethod ({options}) {
      // 传给服务端的参数
      const params = {
        current: this.tablePage.currentPage,
        size: this.tablePage.pageSize,
        orders: this.tablePage.orders,
        ...this.searchForm,
        filename: options.filename,
        sheetName: options.sheetName,
        isHeader: options.isHeader,
        original: options.original,
        mode: options.mode,
        selectIds: options.mode === 'selected' ? options.data.map((item) => item.id) : [],
        exportFields: options.columns.map((column) => column.property && column.property.split('.')[0])
      }
      this.loading = true
      return tjInvoiceBiService.exportExcel(params).then(({data}) => {
        // 将二进制流文件写入excel表，以下为重要步骤
        this.$utils.downloadExcel(data, options.filename)
        this.loading = false
      }).catch(function (err) {
        if (err.response) {
          console.log(err.response)
        }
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
.pages {
  height: 100%;
  position: relative;
  background-color: #F8FAFF;
  padding: 16px;
  .search {
    padding: 8px 16px;
    background-color: #E6F0FF;
    margin-bottom: 16px;
    //height: 120px;
    ::v-deep .el-form-item {
      margin-bottom: 5px;
    }
  }
  .table {
    height: 100%;
    .el-table {
      margin-bottom: 16px;
    }
  }
}
.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}
</style>
