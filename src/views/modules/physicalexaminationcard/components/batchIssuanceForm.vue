<template>
  <div>
    <el-dialog :title="title" width="60%" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading"
        :class="method === 'view' ? 'readonly' : ''" :disabled="method === 'view'" label-width="130px">
        <el-row :gutter="15">
          <el-col :span="24" style="height: 50px">
            <el-row :gutter="15">
              <el-col :span="8">
                <el-form-item label="体检卡起止卡号" prop="startId" :rules="[
                        { required: true, message: '开始卡号不能为空', trigger: 'blur' },
                        { validator: validator.isNumber , trigger: 'blur'}
                      ]">
                  <el-input style="width:100%" v-model="inputForm.startId" placeholder="请填写开始卡号"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="0" prop="endId" :rules="[
                      { required: true, message: '结束卡号不能为空', trigger: 'blur' },
                      { validator: validator.isNumber, trigger: 'blur' }
                    ]">
                  <el-input style="width:calc(100% - 130px)" v-model="inputForm.endId" placeholder="请填写结束卡号"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>
          <el-col :span="12" style="height: 50px">
            <el-form-item label="卡前缀" prop="cardPrefix" :rules="[
                  ]">
              <el-input v-model="inputForm.cardPrefix" placeholder="请填写卡前缀"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px">
            <el-form-item label="卡后缀" prop="cardSuffix" :rules="[
                  ]">
              <el-input v-model="inputForm.cardSuffix" placeholder="请填写卡后缀"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px">
            <el-form-item label="体检卡类型" prop="cardType.id" :rules="[
              { required: true, message: '体检卡类型不能为空', trigger: 'change' }
            ]">
              <GridSelect title="选择体检卡类型" labelName='cardName' labelValue='id' :value="inputForm.cardType.id" :limit="1"
                @getValue='getValue' :columns="[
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
                  ]" :searchs="[
                    {
                      prop: 'cardName',
                      label: '体检卡类型名称'
                    }
                  ]" dataListUrl="/physicalexaminationcard/physicalExaminationCardType/list"
                queryEntityUrl="/physicalexaminationcard/physicalExaminationCardType/queryById">
              </GridSelect>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px">
            <el-form-item label="卡余额" prop="cardBalance" :rules="[
            ]">
              <el-input readonly v-model="inputForm.cardBalance" placeholder="请填写卡余额"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px" v-if="method != 'add'">
            <el-form-item label="发卡日期" prop="cardIssuanceDate" :rules="[
            ]">
              <el-input v-model="inputForm.cardIssuanceDate" placeholder="请填写发卡日期"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px">
            <el-form-item label="有效期" prop="validityPeriod" :rules="[
              { required: true, message: '有效期不能为空', trigger: 'blur' }
            ]">
              <el-date-picker style="width: 100%;" v-model="inputForm.validityPeriod" type="date"
                value-format="yyyy-MM-dd" placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px">
            <el-form-item label="使用次数" prop="usageTimes" :rules="[
              { required: true, message: '使用次数不能为空', trigger: 'blur' },
              { validator: validator.isDigits, trigger: 'blur' }
            ]">
              <el-input v-model="inputForm.usageTimes" placeholder="请填写使用次数"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="height: 50px">
            <el-form-item label="卡状态" prop="cardStatus" :rules="[
            ]">
              <el-radio-group v-model="inputForm.cardStatus">
                <el-radio v-for="item in $dictUtils.getDictList('validity_period')" :label="item.value"
                  :key="item.value">{{ item.label }}</el-radio>
              </el-radio-group>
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
        startId: '',
        endId: '',
        cardPrefix: '',
        cardSuffix: '',
        cardType: {
          id: ''
        },
        cardBalance: '',
        sellingPrice: '',
        cardIssuanceDate: '',
        validityPeriod: '',
        cardStatus: '1',
        usageTimes: ''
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
        this.title = `批量新建体检卡`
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
          physicalExaminationCardService.queryById(this.inputForm.id).then(({ data }) => {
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
          physicalExaminationCardService.saveAll(this.inputForm).then(({ data }) => {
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

  
