<template>
  <div class="pages border-primary">
    <div class="search border-primary">
      <el-form size="mini" :inline="true" class="query-form" ref="searchForm" :model="searchForm"
        @keyup.enter.native="refreshList()" @submit.native.prevent>
        <!-- 搜索框-->
        <el-form-item prop="invoiceCode" label="发票号码">
          <el-input v-model="searchForm.invoiceCode" placeholder="发票号码" clearable></el-input>
        </el-form-item>
        <el-form-item prop="createUser.name" label="开票人">
          <el-input v-model="searchForm.createUser.name" placeholder="开票人" clearable></el-input>
        </el-form-item>
        <el-form-item prop="paymentTitle" label="付费单位(个人)">
          <el-input v-model="searchForm.paymentTitle" placeholder="付费单位(个人)" clearable></el-input>
        </el-form-item>
        <el-form-item prop="createDate" label="日期">
          <el-date-picker v-model="searchForm.createDate" type="daterange" align="right" value-format="yyyy-MM-dd"
            unlink-panels range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" icon="el-icon-search">查询</el-button>
          <el-button @click="resetSearch()" icon="el-icon-refresh-right">重置</el-button>
        </el-form-item>

      </el-form>
    </div>
<!--    <div>-->
<!--      <el-form>-->
<!--      <el-form-item>-->
<!--        <el-button :disabled="dataListSelections.length == 0" type="primary" @click="prints()" icon="el-icon-export">批量打印</el-button>-->
<!--      </el-form-item>-->
<!--      </el-form>-->
<!--    </div>-->
    <div class="table">
      <vxe-table height="100%" border="full" auto-resize resizable :loading="loading" size="small" ref="tjInvoiceTable"
        show-header-overflow show-overflow highlight-hover-row @sort-change="sortChangeHandle"
        :sort-config="{ remote: true }" :data="dataList" :checkbox-config="{}"
        @checkbox-change="handleCheckboxChange" @checkbox-all="handleCheckAll">
        <vxe-column type="seq" width="40"></vxe-column>
        <vxe-column type="checkbox" width="40px"></vxe-column>
<!--        <vxe-column field="itemIdent" title="发票状态">
          <template slot-scope="scope">
            <span v-if="scope.row.itemIdent === '0' || scope.row.itemIdent === '2'">否</span>
            <span v-else-if="scope.row.itemIdent === '1'">是</span>
          </template>
        </vxe-column>-->
        <vxe-column field="costid" title="收费单号">
        </vxe-column>
        <vxe-column field="invoiceCode" title="发票号码">
        </vxe-column>
        <vxe-column field="createUser.name" title="开票人">
          <template slot-scope="scope">
            {{ scope.row.createUser && scope.row.createUser.name }}
          </template>
        </vxe-column>
        <vxe-column field="refId" title="体检号">
        </vxe-column>
        <vxe-column field="paymentTitle" title="付费单位(个人)">
        </vxe-column>
        <vxe-column field="amountInvoice" title="发票金额(元)">
          <template slot-scope="scope">
            <span v-if="scope.row.itemIdent === '2'" style="color: red"> - {{ scope.row.amountInvoice }}元</span>
            <span v-if="scope.row.itemIdent === '0'" style="color: red">{{ scope.row.amountInvoice }}元</span>
            <span v-if="scope.row.itemIdent === '1'">{{ scope.row.amountInvoice }}元</span>
          </template>
        </vxe-column>
        <vxe-column field="invoiceType" title="发票类型">
          <template slot-scope="scope">
            {{ $dictUtils.getDictLabel("tj_pay_type", scope.row.invoiceType, '-') }}
          </template>
        </vxe-column>
        <vxe-column field="createDate" title="开票时间">
        </vxe-column>
        <vxe-column field="printStatus" title="打印状态">
          <template slot-scope="scope">
            <span v-if="scope.row.printStatus === '1'">已打印</span>
            <span v-else>未打印</span>
          </template>
        </vxe-column>
        <vxe-column field="printNum" title="打印次数">
        </vxe-column>
        <vxe-column field="printTime" title="打印时间">
        </vxe-column>
        <vxe-column field="modifyUserId" title="类型">
          <template slot-scope="scope">
            <span v-if="scope.row.itemIdent === '0'" style="color: red">已作废</span>
            <span v-if="scope.row.itemIdent === '2'" style="color: red">已开红票</span>
            <span v-if="scope.row.itemIdent === '1'">已开票</span>
          </template>
        </vxe-column>
        <vxe-column fixed="right" align="center" width="240" title="操作">
          <template slot-scope="scope">
            <el-button type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看</el-button>
            <el-button type="text" icon="el-icon-export" size="small"
                       @click="print(scope.row.costid)">打印</el-button>
          </template>
        </vxe-column>
      </vxe-table>
      <vxe-pager style="background-color: transparent;" background size="small" :current-page="tablePage.currentPage"
        :page-size="tablePage.pageSize" :total="tablePage.total"
        :page-sizes="[10, 20, 100, 1000, { label: '全量数据', value: 1000000 }]"
        :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
        @page-change="currentChangeHandle">
      </vxe-pager>
    </div>
    <!-- 弹窗, 新增 / 修改 -->
    <TjInvoiceForm ref="tjInvoiceForm" @refreshDataList="refreshList"></TjInvoiceForm>
  </div>
