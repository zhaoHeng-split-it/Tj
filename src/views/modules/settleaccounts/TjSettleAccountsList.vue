<template>
  <div class="pages border-primary" style="margin: 6px">
    <div class="search border-primary">
      <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm"
        @keyup.enter.native="refreshList()" @submit.native.prevent>
        <!-- 搜索框-->
        <el-form-item prop="createBy.name">
          <el-input size="small" v-model="searchForm.createBy.name" placeholder="收费人" clearable></el-input>
        </el-form-item>
        <el-form-item prop="invoiceNumS">
          <el-input size="small" v-model="searchForm.invoiceNumS" placeholder="发票开始号" clearable></el-input>
        </el-form-item>
        <el-form-item prop="invoiceNumE">
          <el-input size="small" v-model="searchForm.invoiceNumE" placeholder="发票结束号" clearable></el-input>
        </el-form-item>
        <el-form-item prop="accountsDate" label="结账日期">
          <el-date-picker v-model="searchForm.accountsDate" type="daterange" align="right" value-format="yyyy-MM-dd"
            unlink-panels range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
          <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="table">
      <vxe-toolbar :refresh="{query: refreshList}">
        <template #buttons>
          <el-button type="primary" icon="el-icon-document" size="small" @click="settleAccounts(0)">
            结账
          </el-button>
        </template>
      </vxe-toolbar>
      <div style="height: calc(100% - 86px);">
        <vxe-table border="full" align="center" auto-resize resizable height="auto" :loading="loading" size="small"
          ref="tjSettleAccountsTable" show-header-overflow show-overflow highlight-hover-row :menu-config="{}"
          :print-config="{}" @sort-change="sortChangeHandle" :sort-config="{remote:true}" :data="dataList"
          :checkbox-config="{}">
          <vxe-column type="seq" width="40"></vxe-column>
          <!--                    <vxe-column type="checkbox" width="40px"></vxe-column>-->
          <vxe-column field="createBy.name" title="收费人">
            <template slot-scope="scope">
              <el-link type="primary" :underline="false" v-if="hasPermission('settleaccounts:tjSettleAccounts:edit')"
                @click="edit(scope.row.id)">
                {{ scope.row.createBy && scope.row.createBy.name }}
              </el-link>
              <el-link type="primary" :underline="false"
                v-else-if="hasPermission('settleaccounts:tjSettleAccounts:view')" @click="view(scope.row.id)">
                {{ scope.row.createBy && scope.row.createBy.name }}
              </el-link>
              <span v-else>{{ scope.row.createBy && scope.row.createBy.name }}</span>
            </template>
          </vxe-column>
          <vxe-column field="accountsDate" title="结账日期">
          </vxe-column>
          <vxe-column field="accountsDateCancel" title="取消结账日期">
          </vxe-column>
          <vxe-column field="accountsCount" title="实收金额(元)"></vxe-column>
          <vxe-column field="ysfCount" title="收费金额(元)"></vxe-column>
          <vxe-column field="returnsCount" title="退费金额(元)"></vxe-column>
          <vxe-column field="invoiceNumS" title="发票开始号">
          </vxe-column>
          <vxe-column field="invoiceNumE" title="发票结束号">
          </vxe-column>
          <vxe-column field="isPrinted" title="是否打印" show-overflow-tooltip>
            <template slot-scope="scope">
              <span :class="[scope.row.isPrinted === '1' ? 'mark_green' : 'mark_red']">{{ scope.row.isPrinted === '0' ? '未打印' : '已打印'}}</span>
            </template>
          </vxe-column>
          <vxe-column fixed="right" align="center" width="200" title="操作">
            <template slot-scope="scope">
              <el-button v-if="scope.row.accountsDate" type="text" size="small" @click="print(scope.row)">打印</el-button>
              <el-button type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看
              </el-button>
              <el-button type="text" v-if="scope.row.accountsDateCancel == null" icon="el-icon-close" size="small" @click="cancel(scope.row.id)">取消结账
              </el-button>
              <!--          <el-button v-if="hasPermission('settleaccounts:tjSettleAccounts:edit')" type="text" icon="el-icon-edit" size="small" @click="edit(scope.row.id)">修改</el-button>-->
              <!--          <el-button v-if="hasPermission('settleaccounts:tjSettleAccounts:del')" type="text"  icon="el-icon-delete" size="small" @click="del(scope.row.id)">删除</el-button>-->
            </template>
          </vxe-column>
        </vxe-table>
        <vxe-pager background style="background-color: transparent;" size="small" :current-page="tablePage.currentPage"
          :page-size="tablePage.pageSize" :total="tablePage.total"
          :page-sizes="[10, 20, 100, 1000, {label: '全量数据', value: 1000000}]"
          :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
          @page-change="currentChangeHandle">
        </vxe-pager>
      </div>
    </div>
    <el-dialog title="结账" :close-on-click-modal="false" v-dialogDrag width="70%" :visible.sync="visible">
      <el-form :model="settleAccountsForm" size="small" ref="inputForm" class="readonly" disabled label-width="120px">
        <el-row :gutter="15">
          <el-col :span="24">
            <el-divider content-position="left">结账详细信息</el-divider>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结账开始时间">
              <el-input v-model="settleAccountsForm.accountsDateStart"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收款合计(元)">
              <el-input v-model="settleAccountsForm.ysfCount"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="退款合计(元)">
              <el-input v-model="settleAccountsForm.returnsCount"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结账合计(元)">
              <el-input v-model="settleAccountsForm.accountsCount"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发票号【开始】">
              <el-input v-model="settleAccountsForm.invoiceNumS"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发票号【结束】">
              <el-input v-model="settleAccountsForm.invoiceNumE"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发票张数">
              <el-input v-model="settleAccountsForm.invoiceNum"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-divider content-position="left">费用详情</el-divider>
          </el-col>
          <el-col :span="24">
            <vxe-table border="full" auto-resize resizable height="500px" size="small" show-header-overflow show-overflow
              highlight-hover-row :menu-config="{}" :print-config="{}" @sort-change="sortChangeHandle"
              :sort-config="{remote:true}" :data="settleAccountsForm.tableList" :checkbox-config="{}">
              <vxe-column field="type" title="类型">
              </vxe-column>
              <vxe-column field="Xj" title="现金">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '现金')">{{scope.row.Xj}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Pos" title="POS机">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, 'POS机')">{{scope.row.Pos}}</el-link>
                </template>
              </vxe-column>
