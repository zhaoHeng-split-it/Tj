<template>
  <div class="page">
    <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
      <!-- 搜索框-->
      <el-form-item prop="cardTransactionNumber">
        <el-input size="small" v-model="searchForm.cardTransactionNumber" placeholder="体检卡交易号" clearable></el-input>
      </el-form-item>
      <el-form-item prop="cardNumber">
        <el-input size="small" v-model="searchForm.cardNumber" placeholder="体检卡卡号" clearable></el-input>
      </el-form-item>
      <el-form-item prop="transactionType">
        <el-select v-model="searchForm.transactionType" placeholder="请选择交易类型" size="small" style="width: 100%;">
          <el-option
              v-for="item in $dictUtils.getDictList('transaction_type')"
              :key="item.value"
              :label="item.label"
              :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="operationTime">
        <el-date-picker
            v-model="searchForm.operationTime"
            type="daterange"
            size="small"
            align="right"
            value-format="yyyy-MM-dd"
            unlink-panels
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item prop="tjNumber">
        <el-input size="small" v-model="searchForm.tjNumber" placeholder="体检编号" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
        <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
      </el-form-item>
    </el-form>

    <div class="bg-white top" :style="{'height': `calc(100% - ${height}px)`}">
      <vxe-toolbar :refresh="{query: refreshList}">
<!--        <template #buttons>-->
<!--          <el-button v-if="hasPermission('cardtransactiondetails:cardTransactionDetails:add')" type="primary" size="small" icon="el-icon-plus" @click="add()">新建</el-button>-->
<!--          <el-button v-if="hasPermission('cardtransactiondetails:cardTransactionDetails:edit')" type="warning" size="small" icon="el-icon-edit-outline" @click="edit()" :disabled="$refs.cardTransactionDetailsTable && $refs.cardTransactionDetailsTable.getCheckboxRecords().length !== 1" plain>修改</el-button>-->
<!--          <el-button v-if="hasPermission('cardtransactiondetails:cardTransactionDetails:del')" type="danger"   size="small" icon="el-icon-delete" @click="del()" :disabled="$refs.cardTransactionDetailsTable && $refs.cardTransactionDetailsTable.getCheckboxRecords().length === 0" plain>删除</el-button>-->
<!--        </template>-->
        <template #tools>
          <vxe-button
              type="default"
              title="下载导入模板"
              v-if="hasPermission('cardtransactiondetails:cardTransactionDetails:import')"
              class="el-icon-document m-r-12"
              @click="downloadTpl()"
              circle
          >
          </vxe-button>
        </template>
      </vxe-toolbar>
      <div style="height: calc(100% - 80px);">
        <vxe-table
            border="full"
            align="center"
            auto-resize
            resizable
            height="auto"
            :loading="loading"
            size="small"
            ref="cardTransactionDetailsTable"
            show-header-overflow
            show-overflow
            highlight-hover-row
            :menu-config="{}"
            :print-config="{}"
            :import-config="{
            importMethod: importMethod,
                types: ['csv', 'xls', 'xlsx'],
                remote: true,
            }"
            :export-config="{
                remote: true,
                filename: `体检卡交易详情数据${moment(new Date()).format(
            		'YYYY-MM-DD'
                )}`,
                sheetName: '体检卡交易详情数据',
                exportMethod: exportMethod,
                types: ['xlsx'],
                modes: ['current', 'selected', 'all'],
            }"
            @sort-change="sortChangeHandle"
            :sort-config="{remote:true}"
            :data="dataList"
            :checkbox-config="{}">
          <vxe-column type="seq" width="40"></vxe-column>
          <!-- <vxe-column type="checkbox"  width="40px"></vxe-column> -->
          <vxe-column
              field="cardTransactionNumber"
              title="体检卡交易号">
            <template slot-scope="scope">
