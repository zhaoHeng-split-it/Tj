<template>
    <div class="height-100 page-style personalCharges">
        <div class="form-style" ref="form-style" v-loading="loading">
            <el-form size="mini" :inline="true" class="query-form" ref="searchForm" :model="searchForm"
                     @keyup.enter.native="refreshList()" @submit.native.prevent>
                <!-- 搜索框-->
                <el-form-item label="单位编码:" prop="code">
                    <el-input v-model="searchForm.code" placeholder="请输入单位编码" clearable></el-input>
                </el-form-item>
                <el-form-item label="单位名称:" prop="name">
                    <el-input v-model="searchForm.name" placeholder="请输入单位名称" clearable></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
                    <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="table-style" :style="cssVars">
            <!--  :refresh="{ query: refreshList }" export print custom -->
            <vxe-toolbar :refresh="{ query: refreshList }">
            </vxe-toolbar>
            <div style="height: calc(100% - 80px)">
                <vxe-table border="full" auto-resize resizable height="auto" :loading="loading" size="small" ref="table"
                           show-header-overflow highlight-hover-row :menu-config="{}" :print-config="{}"
                           :import-config="{}"
                           :export-config="{}" @sort-change="sortChangeHandle" :sort-config="{ remote: true }"
                           :data="dataList"
                           :checkbox-config="{}" header-align="center" align="center">
                    <vxe-column type="seq" width="40"></vxe-column>
                    <vxe-column field="name" title="单位名称"></vxe-column>
                    <vxe-column field="comNum" title="团体编号"></vxe-column>
                    <vxe-column field="advancesReceived" title="账户余额(元)">
                    </vxe-column>
                    <vxe-column field="contact" title="联系人"></vxe-column>
                    <vxe-column field="contactTel" title="联系电话"></vxe-column>
                    <vxe-column field="createDate" title="创建时间"></vxe-column>
                    <vxe-column fixed="right" align="center" width="200" title="操作">
                        <template slot-scope="scope">
                            <el-button type="text" size="small"
                                       @click="charge(scope.row)">预收款
                            </el-button>
                            <el-button  type="text" size="small"
                                       @click="refund(scope.row)">退款
                            </el-button>
                            <el-button type="text" size="small" @click="costRecord(scope.row.id)">查看付款记录
                            </el-button>
                        </template>
                    </vxe-column>
                </vxe-table>
                <vxe-pager background size="small" :current-page="tablePage.currentPage" :page-size="tablePage.pageSize"
                           :total="tablePage.total" :page-sizes="[
            10,
            20,
            100,
            1000,
            { label: '全量数据', value: 1000000 }
          ]" :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total'
          ]" @page-change="currentChangeHandle">
                </vxe-pager>
            </div>
        </div>
        <el-dialog
                title="单位预收款"
                :close-on-click-modal="false"
                :append-to-body="true"
                v-dialogDrag
                width="400px"
                class="gridDialog"
                :visible.sync="yuVisible"
        >
          <el-form size="mini" :inline="true" class="query-form" ref="yuForm" :model="yuForm"
                   @keyup.enter.native="refreshList()" @submit.native.prevent label-width="130px">
              <el-row :gutter="15">
                  <el-col :span="24">
                      <el-form-item label="账户余额">
                          <span>{{yuForm.advancesReceived}}元</span>
                      </el-form-item>
                  </el-col>
                  <el-col :span="24">
                      <el-form-item label="支付类型">