<!--              <vxe-column field="Sk" title="银行卡">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '银行卡')">{{scope.row.Sk}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Zp" title="电汇">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '电汇')">{{scope.row.Zp}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Zz" title="混合">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '混合')">{{scope.row.Zz}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Alipay" title="支付宝">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '支付宝')">{{scope.row.Alipay}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Wechat" title="微信">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '微信')">{{scope.row.Wechat}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Cartevital" title="医保卡">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '医保卡')">{{scope.row.Cartevital}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Mianfei" title="免费">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '免费')">{{scope.row.Mianfei}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Tongyi" title="团体统一">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '团体统一')">{{scope.row.Tongyi}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Tjk" title="体检卡支付">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '体检卡支付')">{{scope.row.Tjk}}</el-link>
                </template>
              </vxe-column>
              <vxe-column field="Dwysk" title="单位预收款">
                <template slot-scope="scope">
                  <el-link type="primary" :underline="false" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="viewDetail(scope.row, '单位预收款')">{{scope.row.Dwysk}}</el-link>
                </template>
              </vxe-column>-->
            </vxe-table>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button size="small" type="primary" :disabled="settleAccountsForm.accountsCount == 0 && settleAccountsForm.ysfCount == 0
      && settleAccountsForm.returnsCount == 0" @click="submit" v-noMoreClick>确认结账</el-button>
      </span>
    </el-dialog>
    <el-drawer title="费用详情" :visible.sync="detailvisible" size="80%" :withHeader="false" :modal="true"
      class="individualIndex-drawer-previousRecord" :before-close="handleBeforeClose" :destroy-on-close="true"
      append-to-body>
      <div class="height-100 width-100">
        <div class="drawer-header flex justify-between">
          <div class="drawer-header-title">费用详情</div>
          <div class="drawer-header-close" @click="handleClose">
            <i class="el-icon-close"></i>
          </div>
        </div>
        <div class="drawer-content">
          <div class="drawer-content-table">
            <vxe-table border="full"
                       auto-resize
                       resizable
                       height="auto"
                       :loading="detailLoading" size="small"
              ref="table" show-header-overflow show-overflow highlight-hover-row :menu-config="{}" :print-config="{}"
              :import-config="{}" :export-config="{}" :sort-config="{ remote: true }" :data="detailDataList"
              header-align="center" align="center">
              <vxe-column type="seq" width="80" title="序号"></vxe-column>
              <vxe-column field="recordId" min-width="80" title="体检号">
              </vxe-column>
              <vxe-column field="realName" min-width="100" title="姓名">
              </vxe-column>
              <vxe-column field="feeType" min-width="100" title="类型">
              </vxe-column>
              <vxe-column field="payType" min-width="100" title="支付方式">
              </vxe-column>
              <vxe-column field="amountPaid" min-width="80" title="金额（元）">
              </vxe-column>
            </vxe-table>
          </div>
        </div>
        <div class="drawer-footer flex justify-end align-center">
          <div class="drawer-footer-btns">
            <el-button class="btn-style" plain size="small" @click="handleClose()">关闭</el-button>
          </div>
        </div>
      </div>
    </el-drawer>
    <!-- 弹窗, 新增 / 修改 -->
    <TjSettleAccountsForm ref="tjSettleAccountsForm" @refreshDataList="refreshList"></TjSettleAccountsForm>
    <reportComponent ref="reportComponent"></reportComponent>
  </div>
