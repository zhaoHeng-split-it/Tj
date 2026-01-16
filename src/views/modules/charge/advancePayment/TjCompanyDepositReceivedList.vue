<template>
    <div class="page" style="height: 100%">
      <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
            <!-- 搜索框-->
         <el-form-item prop="feeType">
                  <el-select v-model="searchForm.feeType" placeholder="费用类型" size="small" style="width: 100%;">
                    <el-option
                      v-for="item in $dictUtils.getDictList('fee_type')"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value">
                    </el-option>
                  </el-select>
         </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
            <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
          </el-form-item>
      </el-form>
     <div class="bg-white top" style="height: calc(100% - 80px)">
        <div style="height: calc(100% - 80px)">
        <vxe-table
                border="full" auto-resize resizable height="auto" :loading="loading" size="small" ref="table"
                show-header-overflow highlight-hover-row :menu-config="{}" :print-config="{}"
                :import-config="{}"
                :export-config="{}" @sort-change="sortChangeHandle" :sort-config="{ remote: true }"
                :data="dataList"
                :checkbox-config="{}" header-align="center" align="center">
            <vxe-column type="seq" width="40"></vxe-column>
<!--            <vxe-column type="checkbox"  width="40px"></vxe-column>-->
      <vxe-column
        field="company.name"
        title="单位名称">
            <template slot-scope="scope">
<!--              <el-link  type="primary" :underline="false" v-if="hasPermission('company:tjCompanyDepositReceived:edit')" @click="edit(scope.row.id)">{{scope.row.company && scope.row.company.name}}</el-link>-->
<!--              <el-link  type="primary" :underline="false" v-else-if="hasPermission('company:tjCompanyDepositReceived:view')"  @click="view(scope.row.id)">{{scope.row.company &&  scope.row.company.name}}</el-link>-->
              <span>{{scope.row.company && scope.row.company.name}}</span>
            </template>
      </vxe-column>
    <vxe-column
        field="feeType"
        title="费用类型">
        <template slot-scope="scope">
              {{ $dictUtils.getDictLabel("fee_type", scope.row.feeType, '-') }}
        </template>
      </vxe-column>
      <vxe-column
          field="advancesReceived"
          title="金额（元）">
      </vxe-column>
      <vxe-column
        field="createUser.name"
        title="收费人">
            <template slot-scope="scope">
                {{scope.row.createUser && scope.row.createUser.workerName}}
            </template>
      </vxe-column>
    <vxe-column
        field="chargeDate"
        title="收费时间">
      </vxe-column>
    <vxe-column
        field="isAccounts"
        title="是否结账">
        <template slot-scope="scope">
              {{ $dictUtils.getDictLabel("yes_no", scope.row.isAccounts, '-') }}
        </template>
      </vxe-column>
    <vxe-column
        field="payType"
        title="支付类型">
        <template slot-scope="scope">
              {{ $dictUtils.getDictLabel("tj_pay_type", scope.row.payType, '-') }}
        </template>
      </vxe-column>
<!--    <vxe-column-->
<!--        field="updateDate"-->
<!--        title="修改时间">-->
<!--      </vxe-column>-->
<!--    <vxe-column-->
<!--        field="personalcostid"-->
<!--        title="个人体检费用记录">-->
<!--      </vxe-column>-->
<!--    <vxe-column-->
<!--        field="updateDate"-->
<!--        title="修改时间">-->
<!--      </vxe-column>-->
<!--    <vxe-column-->
<!--        field="advancesReceived"-->
<!--        title="预付款金额">-->
<!--      </vxe-column>-->
<!--    <vxe-column-->
<!--        field="personalcostid"-->
<!--        title="个人体检费用记录">-->
<!--      </vxe-column>-->
          <vxe-column width="80" title="操作">
            <template slot-scope="scope">
              <el-button
                  v-if="scope.row.feeType !== '0'"
                  type="text"
                  icon="el-icon-view"
                  size="small"
                  @click="printReceipt(scope.row.id)"
              >打印小票</el-button
              >
            </template>
          </vxe-column>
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
<!--    <TjCompanyDepositReceivedForm  ref="tjCompanyDepositReceivedForm" @refreshDataList="refreshList"></TjCompanyDepositReceivedForm>-->
        <CompanyDepositReceivedDetail ref="companyDepositReceivedDetail" />
    </div>
</template>

<script>
  // import TjCompanyDepositReceivedForm from './TjCompanyDepositReceivedForm'
  import CompanyDepositReceivedDetail from './companyDepositReceivedDetail'
  import tjCompanyDepositReceivedService from '@/api/company/tjCompanyDepositReceivedService'
  export default {
    data () {
      return {
        comId: '',
        searchForm: {
          feeType: ''
        },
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
      // TjCompanyDepositReceivedForm
      CompanyDepositReceivedDetail
    },
    activated () {
      // this.refreshList()
    },
    methods: {
      init (id) {
        this.comId = id
        this.refreshList()
      },
      // 获取数据列表
      refreshList () {
        this.loading = true
        tjCompanyDepositReceivedService.list({
          'current': this.tablePage.currentPage,
          'size': this.tablePage.pageSize,
          'orders': this.tablePage.orders,
          ...this.searchForm,
          company: {
            id: this.comId
          }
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
        // this.$refs.tjCompanyDepositReceivedForm.init('add', '')
      },
      // 修改
      edit (id) {
        id = id || this.$refs.tjCompanyDepositReceivedTable.getCheckboxRecords().map(item => {
          return item.id
        })[0]
        this.$refs.tjCompanyDepositReceivedForm.init('edit', id)
      },
      // 查看
      view (id) {
        this.$refs.tjCompanyDepositReceivedForm.init('view', id)
      },
      // 打印小票
      printReceipt (id) {
        this.$refs.companyDepositReceivedDetail.receipt(id)
      },
      // 删除
      del (id) {
        let ids = id || this.$refs.tjCompanyDepositReceivedTable.getCheckboxRecords().map(item => {
          return item.id
        }).join(',')
        this.$confirm(`确定删除所选项吗?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.loading = true
          tjCompanyDepositReceivedService.delete(ids).then(({data}) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
        })
      },
      // 下载模板
      downloadTpl () {
        this.loading = true
        tjCompanyDepositReceivedService.exportTemplate().then(({data}) => {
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
        tjCompanyDepositReceivedService.importExcel(formBody).then(({data}) => {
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
        return tjCompanyDepositReceivedService.exportExcel(params).then(({data}) => {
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