<!--                          <el-select-->
<!--                                  v-model="yuForm.payType"-->
<!--                                  style="width: 100%"-->
<!--                                  clearable-->
<!--                          >-->
<!--                              <el-option-->
<!--                                      v-for="item in $dictUtils.getDictList('tj_pay_type')"-->
<!--                                      :key="item.id"-->
<!--                                      :label="item.label"-->
<!--                                      :value="item.value"-->
<!--                              ></el-option>-->
<!--                          </el-select>-->
                        <el-select  v-model="yuForm.payType" placeholder="请选择"
                                    style="width: 100%" >
                          <el-option
                              label="现金" value="0">
                          </el-option>
                          <el-option
                              label="银行卡" value="1">
                          </el-option>
                          <el-option
                              label="电汇" value="2">
                          </el-option>
                          <el-option
                              label="微信" value="10">
                          </el-option>
                          <el-option
                              label="支付宝" value="11">
                          </el-option>
                        </el-select>
                      </el-form-item>
                  </el-col>
                  <el-col :span="24">
                      <el-form-item label="缴费金额（元）" prop="payOrRefundMoney" :rules="payOrRefundMoneyRule">
                          <el-input v-model="yuForm.payOrRefundMoney" placeholder="请输入缴费金额" clearable></el-input>
                      </el-form-item>
                  </el-col>
              </el-row>
          </el-form>
          <span slot="footer" class="dialog-footer">
              <el-button
                      size="small"
                      @click="yuVisible = false"
                      icon="el-icon-circle-close"
              >
                关闭
              </el-button>
              <el-button
                      size="small"
                      type="primary"
                      icon="el-icon-circle-check"
                      @click="submitYu()"
              >
                确定
              </el-button>
          </span>
        </el-dialog>
        <el-dialog
                title="退款"
                :close-on-click-modal="false"
                :append-to-body="true"
                v-dialogDrag
                width="400px"
                class="gridDialog"
                :visible.sync="tuiVisible"
        >
            <el-form size="mini" :inline="true" class="query-form" ref="tuiForm" :model="tuiForm"
                     @keyup.enter.native="refreshList()" @submit.native.prevent label-width="130px">
                <el-row :gutter="15">
                    <el-col :span="24">
                        <el-form-item label="账户余额">
                            <span>{{tuiForm.advancesReceived}}元</span>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="支付类型">
<!--                            <el-select-->
<!--                                    v-model="tuiForm.payType"-->
<!--                                    style="width: 100%"-->
<!--                                    clearable-->
<!--                            >-->
<!--                                <el-option-->
<!--                                        v-for="item in $dictUtils.getDictList('tj_pay_type')"-->
<!--                                        :key="item.id"-->
<!--                                        :label="item.label"-->
<!--                                        :value="item.value"-->
<!--                                ></el-option>-->
<!--                            </el-select>-->
                          <el-select  v-model="tuiForm.payType" placeholder="请选择"
                                      style="width: 100%" >
                            <el-option
                                label="现金" value="0">
                            </el-option>
                            <el-option
                                label="银行卡" value="1">
                            </el-option>
                            <el-option
                                label="电汇" value="2">
                            </el-option>
                            <el-option
                                label="微信" value="10">
                            </el-option>
                            <el-option
                                label="支付宝" value="11">
                            </el-option>
                          </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="退费金额（元）" prop="payOrRefundMoney" :rules="payOrRefundMoneyRule2">
                            <el-input v-model="tuiForm.payOrRefundMoney" placeholder="请输入缴费金额" clearable></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <span slot="footer" class="dialog-footer">
              <el-button
                      size="small"
                      @click="tuiVisible = false"
                      icon="el-icon-circle-close"
              >
                关闭
              </el-button>
              <el-button
                      size="small"
                      type="primary"
                      icon="el-icon-circle-check"
                      @click="submitTui()"
              >
                确定
              </el-button>
          </span>
        </el-dialog>
        <historyRecord ref="historyRecord"></historyRecord>
    </div>
</template>