<!--              <el-link  type="primary" :underline="false" v-if="hasPermission('physicalexaminationcard:cardTransactionDetails:edit')" @click="edit(scope.row.id)">{{scope.row.cardTransactionNumber}}</el-link>-->
<!--              <el-link  type="primary" :underline="false" v-else-if="hasPermission('physicalexaminationcard:cardTransactionDetails:view')"  @click="view(scope.row.id)">{{scope.row.cardTransactionNumber}}</el-link>-->
              <span>{{scope.row.cardTransactionNumber}}</span>
            </template>
          </vxe-column>
          <vxe-column
              field="cardNumber"
              title="体检卡卡号">
          </vxe-column>
          <vxe-column
              field="cardholder"
              title="持卡人">
          </vxe-column>
          <vxe-column
              field="transactionType"
              title="交易类型">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel("transaction_type", scope.row.transactionType, '-') }}
            </template>
          </vxe-column>
          <vxe-column
              field="involvedAmount"
              title="涉及金额(元)">
          </vxe-column>
          <vxe-column
              field="cardBalance"
              title="卡余额(元)">
          </vxe-column>
          <vxe-column
              field="collector.workerName"
              title="收费人">
            <template slot-scope="scope">
              {{scope.row.collector && scope.row.collector.workerName}}
            </template>
          </vxe-column>
          <vxe-column
              field="operationTime"
              title="操作时间">
          </vxe-column>
          <vxe-column
              field="tjNumber"
              title="体检编号">
          </vxe-column>
<!--          <vxe-column-->
<!--              fixed="right"-->
<!--              align="center"-->
<!--              width="200"-->
<!--              title="操作">-->
<!--            <template  slot-scope="scope">-->
<!--              <el-button v-if="hasPermission('cardtransactiondetails:cardTransactionDetails:view')" type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看</el-button>-->
<!--              <el-button v-if="hasPermission('cardtransactiondetails:cardTransactionDetails:edit')" type="text" icon="el-icon-edit" size="small" @click="edit(scope.row.id)">修改</el-button>-->
<!--              <el-button v-if="hasPermission('cardtransactiondetails:cardTransactionDetails:del')" type="text"  icon="el-icon-delete" size="small" @click="del(scope.row.id)">删除</el-button>-->
<!--            </template>-->
<!--          </vxe-column>-->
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
    <CardTransactionDetailsForm  ref="cardTransactionDetailsForm" @refreshDataList="refreshList"></CardTransactionDetailsForm>
  </div>
</template>

<script>
import CardTransactionDetailsForm from './CardTransactionDetailsForm'
import cardTransactionDetailsService from '@/api/physicalexaminationcard/cardTransactionDetailsService'
export default {
  data () {
    return {
      searchForm: {
        cardTransactionNumber: '',
        cardNumber: '',
        transactionType: '',
        operationTime: '',
        tjNumber: ''
      },
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: [{ column: 'a.create_date', asc: false }]
      },
      loading: false,
      height: 60,
    }
  },
  components: {
    CardTransactionDetailsForm
  },
  mounted () {
  },
  mounted () {
    // 在 mounted 阶段添加 resize 事件监听器
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy () {
    // 在 beforeDestroy 阶段移除 resize 事件监听器
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    init () {
      this.handleResize()
      this.refreshList()
    },
    handleResize () {
      this.height = this.$refs.searchForm.$el.clientHeight + 10
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      cardTransactionDetailsService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        beginOperationTime: this.searchForm.operationTime[0] &&
        this.searchForm.operationTime[0].length !== 0
            ? this.searchForm.operationTime[0] + ' 00:00:00'
            : '',
        endOperationTime: this.searchForm.operationTime[1] &&
        this.searchForm.operationTime[1].length !== 0
            ? this.searchForm.operationTime[1] + ' 23:59:59'
            : '',
        ...this.lodash.omit(this.searchForm, 'operationTime')
      }).then(({data}) => {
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
      this.$refs.cardTransactionDetailsForm.init('add', '')
    },
    // 修改
    edit (id) {
      id = id || this.$refs.cardTransactionDetailsTable.getCheckboxRecords().map(item => {
        return item.id
      })[0]
      this.$refs.cardTransactionDetailsForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.cardTransactionDetailsForm.init('view', id)
    },
    // 删除
    del (id) {
      let ids = id || this.$refs.cardTransactionDetailsTable.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        cardTransactionDetailsService.delete(ids).then(({data}) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    // 下载模板
    downloadTpl () {
      this.loading = true
      cardTransactionDetailsService.exportTemplate().then(({data}) => {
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
      cardTransactionDetailsService.importExcel(formBody).then(({data}) => {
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
      return cardTransactionDetailsService.exportExcel(params).then(({data}) => {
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
<style scoped>
.page {
  padding: 12px;
  height: 100%;
}
</style>


