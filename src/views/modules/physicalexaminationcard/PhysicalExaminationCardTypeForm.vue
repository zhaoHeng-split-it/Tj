<template>
<div>
  <el-dialog
    :title="title"
    :close-on-click-modal="false"
     v-dialogDrag
    :visible.sync="visible">
    <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading" :class="method==='view'?'readonly':''"  :disabled="method==='view'"
             label-width="120px">
      <el-row  :gutter="15">
        <el-col :span="12">
            <el-form-item label="类型名称" prop="cardName"
                :rules="[
                  { required: true, message: '类型名称不能为空', trigger: 'blur'}
                 ]">
              <el-input v-model="inputForm.cardName" placeholder="请填写体检卡类型名称"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="24">
            <el-form-item label="属性" prop="attribute"
                :rules="[
                  { required: true, message: '属性不能为空', trigger: 'blur'}
                 ]">
                    <el-radio-group @change="inputForm.tjPackage.id = ''" v-model="inputForm.attribute">
                        <el-radio v-for="item in $dictUtils.getDictList('DICT_CARDPROPERTIES')" :label="item.value" :key="item.value">{{item.label}}</el-radio>
                    </el-radio-group>
           </el-form-item>
        </el-col>
        <el-col :span="24" style="height: 50px;">
            <el-form-item label="套餐" prop="tjPackage.id"
                :rules="[
                  { required: inputForm.attribute == '4', message: '套餐不能为空', trigger: 'change'}
                 ]">
          <GridSelect
            title="选择套餐"
            labelName = 'packageName'
            labelValue = 'id'
            :disabled="inputForm.attribute != '4'"
            :value = "inputForm.tjPackage.id"
            :limit="1"
            @getValue='getValue'
            :columns="[
            {
              prop: 'packageName',
              label: '套餐名称'
            },
            {
              prop: 'amountReceivable',
              label: '原价'
            },
            {
              prop: 'discount',
              label: '折扣'
            }
            ]"
            :searchs="[
            {
              prop: 'packageName',
              label: '套餐名称'
            }
            ]"
            dataListUrl="/combo/tjPackage/list?delFlag=0"
            queryEntityUrl="/combo/tjPackage/queryById">
          </GridSelect>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="金额(元)" prop="amount"
                :rules="[
                  { required: true, message: '属性不能为空', trigger: 'blur'},
                  { validator: validator.isMoney, trigger: 'blur' }
                ]">
              <el-input v-model="inputForm.amount" placeholder="请填写金额"     ></el-input>
            </el-form-item>
        </el-col>
         <el-col :span="12">
            <el-form-item label="允许打折" prop="isDiscountAllowed"
                :rules="[
                ]">
                <el-select v-model="inputForm.isDiscountAllowed" placeholder="请选择"  style="width: 100%;">
                          <el-option
                            v-for="item in $dictUtils.getDictList('yes_no')"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                          </el-option>
                      </el-select>
            </el-form-item>
         </el-col>
        <el-col :span="12">
            <el-form-item label="折扣" prop="discount"
                :rules="[
                 ]">
              <el-input-number :disabled="inputForm.isDiscountAllowed == '0'" v-model="inputForm.discount" :precision="1" :step="0.1" :min="1" :max="10"></el-input-number>
            </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="备注" prop="remark"
                :rules="[
                 ]">
              <el-input v-model="inputForm.remark" placeholder="请填写备注"     ></el-input>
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
  import physicalExaminationCardTypeService from '@/api/physicalexaminationcard/physicalExaminationCardTypeService'
  export default {
    data () {
      return {
        title: '',
        method: '',
        visible: false,
        loading: false,
        inputForm: {
          id: '',
          cardName: '',
          attribute: '',
          amount: '0.0',
          tjPackage: {
            id: ''
          },
          discount: '10',
          isDiscountAllowed: '1',
          remark: ''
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
          this.title = `新建体检卡类型`
        } else if (method === 'edit') {
          this.title = '修改体检卡类型'
        } else if (method === 'view') {
          this.title = '查看体检卡类型'
        }
        this.visible = true
        this.loading = false
        this.$nextTick(() => {
          this.$refs.inputForm.resetFields()
          if (method === 'edit' || method === 'view') { // 修改或者查看
            this.loading = true
            physicalExaminationCardTypeService.queryById(this.inputForm.id).then(({data}) => {
              this.inputForm = this.recover(this.inputForm, data)
              this.loading = false
            })
          }
        })
      },
      getValue (value) {
        if (value) {
          this.inputForm.tjPackage.id = value.id
          this.inputForm.amount = value.amountReceivable
          this.inputForm.cardName = value.packageName
        } else {
          this.inputForm.tjPackage.id = ''
          this.inputForm.amount = ''
          this.inputForm.cardName = ''
        }
      },
      // 表单提交
      doSubmit () {
        this.$refs['inputForm'].validate((valid) => {
          if (valid) {
            this.loading = true
            physicalExaminationCardTypeService.save(this.inputForm).then(({data}) => {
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

  
