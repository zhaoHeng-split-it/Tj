<template>
<div>
  <el-dialog
    :title="title"
    :close-on-click-modal="false"
     v-dialogDrag
    :visible.sync="visible">
      <el-form :model="settleAccountsForm" size="small" ref="inputForm"  class="readonly"  disabled
               label-width="120px">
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
                  <el-form-item label="收款合计">
                      <el-input v-model="settleAccountsForm.ysfCount"></el-input>
                  </el-form-item>
              </el-col>
              <el-col :span="12">
                  <el-form-item label="退款合计">
                      <el-input v-model="settleAccountsForm.returnsCount"></el-input>
                  </el-form-item>
              </el-col>
              <el-col :span="12">
                  <el-form-item label="结账合计">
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
                  <vxe-table
                          border="full"
                          auto-resize
                          resizable
                          height="500px"
                          size="small"
                          show-header-overflow
                          show-overflow
                          highlight-hover-row
                          :menu-config="{}"
                          :print-config="{}"
                          :sort-config="{remote:true}"
                          :data="settleAccountsForm.tableList"
                          :checkbox-config="{}">
                      <vxe-column
                              field="type"
                              title="类型">
                      </vxe-column>
                      <vxe-column
                              field="Xj"
                              title="现金">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '现金')">{{scope.row.Xj}}</el-link>
                          </template>
                      </vxe-column>
                    <vxe-column
                        field="Pos"
                        title="POS机">
                      <template slot-scope="scope">
                        <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, 'POS机')">{{scope.row.Pos}}</el-link>
                      </template>
                    </vxe-column>
<!--                      <vxe-column
                              field="Sk"
                              title="银行卡">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '银行卡')">{{scope.row.Sk}}</el-link>
                          </template>
                      </vxe-column>
                      <vxe-column
                              field="Zp"
                              title="电汇">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '电汇')">{{scope.row.Zp}}</el-link>
                          </template>
                      </vxe-column>
                      <vxe-column
                              field="Zz"
                              title="混合">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '混合')">{{scope.row.Zz}}</el-link>
                          </template>
                      </vxe-column>
                      <vxe-column
                              field="Alipay"
                              title="支付宝">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '支付宝')">{{scope.row.Alipay}}</el-link>
                          </template>
                      </vxe-column>
                      <vxe-column
                              field="Wechat"
                              title="微信">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '微信')">{{scope.row.Wechat}}</el-link>
                          </template>
                      </vxe-column>
                      <vxe-column
                              field="Cartevital"
                              title="医保卡">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '医保卡')">{{scope.row.Cartevital}}</el-link>
                          </template>
                      </vxe-column>
                      <vxe-column
                              field="Mianfei"
                              title="免费">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '免费')">{{scope.row.Mianfei}}</el-link>
                          </template>
                      </vxe-column>
                      <vxe-column
                              field="Tongyi"
                              title="团体统一">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '团体统一')">{{scope.row.Tongyi}}</el-link>
                          </template>
                      </vxe-column>
                      <vxe-column
                              field="Tjk"
                              title="体检卡支付">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '体检卡支付')">{{scope.row.Tjk}}</el-link>
                          </template>
                      </vxe-column>
                      <vxe-column
                              field="Dwysk"
                              title="单位预收款">
                          <template slot-scope="scope">
                              <el-link  type="primary" :underline="false"  @click="viewDetail(scope.row, '单位预收款')">{{scope.row.Dwysk}}</el-link>
                          </template>
                      </vxe-column>-->
                  </vxe-table>
              </el-col>
          </el-row>
      </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button size="small" @click="visible = false">关闭</el-button>
      <el-button size="small" type="primary" v-if="method != 'view'" @click="doSubmit()" v-noMoreClick>确定</el-button>
    </span>
  </el-dialog>
    <el-drawer title="费用详情" :visible.sync="detailvisible"
               size="80%"
               :withHeader="false"
               :modal="true"
               class="individualIndex-drawer-previousRecord"
               :before-close="handleBeforeClose"
               :destroy-on-close="true"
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
                    <vxe-table
                            border="full"
                            auto-resize
                            resizable
                            height="500px"
                            :loading="detailLoading"
                            size="small"
                            ref="table"
                            show-header-overflow
                            show-overflow
                            highlight-hover-row
                            :menu-config="{}"
                            :print-config="{}"
                            :import-config="{}"
                            :export-config="{}"
                            :sort-config="{ remote: true }"
                            :data="detailDataList"
                            header-align="center"
                            align="center"
                    >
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
                    <el-button class="btn-style" plain size="small" @click="handleClose()"
                    >关闭</el-button
                    >
                </div>
            </div>
        </div>
    </el-drawer>
</div>
</template>

<script>
  // import UserSelect from '@/components/userSelect'
  import tjSettleAccountsService from '@/api/settleaccounts/tjSettleAccountsService'
  export default {
    data () {
      return {
        detailLoading: false,
        detailvisible: false,
        detailDataList: [],
        title: '',
        method: '',
        visible: false,
        loading: false,
        settleAccountsForm: {
          id: '',
          tollGatherer: {
            id: ''
          },
          feeType: '',
          returnsCount: '',
          accountsCount: '',
          invoiceNumS: '',
          invoiceNumE: '',
          useAmount: '',
          accountsDateStart: '',
          accountsDate: '',
          createUser: '',
          modifyDate: '',
          ysfCount: '',
          collectXj: '',
          collectSk: '',
          collectZp: '',
          collectZz: '',
          collectTjk: '',
          collectDwysk: '',
          returnsXj: '',
          returnsSk: '',
          returnsZp: '',
          returnsZz: '',
          returnsTjk: '',
          returnsDwysk: '',
          invoiceNum: ''
        }
      }
    },
    components: {
      // UserSelect
    },
    methods: {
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
            isSettleAccounts: '1',
            payType: type,
            accountDate: this.settleAccountsForm.accountsDate,
            feeType: row.type === '退款(元)' ? '0' : '1'
          }
        }).then(({data}) => {
          this.detailLoading = false
          this.detailDataList = data.records
        })
      },
      init (method, id) {
        this.method = method
        this.settleAccountsForm.id = id
        if (method === 'add') {
          this.title = `新建体检结账信息管理`
        } else if (method === 'edit') {
          this.title = '修改体检结账信息管理'
        } else if (method === 'view') {
          this.title = '查看体检结账信息管理'
        }
        this.visible = true
        this.loading = false
        this.$nextTick(() => {
          this.$refs.inputForm.resetFields()
          if (method === 'edit' || method === 'view') { // 修改或者查看
            this.loading = true
            tjSettleAccountsService.queryById(this.settleAccountsForm.id).then(({data}) => {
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
              this.loading = false
            })
          }
        })
      },
      // 表单提交
      doSubmit () {
        this.$refs['inputForm'].validate((valid) => {
          if (valid) {
            this.loading = true
            tjSettleAccountsService.save(this.settleAccountsForm).then(({data}) => {
              this.visible = false
              this.$message.success(data)
              this.$emit('refreshDataList')
              this.loading = false
            }).catch(() => {
              this.loading = false
            })
          }
        })
      }
    }
  }
</script>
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
  
