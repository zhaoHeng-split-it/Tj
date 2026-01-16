<template>
    <div>
        <el-dialog title="团队批次体检收费" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
            <el-form style="position: relative;" :model="inputForm" size="small" ref="inputForm" v-loading="loading"
                     label-width="120px">
                <el-row :gutter="15">
                    <el-col :span="24" class="readonly">
                        <el-form-item prop="amountPaid1" label="单位名称">
                            <el-input disabled v-model="inputForm.comBatch.comName" placeholder="单位名称"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="readonly">
                        <el-form-item prop="amountPaid1" label="批次名称">
                            <el-input disabled v-model="inputForm.comBatch.batchName" placeholder="批次名称"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="readonly">
                        <el-form-item prop="amountPaid1" label="正式登记总人数">
                            <el-input disabled v-model="inputForm.comBatch.regPnum"
                                      placeholder="正式登记总人数"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="readonly">
                        <el-form-item label="本次收费人数">
                            <el-input disabled v-model="inputForm.listRecord.length"
                                      placeholder="本次收费人数"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="readonly">
                        <el-form-item prop="amountPaid1" label="本次收费金额总和(元)">
                            <el-input disabled v-model="inputForm.companyBatchCost.amountPaid"
                                      placeholder="本次收费金额总和(元)"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item prop="paymentMethod" label="支付类型" :rules="[
              { required: true, message: '支付类型不能为空', trigger: 'change' }
            ]">
                            <el-select  v-model="inputForm.paymentMethod" placeholder="请选择"
                                       style="width: 100%">
                                <el-option v-for="item in $dictUtils.getDictList('tj_pay_type')" :key="item.value"
                                           :disabled="item.value == '7'"
                                           :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <template v-if="['4'].includes(inputForm.paymentMethod)">
                        <el-col :span="24">
                            <el-form-item prop="cardType1" label="卡号" :rules="[
          ]">
                                <el-input v-model="inputForm.cardType1" @blur="findCard"
                                          placeholder="请填写卡号"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="24">
                          <el-form-item prop="name" label="绑定人" :rules="[
              ]">
                            <span>{{ inputForm.name }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :span="24">
                            <el-form-item prop="cardTypeName" label="卡类型" :rules="[
            ]">
                                <span>{{ inputForm.cardTypeName }}</span>
                            </el-form-item>
                        </el-col>
                        <el-col :span="24">
                            <el-form-item prop="cardBalance" label="卡余额(元)" :rules="[
            ]">
                                <span>{{ inputForm.cardBalance }}</span>
                            </el-form-item>
                        </el-col>
                    </template>
                    <template v-if="['5'].includes(inputForm.paymentMethod)">
                        <el-col :span="24">
                            <el-form-item prop="cardType1" label="单位名称" :rules="[
          ]">
                                <span>{{inputForm.company.name}}</span>
                            </el-form-item>
                        </el-col>
                        <el-col :span="24">
                            <el-form-item prop="advancesReceived" label="余额(元)" :rules="[
            ]">
                                <span>{{ inputForm.company.advancesReceived }}</span>
                            </el-form-item>
                        </el-col>
                    </template>
                    <el-col :span="24">
                        <el-form-item prop="remark" label="备注信息">
                            <el-input type="textarea" v-model="inputForm.remark" placeholder="请填写备注信息"
                                      :maxlength="200"
                                      show-word-limit draggable></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-table :data="inputForm.listRecord" border size="small" class="table">
                    <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
                    <el-table-column prop="recordId" label="体检编号" align="center"></el-table-column>
                    <el-table-column prop="archiveId" label="档案编号" align="center"></el-table-column>
                    <el-table-column prop="realName" label="姓名" align="center"></el-table-column>
                    <el-table-column prop="sex" label="性别" align="center">
                        <template slot-scope="scope">
                            {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '-') }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="age" label="年龄" align="center"></el-table-column>
                    <el-table-column prop="tjDate" label="体检日期" align="center"></el-table-column>
                    <el-table-column prop="groupName" label="分组名称" align="center"></el-table-column>
                    <el-table-column prop="amountReceivable" label="金额(元)" align="center"></el-table-column>
                </el-table>
            </el-form>
            <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button size="small" type="primary" :disabled="inputForm.listRecord.length == 0" @click="doSubmit()" v-noMoreClick>确认收费</el-button>
      </span>
        </el-dialog>
    </div>
</template>
<script>
export default {
  data () {
    return {
      visible: false,
      loading: false,
      comBatchId: '',
      id: '',
      inputForm: {
        comBatch: {
          comName: '',
          batchName: '',
          amountReceivable: '',
          regPnum: ''
        },
        companyBatchCost: {
          amountPaid: ''
        },
        company: {
          name: '',
          advancesReceived: '',
          id: ''
        },
        listRecord: [],
        cardType1: '',
        name: '',
        cardTypeName: '',
        cardBalance: '',
        paymentMethod: '',
        medicalCardId: '',
        remark: ''
      }
    }
  },
  methods: {
    findCard () {
      if (!this.inputForm.cardType1) {
        this.inputForm.name = ''
        this.inputForm.cardTypeName = ''
        this.inputForm.cardBalance = ''
        this.inputForm.medicalcardId = ''
        return
      }
      this.$http({
        url: '/physicalexaminationcard/physicalExaminationCard/findCard',
        method: 'post',
        data: {
          cardNumber: this.inputForm.cardType1
        }
      }).then(({data}) => {
        this.inputForm.name = data.name
        this.inputForm.cardTypeName = data.cardType.cardName
        this.inputForm.cardBalance = data.cardBalance
        this.inputForm.medicalcardId = data.id
      })
    },
    init ({id, comBatch, leaveType}) {
      this.id = id
      this.comBatchId = comBatch.id
      this.visible = true
      this.$http({
        url: '/cost/companyBatchCost/toPayment',
        method: 'get',
        params: {
          comBatchId: comBatch.id,
          leaveType: leaveType,
          leaveId: id
        }
      }).then(({data}) => {
        this.inputForm = this.recover(this.inputForm, data)
      })
    },
    doSubmit () {
      // {"id":"1887393390899146754","comBatch":{"id":"40287a7b91ba769701920281d8c204bf"}}
      this.$http({
        url: '/cost/companyBatchCost/unitCharges',
        method: 'post',
        data: {
          id: this.id,
          comBatch: {
            id: this.comBatchId
          },
          paymentMethod: this.inputForm.paymentMethod,
          medicalcardId: this.inputForm.medicalcardId,
          cardBalance: this.inputForm.cardBalance,
          comId: this.inputForm.company.id,
          comBatchId: this.comBatchId,
          amountPaid: this.inputForm.companyBatchCost.amountPaid,
          remark: this.inputForm.remark
        }
      }).then(({data}) => {
        this.visible = false
        this.$message.success(data)
        this.$emit('refreshList')
        this.loading = false
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.pay-type-info {
  width: 90%;
  margin: 0 auto 16px;

  table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0px;
    border-color: #EBEEF5;
    border-width: 1px 0 0 1px;
    border-style: solid;
    box-sizing: border-box;
    font-size: 12px;
  }

  th,
  td {
    border-color: #EBEEF5;
    border-width: 0 1px 1px 0;
    border-style: solid;
    padding: 4px 16px;
    color: #868686;
    box-sizing: border-box;
    text-align: center;
  }

  th {
    height: 40px;
    color: #333;
    background-color: #F5F7FA;
  }
}
</style>