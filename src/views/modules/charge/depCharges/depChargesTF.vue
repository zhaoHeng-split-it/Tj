<template>
  <div>
    <el-dialog width="900px" title="单位退费" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form style="position: relative;" :model="inputForm" size="small" ref="inputForm" v-loading="loading"
        label-width="120px">
        <el-row :gutter="15">
            <el-col :span="24" class="readonly">
                <el-form-item prop="amountPaid1" label="单位名称">
                    <el-input disabled v-model="inputForm.costDTO.comName" placeholder="单位名称"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="24" class="readonly">
                <el-form-item prop="amountPaid1" label="批次名称">
                    <el-input disabled v-model="inputForm.costDTO.batchName" placeholder="批次名称"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="24" class="readonly">
                <el-form-item prop="amountPaid1" label="正式登记总人数">
                    <el-input disabled v-model="inputForm.costDTO.registration"
                              placeholder="正式登记总人数"></el-input>
                </el-form-item>
            </el-col>
          <el-col :span="24" class="readonly">
            <el-form-item prop="charge" label="已收金额(元)">
              <el-input disabled v-model="inputForm.costDTO.paidAlready" placeholder="请填写金额总和(元)"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" class="readonly">
            <el-form-item prop="realPaid" label="退费金额(元)">
              <el-input disabled v-model="inputForm.refundAmount" placeholder="请填写金额总和(元)"></el-input>
            </el-form-item>
          </el-col>
            <el-col :span="24" class="readonly">
                <el-form-item prop="costDTO.paymentMethod" label="退费类型" :rules="[
                                { required: true, message: '退费类型不能为空', trigger: 'change' }
                                ]">
                    <el-select  v-model="inputForm.costDTO.paymentMethod" placeholder="请选择"
                                style="width: 100%" >
                        <el-option
                                   label="现金" value="0">
                        </el-option>
                    </el-select>
                </el-form-item>
            </el-col>
          <el-col :span="24">
            <el-form-item prop="remark" label="备注信息">
              <el-input type="textarea" v-model="inputForm.remark" placeholder="请填写备注信息" :maxlength="200"
                show-word-limit draggable></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <div class="flex justify-between" style="height: 373px;">
            <el-table :data="inputForm.records" border size="small" class="table" @selection-change="selectionChangeHandle">
                <el-table-column fixed="left" type="selection" header-align="center" align="center" width="50"> </el-table-column>
                <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
                <el-table-column prop="recordId" label="体检编号" align="center"> </el-table-column>
                <el-table-column prop="archiveId" label="档案编号" align="center"> </el-table-column>
                <el-table-column prop="realName" label="姓名" align="center"> </el-table-column>
                <el-table-column prop="sex" label="性别" align="center">
                    <template slot-scope="scope">
                        {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '-')}}
                    </template>
                </el-table-column>
                <el-table-column prop="age" label="年龄" align="center"> </el-table-column>
                <el-table-column prop="tjDate" label="体检日期" align="center"> </el-table-column>
                <el-table-column prop="groupName" label="分组名称" align="center"> </el-table-column>
                <el-table-column prop="amountPaid" label="金额(元)" align="center"> </el-table-column>
            </el-table>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button size="small" type="primary" @click="doSubmit()" v-noMoreClick>确认退费</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import depChargesService from '@/api/charge/depChargesService'
import debounce from 'lodash/debounce'
export default {
  data () {
    return {
      visible: false,
      loading: false,
      dataListSelections: [],
      dataList: [],
      inputForm: {
        costDTO: {
          batchId: '',
          batchName: '',
          comId: '',
          comName: '',
          completedQuantity: '',
          costRecordId: '',
          paidAlready: '',
          paymentAmount: '',
          registration: '',
          totalAccountsReceivable: '',
          unpaidPayment: ''
        },
        records: [],
        refundAmount: 0
      },
      PayList: [],
      selectDataString: ''
    }
  },
  methods: {
    init (row) {
      this.visible = true
      this.loading = true
      this.$nextTick(() => {
        // 列表数据初始化
        depChargesService.toRefund(row).then(({data}) => {
          // console.log(data)
          this.inputForm = this.recover(this.inputForm, data)
          this.inputForm.refundAmount = 0
          this.loading = false
        })
      })
    },
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        let dataForm = {
          comId: this.inputForm.costDTO.comId,
          paymentMethod: this.inputForm.costDTO.paymentMethod,
          batchId: this.inputForm.costDTO.batchId,
          paidAlready: this.inputForm.refundAmount,
          costRecordId: this.selectDataString
        }
        if (valid) {
          depChargesService.enterRefund(dataForm).then(({ data }) => {
            this.visible = false
            this.$message.success(data)
            this.$emit('refreshDataList')
          })
        }
      })
    },
    // 多选
    selectionChangeHandle (val) {
      if (!val.length) return
      this.selectDataString = val.map((item) => {
        return item.recordId + '#' + item.amountPaid + '#' + item.groupIds
      }).join('-')
      this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        params: {
          type: '1',
          amounts: val.map((item) => {
            return item.amountPaid
          }).join((','))
        }
      }).then(({data}) => {
        this.inputForm.refundAmount = data
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.pay-type-info {
  padding-left: 16px;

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