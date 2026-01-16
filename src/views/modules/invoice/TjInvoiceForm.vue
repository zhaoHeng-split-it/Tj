<template>
    <div>
        <el-dialog
                :title="title"
                :close-on-click-modal="false"
                v-dialogDrag
                :visible.sync="visible">
            <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading"
                     :class="method==='view'?'readonly':''" :disabled="method==='view'"
                     label-width="120px">
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-form-item label="发票号码" prop="invoiceCode"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.invoiceCode" placeholder="请填写发票号码"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="开票人" prop="createUser.id"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.createUser.name" placeholder="请填写发票号码"></el-input>

<!--                            <GridSelect-->
<!--                                    title="选择开票人"-->
<!--                                    labelName='name'-->
<!--                                    labelValue='id'-->
<!--                                    :value="inputForm.createUser.id"-->
<!--                                    :limit="1"-->
<!--                                    @getValue='(value) => {inputForm.createUser.id=value}'-->
<!--                                    :columns="[-->
<!--            {-->
<!--              prop: 'name',-->
<!--              label: '姓名'-->
<!--            },-->
<!--            {-->
<!--              prop: 'no',-->
<!--              label: '工号'-->
<!--            }-->
<!--            ]"-->
<!--                                    :searchs="[-->
<!--            {-->
<!--              prop: 'name',-->
<!--              label: '姓名'-->
<!--            }-->
<!--            ]"-->
<!--                                    dataListUrl="/sys/user/list"-->
<!--                                    queryEntityUrl="/sys/user/queryById">-->
<!--                            </GridSelect>-->
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="发票类型" prop="invoiceType"
                                      :rules="[
                 ]">
                            <el-select v-model="inputForm.invoiceType" placeholder="请选择" style="width: 100%;">
                                <el-option
                                        v-for="item in $dictUtils.getDictList('tj_pay_type')"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <template v-if="inputForm.invoiceType === '0'">
                        <el-col :span="12">
                            <el-form-item label="体检编号" prop="refId"
                                          :rules="[
                 ]">
                                <el-input v-model="inputForm.refId" placeholder="请填写体检编号"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="姓名" prop="realName"
                                          :rules="[
                 ]">
                                <el-input v-model="inputForm.realName" placeholder="请填写姓名"></el-input>
                            </el-form-item>
                        </el-col>
                    </template>
                    <el-col :span="12" v-else>
                        <el-form-item label="付费单位" prop="paymentTitle"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.paymentTitle" placeholder="请填写付费单位"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="发票金额" prop="amountInvoice"
                                      :rules="[
                 ]">
                          <span  :style="{
                              'color': inputForm.itemIdent === '2' ? 'red' : inputForm.itemIdent === '0' ? 'red' : '#606266'
                            }" >{{inputForm.amountInvoice}}</span>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="现金" prop="xjPaid"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.xjPaid" placeholder="请填写现金金额"></el-input>
                        </el-form-item>
                    </el-col>
                  <el-col :span="12">
                    <el-form-item label="POS机" prop="posPaid"
                                  :rules="[
                 ]">
                      <el-input v-model="inputForm.posPaid" placeholder="请填写POS机金额"></el-input>
                    </el-form-item>
                  </el-col>
                    <el-col :span="12">
                        <el-form-item label="银行卡" prop="yhPaid"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.yhPaid" placeholder="请填写银行卡金额"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="支付宝" prop="zfbPaid"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.zfbPaid" placeholder="请填写支付宝金额"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="体检卡" prop="tjkPaid"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.tjkPaid" placeholder="请填写体检卡金额"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
              <el-row>
                <el-divider content-position="left">收费明细</el-divider>
                <el-col :span="24">
                  <el-table :data="dataList" border size="small" class="table">
                    <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
                    <el-table-column prop="groupName" label="组合名称" align="center"> </el-table-column>
                    <el-table-column prop="amountActual" label="原价(元)" align="center"> </el-table-column>
                    <el-table-column prop="discount" label="折扣" align="center"> </el-table-column>
                    <el-table-column prop="amountPaid" label="现价(元)" align="center">
                      <template slot-scope="scope">
                        <span v-if="inputForm.itemIdent === '2'" style="color: red"> - {{ scope.row.amountPaid }}元</span>
                        <span v-if="inputForm.itemIdent === '0'" style="color: red">{{ scope.row.amountPaid }}元</span>
                        <span v-if="inputForm.itemIdent === '1'">{{ scope.row.amountPaid }}元</span>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-col>
              </el-row>
            </el-form>
            <span slot="footer" class="dialog-footer">
      <el-button size="small" @click="visible = false">关闭</el-button>
      <el-button size="small" type="primary" v-if="method != 'view'" @click="doSubmit()" v-noMoreClick>确定</el-button>
    </span>
        </el-dialog>
    </div>
</template>

<script>
import GridSelect from '@/components/gridSelect'
import tjInvoiceService from '@/api/invoice/tjInvoiceService'

export default {
  data () {
    return {
      dataList: [],
      title: '',
      method: '',
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        itemIdent: '',
        invoiceCode: '',
        createUser: {
          id: '',
          name: ''
        },
        paymentTitle: '',
        amountInvoice: '',
        invoiceType: '',
        refId: '',
        realName: '',
        remark: '',
        invoiceIntCode: '',
        isEndAmount: '',
        modifyDate: '',
        costid: '',
        xjPaid: '',
        posPaid: '',
        yhPaid: '',
        tjkPaid: '',
        wxPaid: '',
        zfbPaid: '',
        modifyUserId: ''
      }
    }
  },
  components: {
    GridSelect
  },
  methods: {
    init (method, id) {
      this.method = method
      this.inputForm.id = id
      if (method === 'add') {
        this.title = `新建发票票段管理`
      } else if (method === 'edit') {
        this.title = '修改发票票段管理'
      } else if (method === 'view') {
        this.title = '查看发票票段管理'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        if (method === 'edit' || method === 'view') { // 修改或者查看
          this.loading = true
          tjInvoiceService.queryById(this.inputForm.id).then(({data}) => {
            this.inputForm = this.recover(this.inputForm, data)
            // this.dataList = data.detailDTOList
            this.dataList = [...data.detailDTOList, {
              groupName: '合计',
              amountActual: data.amountReceivable,
              discount: data.discount,
              amountPaid: data.amountInvoice }]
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
          tjInvoiceService.save(this.inputForm).then(({data}) => {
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

  
