<template>
  <div>
    <el-dialog
      title="体检卡充值"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible">
      <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading"
               label-width="120px">
        <el-row  :gutter="15">
          <el-col :span="12">
            <el-form-item label="卡号" prop="cardNumber"
                          :rules="[
                 ]">
              <el-input disabled v-model="inputForm.cardNumber" placeholder="请填写卡号"     ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="充值金额(元)" prop="money"
                          :rules="[
                               {required: true, message:'余额不能为空', trigger:'blur'},
                               { validator: validator.isMoney, trigger: 'blur' }
                          ]">
              <el-input v-model="inputForm.money" placeholder="请填写充值金额"     ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="余额(元)" prop="cardBalance"
                          :rules="[


                 ]">
              <el-input disabled v-model="inputForm.cardBalance" placeholder="请填写余额"     ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
      <el-button size="small" @click="visible = false">关闭</el-button>
      <el-button size="small" type="primary" @click="doSubmit()" v-noMoreClick>确定</el-button>
    </span>
    </el-dialog>
  </div>
</template>

<script>
import physicalExaminationCardService from '@/api/physicalexaminationcard/physicalExaminationCardService'
export default {
  data () {
    return {
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        cardNumber: '',
        name: '',
        cardBalance: '',
        money: '',
        cardStatus: '',
        archiveId: ''
      }
    }
  },
  components: {
  },
  methods: {
    init (id, archiveId) {
      this.inputForm.id = id
      this.inputForm.archiveId = archiveId
      this.title = `体检卡充值`
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        this.loading = true
        physicalExaminationCardService.queryById(this.inputForm.id).then(({data}) => {
          this.inputForm = this.recover(this.inputForm, data)
          if (!data.name) {
            this.inputForm.name = data.cardholder
          }
          this.loading = false
        })
      })
    },
    // 表单提交
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          physicalExaminationCardService.recharge(this.inputForm).then(({data}) => {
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


