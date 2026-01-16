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
            <el-form-item label="体检卡号" prop="cardNumber"
                          :rules="[
                  {required: true, message:'体检卡号不能为空', trigger:'blur'}
                 ]">
              <el-input v-model="inputForm.cardNumber" placeholder="请填写体检卡号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="体检卡类型" prop="cardType.id"
                          :rules="[
                  {required: true, message:'体检卡类型不能为空', trigger:'change'}
                 ]">
              <GridSelect
                title="选择体检卡类型"
                labelName='cardName'
                labelValue='id'
                :value="inputForm.cardType.id"
                :limit="1"
                @getValue='getValue'
                :columns="[
            {
              prop: 'cardName',
              label: '体检卡类型名称'
            },
            {
              prop: 'attribute',
              label: '属性',
              dictName: 'DICT_CARDPROPERTIES'
            },
            {
              prop: 'amount',
              label: '金额'
            }
            ]"
                :searchs="[
            {
              prop: 'cardName',
              label: '体检卡类型名称'
            }
            ]"
                dataListUrl="/physicalexaminationcard/physicalExaminationCardType/list"
                queryEntityUrl="/physicalexaminationcard/physicalExaminationCardType/queryById">
              </GridSelect>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="15">
          <el-col :span="12">
            <el-form-item label="卡余额(元)" prop="cardBalance"
                          :rules="[
                 ]">
              <el-input readonly v-model="inputForm.cardBalance" placeholder="请填写卡余额"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" v-if="method != 'add'">
            <el-form-item label="发卡日期" prop="cardIssuanceDate"
                          :rules="[
                 ]">
              <el-input v-model="inputForm.cardIssuanceDate" placeholder="请填写发卡日期"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="有效期" prop="validityPeriod"
                          :rules="[
                  {required: true, message:'有效期不能为空', trigger:'blur'}
                 ]">
              <el-date-picker
                style="width: 100%;"
                v-model="inputForm.validityPeriod"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="使用次数" prop="usageTimes"
                          :rules="[
                  {required: true, message:'使用次数不能为空', trigger:'blur'},
                  {validator: validator.isInteger, trigger:'blur'}
                 ]">
              <el-input v-model="inputForm.usageTimes" placeholder="请填写使用次数"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="卡状态" prop="cardStatus"
                          :rules="[
                 ]">
              <el-radio-group v-model="inputForm.cardStatus">
                <el-radio v-for="item in $dictUtils.getDictList('validity_period')" :label="item.value"
                          :key="item.value">{{ item.label }}
                </el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="15" v-if="method == 'view' && (inputForm.cardholder != '' || inputForm.name != '')">
          <el-col :span="12">
            <el-form-item label="购买人" prop="cardholder"
                :rules="[]">
                <el-input v-if="inputForm.cardholder != ''" v-model="inputForm.cardholder"></el-input>
                <el-input v-else v-model="inputForm.name"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话" prop="phone"
                :rules="[]">
                <el-input v-model="inputForm.phone"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="身份证号" prop="idCard"
                :rules="[]">
                <el-input v-model="inputForm.idCard"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="购买单位" prop="cardName"
                :rules="[
                 ]">
                <el-input v-model="inputForm.cardName"></el-input>
            </el-form-item>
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
import physicalExaminationCardService from '@/api/physicalexaminationcard/physicalExaminationCardService'

export default {
  data () {
    return {
      title: '',
      method: '',
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        cardNumber: '',
        cardType: {
          id: ''
        },
        cardBalance: '',
        sellingPrice: '',
        cardIssuanceDate: '',
        validityPeriod: '',
        cardStatus: '1',
        usageTimes: '',
        phone: '',
        name: '',
        idCard: '',
        cardholder: '',
        cardName: ''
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
        this.title = `新建体检卡`
      } else if (method === 'edit') {
        this.title = '修改体检卡'
      } else if (method === 'view') {
        this.title = '查看体检卡'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        if (method === 'edit' || method === 'view') { // 修改或者查看
          this.loading = true
          physicalExaminationCardService.queryById(this.inputForm.id).then(({data}) => {
            this.inputForm = this.recover(this.inputForm, data)
            this.loading = false
          })
        }
      })
    },
    getValue (item) {
      this.inputForm.cardType.id = item.id
      this.inputForm.cardBalance = item.amount
      this.inputForm.sellingPrice = item.sellingPrice
    },
    // 表单提交
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          physicalExaminationCardService.save(this.inputForm).then(({data}) => {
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

  
