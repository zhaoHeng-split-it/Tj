<template>
  <div>
    <el-dialog title="打印发票" :close-on-click-modal="false" append-to-body v-dialogDrag :visible.sync="visible">
      <el-form dis style="position: relative;" :model="inputForm" size="small" ref="inputForm" v-loading="loading"
        label-width="80px">
        <el-row :gutter="15">
          <el-col :span="12" class="readonly">
            <el-form-item prop="costType" label="发票号码">
              <el-input disabled v-model="inputForm.invoiceNo" ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" class="readonly">
            <el-form-item prop="amountPaid" label="付费单位">
              <el-input disabled v-model="inputForm.company.name"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" class="readonly">
            <el-form-item prop="createDate" label="发票金额">
              <el-input disabled v-model="inputForm.advancesReceived"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import tjCompanyDepositReceivedService from '@/api/company/tjCompanyDepositReceivedService'
export default {
  data () {
    return {
      visible: false,
      loading: false,
      inputForm: {
        invoiceNo: '', // 发票号码
        company: {
          id: '',
          name: ''
        },
        advancesReceived: '' // 已收金额/已退金额
      }
    }
  },
  methods: {
    receipt (id) {
      this.visible = true
      this.loading = true
      this.$nextTick(() => {
        // 列表数据初始化
        this.dataList = []
        // 表单数据初始化
        this.$refs.inputForm.resetFields()
        tjCompanyDepositReceivedService.queryById(id).then(({data}) => {
          this.inputForm = this.recover(this.inputForm, data)
          this.loading = false
        }).catch(() => {

        })
      })
    }
  }
}
</script>
