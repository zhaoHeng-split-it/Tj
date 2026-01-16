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
            <el-form-item label="体检卡交易号" prop="cardTransactionNumber"
                :rules="[
                 ]">
              <el-input v-model="inputForm.cardTransactionNumber" placeholder="请填写体检卡交易号"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="体检卡卡号" prop="cardNumber"
                :rules="[
                 ]">
              <el-input v-model="inputForm.cardNumber" placeholder="请填写体检卡卡号"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="体检卡类型" prop="cardType"
                :rules="[
                 ]">
              <el-input v-model="inputForm.cardType" placeholder="请填写体检卡类型"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="卡余额" prop="cardBalance"
                :rules="[
                 ]">
              <el-input v-model="inputForm.cardBalance" placeholder="请填写卡余额"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="充值金额" prop="rechargeAmount"
                :rules="[
                  {required: true, message:'充值金额不能为空', trigger:'blur'}
                 ]">
              <el-input v-model="inputForm.rechargeAmount" placeholder="请填写充值金额"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="体检编号" prop="tjNumber"
                :rules="[
                 ]">
              <el-input v-model="inputForm.tjNumber" placeholder="请填写体检编号"     ></el-input>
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
  import cardTransactionDetailsService from '@/api/physicalexaminationcard/cardTransactionDetailsService'
  export default {
    data () {
      return {
        title: '',
        method: '',
        visible: false,
        loading: false,
        inputForm: {
          id: '',
          cardTransactionNumber: '',
          cardNumber: '',
          cardType: '',
          cardBalance: '',
          rechargeAmount: '',
          tjNumber: ''
        }
      }
    },
    components: {
    },
    methods: {
      init (method, id) {
        this.method = method
        this.inputForm.id = id
        if (method === 'add') {
          this.title = `新建体检卡交易详情`
        } else if (method === 'edit') {
          this.title = '修改体检卡交易详情'
        } else if (method === 'view') {
          this.title = '查看体检卡交易详情'
        }
        this.visible = true
        this.loading = false
        this.$nextTick(() => {
          this.$refs.inputForm.resetFields()
          if (method === 'edit' || method === 'view') { // 修改或者查看
            this.loading = true
            cardTransactionDetailsService.queryById(this.inputForm.id).then(({data}) => {
              this.inputForm = this.recover(this.inputForm, data)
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
            cardTransactionDetailsService.save(this.inputForm).then(({data}) => {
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

  