</template>

<script>
import TjSettleAccountsForm from './TjSettleAccountsForm'
import tjSettleAccountsService from '@/api/settleaccounts/tjSettleAccountsService'
import GridSelect from '@/components/gridSelect'
import reportComponent from '@/components/reportComponent/index.vue'

export default {
  data () {
    return {
      detailLoading: false,
      detailvisible: false,
      detailDataList: [],
      visible: false,
      settleAccountsForm: {
        accountsDateStart: '',
        ysfCount: '',
        returnsCount: '',
        accountsCount: '',
        invoiceNumS: '',
        invoiceNumE: '',
        invoiceNum: '',
        tableList: []
      },
      searchForm: {
        createBy: {
          id: '',
          name: ''
        },
        invoiceNumS: '',
        invoiceNumE: '',
        accountsDate: ''
      },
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
    reportComponent,
    GridSelect,
    TjSettleAccountsForm
  },
  activated () {
    this.refreshList()
  },
  methods: {
    print ({id, accountsDate, createBy}) {
      this.$http({
        url: '/settleaccounts/tjSettleAccounts/updateData',
        method: 'post',
        data: {
            id: id
        }
      }).then(() => {
        this.refreshList()
        let date = accountsDate.substring(0, 10)
        this.$refs.reportComponent.init({
          recordId: date + '|' + createBy.id,
          type: '8',
          title: '打印日结单'
        })
      })
      // accountsDate 结账日期  createUser 结账人   传入报表参数：recordId  格式：accountsDate|createUser
    },
    handleClose () {
      this.detailvisible = false
    },
    // 点击遮罩层是否关闭当前弹窗
    handleBeforeClose (done) {
      done()
    },
    viewDetail (row, type) {
      this.detailvisible = true
      this.getDetailData(row, type)
    },
    getDetailData (row, type) {
      this.detailLoading = true
      this.$http({
        url: '/cost/tjCostDetail/findData',
        method: 'get',
        params: {
          isSettleAccounts: '0',
          payType: type,
          accountDate: '',
          feeType: row.type === '退款(元)' ? '0' : '1'
        }
      }).then(({data}) => {
        this.detailLoading = false
        this.detailDataList = data.records
        console.log(data)
      })
    },
    submit () {
      this.$confirm(`结账金额为【${this.settleAccountsForm.accountsCount}元】确认结账?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$http({
          url: '/settleaccounts/tjSettleAccounts/settlementConfirmation',
          method: 'get'
        }).then(({data}) => {
          this.$message.success(data)
          this.visible = false
          this.refreshList()
        })
      }).catch(() => {
      })
    },
    // 结账
    settleAccounts () {
      this.$http({
        url: '/settleaccounts/tjSettleAccounts/settleAccounts',
        method: 'get'
      }).then(({data}) => {
        this.settleAccountsForm = this.recover(this.settleAccountsForm, data)
        this.settleAccountsForm.tableList = [{
          type: '收款(元)',
          Xj: data.collectXj,
          Sk: data.collectSk,
          Zp: data.collectZp,
          Zz: data.collectZz,
          Pos: data.collectPos,
          Alipay: data.collectAlipay,
          Cartevital: data.collectCartevital,
          Wechat: data.collectWechat,
          Mianfei: data.collectMianfei,
          Tongyi: data.collectTongyi,
          Tjk: data.collectTjk,
          Dwysk: data.collectDwysk
        }, {
          type: '退款(元)',
          Xj: data.returnsXj,
          Sk: data.returnsSk,
          Zp: data.returnsZp,
          Zz: data.returnsZz,
          Pos: data.returnsPos,
          Alipay: data.returnsAlipay,
          Cartevital: data.returnsCartevital,
          Wechat: data.returnsWechat,
          Mianfei: data.returnsMianfei,
          Tongyi: data.returnsTongyi,
          Tjk: data.returnsTjk,
          Dwysk: data.returnsDwysk
        }]
        console.log(this.settleAccountsForm.tableList)
        this.visible = true
      })
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      let beginDate = this.searchForm.accountsDate[0] ? (this.searchForm.accountsDate[0] + ' 00:00:00') : ''
      let endDate = this.searchForm.accountsDate[1] ? (this.searchForm.accountsDate[1] + ' 23:59:59') : ''
      tjSettleAccountsService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        beginAccountsDate: beginDate,
        endAccountsDate: endDate,
        ...this.lodash.omit(this.searchForm, 'accountsDate')
      }).then(({data}) => {
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      })
    },
    cancel (id) {
      this.$confirm(`确认取消本次结账?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$http({
          url: '/settleaccounts/tjSettleAccounts/cancelSettlementConfirmation',
          method: 'post',
           data: {id}
        }).then(({data}) => {
          this.$message.success(data)
          this.visible = false
          this.refreshList()
        })
      }).catch(() => {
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
      this.$refs.tjSettleAccountsForm.init('add', '')
    },
    // 修改
    edit (id) {
      id = id || this.$refs.tjSettleAccountsTable.getCheckboxRecords().map(item => {
        return item.id
      })[0]
      this.$refs.tjSettleAccountsForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.tjSettleAccountsForm.init('view', id)
    },
    // 删除
    del (id) {
      let ids = id || this.$refs.tjSettleAccountsTable.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        tjSettleAccountsService.delete(ids).then(({data}) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    // 下载模板
    downloadTpl () {
      this.loading = true
      tjSettleAccountsService.exportTemplate().then(({data}) => {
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
      tjSettleAccountsService.importExcel(formBody).then(({data}) => {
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
      return tjSettleAccountsService.exportExcel(params).then(({data}) => {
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
  height: calc(100% - 12px);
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
    height: calc(100% - 56px - 16px);

    .el-table {
      margin-bottom: 16px;
    }
  }
}

.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}

.mark_green {
  color: green !important;
}

.mark_red {
  color: red !important;
}

</style>
<style lang="scss">
.individualIndex-drawer-previousRecord {
  .drawer-header {
    padding: 12px 16px;
    border-bottom: 1px solid #f0f0f0;
    .drawer-header-title {
      color: #242424;
    }
    .drawer-header-close {
      color: rgba($color: #000000, $alpha: 0.9);
      font-size: 16px;
    }
  }
  .drawer-content {
    padding: 16px;
    height: calc(100% - 46px - 50px);
    border-bottom: 1px solid #f0f0f0;
    .drawer-content-table {
      background: #fff;
      height: 100%;
    }
  }
  .drawer-footer {
    padding: 0 16px;
    height: 50px;
  }
}
</style>