</template>

<script>
import TjInvoiceForm from './TjInvoiceForm'
import tjInvoiceService from '@/api/invoice/tjInvoiceService'
import GridSelect from '@/components/gridSelect'

export default {
  data () {
    return {
      searchForm: {
        invoiceCode: '',
        createUser: {
          id: '',
          name: ''
        },
        paymentTitle: '',
        createDate: ''
      },
      dataListSelections: [],
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: [{ column: 'a.create_date', asc: false }]
      },
      loading: false
    }
  },
  components: {
    GridSelect,
    TjInvoiceForm
  },
  activated () {
    // this.refreshList()
  },
  methods: {
    // 打印发票
    // prints () {
    //   let ids = this.dataListSelections.map(item => item.costid).join(',')
    //   console.log(ids)
    //   this.$refs.reportComponent.init({
    //     type: 9,
    //     recordId: ids,
    //     title: '打印发票'
    //   })
    // },
    // 发票打印
    print (id) {
      this.$http({
        url: '/invoice/tjInvoice/updatePrintStatus',
        method: 'post',
        data: {
          id: id
        }
      }).then(() => {
        this.refreshList()
      })
      this.$callReportInit({
        type: 9,
        recordId: id,
        title: '打印发票'
      })
      // this.$refs.reportComponent.init({
      //   type: 9,
      //   recordId: id,
      //   title: '打印发票'
      // })
    },

    // 退费
    exports (id) {
      this.$confirm(`确定进行打印操作吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$http({
          url: '/invoice/tjInvoice/nullifyOrRefund',
          method: 'post',
          data: {
            ids: id
          }
        }).then(({ data }) => {
          this.$message.success(data)
          this.refreshList()
        })
      })
    },
    // 退费
    refund (id) {
      this.$confirm(`确定进行退费操作吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$http({
          url: '/invoice/tjInvoice/nullifyOrRefund',
          method: 'post',
          data: {
            id: id,
            optType: '2'
          }
        }).then(({ data }) => {
          this.$message.success(data)
          this.refreshList()
        })
      })
    },
    // 作废
    nullify (id) {
      this.$confirm(`确定进行作废操作吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$http({
          url: '/invoice/tjInvoice/nullifyOrRefund',
          method: 'post',
          data: {
            id: id,
            optType: '0'
          }
        }).then(({ data }) => {
          this.$message.success(data)
          this.refreshList()
        })
      })
    },
    init () {
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      let beginDate = this.searchForm.createDate[0] ? (this.searchForm.createDate[0] + ' 00:00:00') : ''
      let endDate = this.searchForm.createDate[1] ? (this.searchForm.createDate[1] + ' 23:59:59') : ''
      tjInvoiceService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        beginCreateDate: beginDate,
        endCreateDate: endDate,
        ...this.lodash.omit(this.searchForm, 'createDate')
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
    // 排序
    sortChangeHandle (obj) {
      this.tablePage.orders = []
      if (obj.order != null) {
        this.tablePage.orders = [{ column: obj.column.sortBy || this.$utils.toLine(obj.property), asc: obj.order === 'asc' }]
      } else {
        this.tablePage.orders = [{ column: 'a.create_date', asc: false }]
      }
      this.refreshList()
    },
    // 新增
    add () {
      this.$refs.tjInvoiceForm.init('add', '')
    },
    // 修改
    edit (id) {
      id = id || this.$refs.tjInvoiceTable.getCheckboxRecords().map(item => {
        return item.id
      })[0]
      this.$refs.tjInvoiceForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.tjInvoiceForm.init('view', id)
    },
    // 删除
    del (id) {
      let ids = id || this.$refs.tjInvoiceTable.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        tjInvoiceService.delete(ids).then(({ data }) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    // 下载模板
    downloadTpl () {
      this.loading = true
      tjInvoiceService.exportTemplate().then(({ data }) => {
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
    importMethod ({ file }) {
      // 处理表单
      const formBody = new FormData()
      formBody.append('file', file)
      this.loading = true
      tjInvoiceService.importExcel(formBody).then(({ data }) => {
        this.$message.success({
          dangerouslyUseHTMLString: true,
          message: data
        })
        this.refreshList()
      })
    },
    // 自定义服务端导出
    exportMethod ({ options }) {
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
      return tjInvoiceService.exportExcel(params).then(({ data }) => {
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
    },
    // 多选
    handleCheckboxChange ({ records }) {
      this.dataListSelections = records
    },
    handleCheckAll ({ records }) {
      this.dataListSelections = records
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
    height: calc(100% - 108px);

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
