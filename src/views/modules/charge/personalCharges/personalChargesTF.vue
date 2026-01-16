<template>
  <div>
    <el-dialog width="900px" title="个人体检退费" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form style="position: relative;" :model="inputForm" size="small" ref="inputForm" v-loading="loading"
        label-width="120px">
        <el-row :gutter="15">
          <el-col :span="24" class="readonly">
            <el-form-item prop="charge" label="已收金额(元)">
              <el-input disabled v-model="inputForm.charge" placeholder="请填写金额总和(元)"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" class="readonly">
            <el-form-item prop="realPaid" label="退费金额(元)">
              <el-input disabled v-model="inputForm.realPaid" placeholder="请填写金额总和(元)"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" class="readonly">
            <el-form-item prop="refund" label="实退金额(元)">
              <el-input disabled v-model="inputForm.refund" placeholder="请填写金额总和(元)"></el-input>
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
          <el-table style="width: 50%;" height="373px" :data="dataList" border size="small" class="table"
            @selection-change="selectionChangeHandle">
            <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
<!--            <el-table-column type="selection" header-align="center" align="center" width="50"> </el-table-column>-->
            <el-table-column prop="groupName" label="组合名称" align="center"> </el-table-column>
            <el-table-column prop="amountPaid" label="金额(元)" align="center"> </el-table-column>
          </el-table>
          <div class="pay-type-info height-100" style="width: 50%;flex-shrink: 0;">
            <table border="1">
              <tr>
                <th style="width: 100px;">支付类型</th>
                <th style="width: 100px;">支付金额(元)</th>
                <th style="width: 160px;">退费金额(元)</th>
              </tr>
              <tr v-for="item in PayList" :key="item.id">
                <td style="width: 80px;height: 38px">{{ item.label }} </td>
                <td style="width: 60px;">{{ item.value }}</td>
                <td style="width: 160px;">
                  <el-input-number :disabled="!item.value || !inputForm.realPaid" style="width: 160px" size="mini"
                    :min="0" :max="item.value" v-model="item.count" @input.native="changeInputPt2($event, 3)"
                    @change="setTotal(item.count)" @blur="setTotal(item.count)"></el-input-number>
                </td>
              </tr>
            </table>

          </div>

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
import personalChargesService from '@/api/charge/personalChargesService'
import debounce from 'lodash/debounce'
export default {
  data () {
    return {
      visible: false,
      loading: false,
      dataListSelections: [],
      dataList: [],
      tjPersonalCostId: '',
      inputForm: {
        charge: 0,  // 已收金额(元)
        realPaid: 0,
        refund: 0,  // 已退费金额
        costType: '0', // 费用类型(0退费、1收费)
        record: { id: '' }, // id
        amountReceivable: '', // 应收金额
        discount: '', // 折扣
        amountActual: '', // 实收金额
        amountPaid: '', // 退款金额
        remark: ''
      },
      PayList: []
    }
  },
  methods: {
    init (id, tjPersonalCostId, discount) {
      this.visible = true
      this.loading = true
      Object.assign(this.inputForm, this.$options.inputForm)
      this.PayList = this.$dictUtils.getDictList('tj_pay_type').filter(item => !['5', '7', '13'].includes(item.value)).map(item => {
        /* let obj = {}
        obj[item.label] = '0'
        return obj */
        return {
          label: item.label,
          id: item.value,
          value: 0, // 总数
          count: 0, // 扣多少
          check: false
        }
      })
      this.$nextTick(() => {
        // 列表数据初始化
        this.dataListSelections = []
        this.dataList = []
        // 表单数据初始化
        this.$refs.inputForm.resetFields()
        this.inputForm.record.id = id
        this.tjPersonalCostId = tjPersonalCostId
        this.inputForm.discount = discount
        personalChargesService.findItemGroupByRecord({
          recordId: id,
          tjPersonalCostId: tjPersonalCostId
        }).then(({ data }) => {
          this.inputForm.charge = data.charge // 已收金额(元)
          // this.inputForm.refund = data.refund // 已退费金额
          this.PayList.forEach(item => {
            // let obj = data.costDetailList.find(cost => cost.costType === item.id) || {}
            if (Object.keys(data.costDetailMap).includes(item.id)) {
              this.$set(item, 'value', data.costDetailMap[item.id])
              // this.$set(item, 'count', obj.amountPaid)
            }
          })
          this.dataList = data.chargeList
          this.inputForm.realPaid = data.charge
          this.loading = false
        }).catch(() => {

        })
      })
    },
    async doSubmit () {
      let sum = await this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        params: {
          type: '1',
          amounts: this.PayList.map(item => item.count).join(',')
        }
      })
      // this.$refs['inputForm'].validate((valid) => {
      // if (valid) {
      if (sum.data === (this.inputForm.realPaid * 1)) {
        this.loading = true
        let itemGroupIds = this.dataList.map(item => {
          let { groupId, amountPaid, discount, amountActual } = item
          return {
            groupId, amountPaid, discount, amountActual
          }
        })
        let costTypeDTOList = []
        this.PayList.forEach(item => {
          if (item.count > 0) {
            costTypeDTOList.push({
              costType: item.id,
              amount: item.count
            })
          }
        })
        this.inputForm.amountReceivable = this.inputForm.realPaid
        this.inputForm.amountPaid = this.inputForm.realPaid
        personalChargesService.enterRefund({
          ...this.lodash.omit(this.inputForm, 'refund', 'realPaid', 'charge'),
          detailDTOList: itemGroupIds,
          costTypeDTOList,
          tjPersonalCostId: [...new Set(this.dataList.map(item => item.tjPersonalCostId))].join(',')
        }).then(({ data }) => {
          this.$message.success(data)
          this.$emit('refreshDataList', this.tjPersonalCostId)
          this.visible = false
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      } else {
        this.$message.error('退费金额与实际金额不相等！')
      }
      // })
    },
    // 多选
    handleChange (val) {
      // 单位预收款对应展示参数
      if (val === '5') {

      } else if (val === '7') {
        // 混合展示参数
      }
    },
    // 多选
    async selectionChangeHandle (val) {
      if (!val.length) {
        this.inputForm.refund = 0
        this.PayList.forEach(item => {
          this.$set(item, 'count', 0)
        })
        return
      }
      let {data} = await this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        params: {
          type: '1',
          amounts: val.map(item => item.amountPaid).join(',')
        }
      })
      this.dataListSelections = val
      this.inputForm.realPaid = data
    },
    changeInputPt2: debounce(function (e, i) {
      if (e.target.value.indexOf('.') >= 0) {
        e.target.value = e.target.value.substring(0, e.target.value.indexOf('.') + i)
      }
    }, 300),
    setTotal (count) {
      if (isNaN(count)) return
      if (!this.inputForm.realPaid) return
      let refund = this.PayList.reduce((total, prev) => { return total + prev.count }, 0).toString()
      if (refund.indexOf('.') >= 0) {
        this.inputForm.refund = refund.substring(0, refund.indexOf('.') + 3)
      } else {
        this.inputForm.refund = refund
      }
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