<script>
import groupInspectionService from '@/api/groupInspection/groupInspectionService'
import historyRecord from './advancePayment/historyRecord'
export default {
  components: {
    historyRecord
  },
  data () {
    var checkYu = (rule, value, callback) => {
      if (/^(?!0+(?:\.0+)?$)(?:[1-9]\d*|0)(?:\.\d{1,2})?$/.test(value)) {
        callback()
      } else {
        callback(new Error('请输入正确的金额数字!'))
      }
    }
    var checkTui = (rule, value, callback) => {
      if (/^0\.\d{1,2}$|^[1-9]\d*(\.\d{1,2})?$/.test(value)) {
        console.log(value, this.tuiForm.advancesReceived, value > this.tuiForm.advancesReceived)
        if (Number(value) > Number(this.tuiForm.advancesReceived)) {
          callback(new Error('退费金额不能大于余额!'))
        } else {
          callback()
        }
      } else {
        callback(new Error('请输入正确的金额数字!'))
      }
    }
    return {
      yuForm: {
        id: '',
        advancesReceived: '',
        payType: '0',
        payOrRefundMoney: ''
      },
      tuiForm: {
        id: '',
        advancesReceived: '',
        payType: '0',
        payOrRefundMoney: ''
      },
      payOrRefundMoneyRule: [{ required: true, message: '缴费金额不能为空', trigger: 'blur' }, {validator: checkYu, trigger: 'blur'}],
      payOrRefundMoneyRule2: [{ required: true, message: '缴费金额不能为空', trigger: 'blur' }, {validator: checkTui, trigger: 'blur'}],
      consultationTime: [],
      searchForm: {
        name: '',
        code: ''
      },
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: []
      },
      loading: false,
      cssVars: {},
      yuVisible: false,
      tuiVisible: false,
      comList: [],
      depList: []
    }
  },
  activated () {
    this.$nextTick(() => {
      this.cssVars = {'--formHeight': this.$refs['form-style'].clientHeight + 'px'}
    })
    this.refreshList()
  },
  methods: {
    submitTui () {
      this.$refs.tuiForm.validate((valid) => {
        if (valid) {
          this.$http({
            url: '/company/tjCompanyDepositReceived/paymentOrRefund',
            method: 'post',
            data: {
              ...this.tuiForm,
              status: '1'
            }
          }).then(({data}) => {
            this.$message.success(data)
            this.refreshList()
            this.tuiVisible = false
          })
        }
      })
    },
    submitYu () {
      this.$refs.yuForm.validate((valid) => {
        if (valid) {
          this.$http({
            url: '/company/tjCompanyDepositReceived/paymentOrRefund',
            method: 'post',
            data: {
              ...this.yuForm,
              status: '0'
            }
          }).then(({data}) => {
            this.$message.success(data)
            this.refreshList()
            this.yuVisible = false
          })
        }
      })
    },
    refreshList () {
      this.loading = true
      groupInspectionService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'delFlag': '0',
        ...this.searchForm
      }).then(({ data }) => {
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
    sortChangeHandle (column) {
      this.tablePage.orders = []
      if (column.order != null) {
        this.tablePage.orders.push({column: this.$utils.toLine(column.property), asc: column.order === 'asc'})
      }
      this.refreshList()
    },
    resetSearch () {
      this.consultationTime = []
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    // 收费
    charge ({id, advancesReceived, realPaid, discount}) {
      this.yuVisible = true
      this.$nextTick(() => {
        this.$refs.yuForm.resetFields()
        this.yuForm.advancesReceived = advancesReceived
        this.yuForm.id = id
      })
    },
    // 退费
    refund ({id, advancesReceived, realPaid, discount}) {
      this.tuiVisible = true
      this.$nextTick(() => {
        this.$refs.tuiForm.resetFields()
        this.tuiForm.advancesReceived = advancesReceived
        this.tuiForm.id = id
      })
    },
    // 费用记录
    costRecord (id) {
      this.$refs.historyRecord.init(id)
    }
  }
}
</script>

<style lang="scss" scoped>
.form-style {
  padding: 10px 16px 6px 16px;
}

.page-style {
  padding: 16px;
}

.table-style {
  height: calc(100% - var(--formHeight));
  padding: 16px;
  background-color: #fff;
  border: 1px solid #548aff;
  border-radius: 8px;
  overflow: hidden;
}
</style>
<style lang="scss">
.personalCharges {
  .el-radio--small.is-bordered {
    background-color: #fff;
  }
}
</style>