<template>
  <div>
    <el-dialog title="个人体检收费" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form style="position: relative;" :model="inputForm" size="small" ref="inputForm" v-loading="loading"
               label-width="120px">
        <el-row :gutter="15">
          <el-col :span="24" class="readonly">
            <el-form-item prop="amountPaid1" label="金额总和(元)">
              <el-input disabled v-model="inputForm.amountPaid1" placeholder="请填写金额总和(元)"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" class="readonly">
            <el-form-item prop="realPaid" label="已收金额(元)">
              <el-input disabled v-model="inputForm.realPaid" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" class="readonly">
            <el-form-item prop="amountReceivable" label="还应收金额(元)">
              <el-input disabled v-model="inputForm.amountReceivable" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item prop="paymentMethod" label="支付类型" :rules="[
              { required: true, message: '支付类型不能为空', trigger: 'change' }
            ]">
              <el-select @change="handleChange" v-model="inputForm.paymentMethod" placeholder="请选择"
                         style="width: 100%">
                <el-option v-for="item in $dictUtils.getDictList('tj_pay_type')" :key="item.value"
                           :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <div class="pay-type-info" v-show="inputForm.paymentMethod == 7">
            <table border="1">
              <tr>
                <th style="width: 100px;">支付类型</th>
                <th style="width: 160px;">支付金额</th>
              </tr>
              <tr v-for="item in PayList" :key="item.id">
                <td style="width: 80px;">{{ item.label }}</td>
                <td style="width: 160px;">
                  <el-input-number style="width: 160px" size="mini" :min="0" v-model="item.value"
                                   @input.native="changeInputPt2($event, 3)" @change="setTotal"
                                   @blur="setTotal"></el-input-number>
                </td>
              </tr>
            </table>
          </div>
          <el-col v-if="['4', '7'].includes(inputForm.paymentMethod)" :span="24">
            <el-form-item prop="cardType" label="体检卡类型" :rules="[
					// { required: true, message: '体检卡类型不能为空', trigger: 'change' }
            ]">
              <el-select v-model="inputForm.cardType" @change="cardTypeHandel" placeholder="请选择" style="width: 80%">
                <el-option
                  label="绑定体检卡" value="1">
                </el-option>
                <el-option
                  label="非绑定体检卡" value="2">
                </el-option>
              </el-select>
              <el-button @click="() => {
						mergeCard1 = ''
						mergeCard2 = ''
						mergeCardVisible = true
					}">合并
              </el-button>
            </el-form-item>
          </el-col>
          <el-col v-if="['4', '7'].includes(inputForm.paymentMethod) && inputForm.cardType == '2'" :span="24">
            <el-form-item prop="cardType1" label="卡号" :rules="[
            ]">
              <el-input v-model="inputForm.cardType1" @blur="findCard" placeholder="请填写卡号"></el-input>

            </el-form-item>
          </el-col>
          <el-col v-if="['4', '7'].includes(inputForm.paymentMethod) && inputForm.cardType == '1'" :span="24">
            <el-form-item prop="cardType2" label="卡号" :rules="[
            ]">
              <el-select @change="handleChangeCardType2" v-model="inputForm.cardType2" placeholder="请选择"
                         style="width: 100%">
                <el-option label="" value="" :disabled="true">
                  <div class="cards-select">
                    <div style="width: 25%">卡号</div>
                    <div style="width: 20%">卡类型</div>
                    <div style="width: 20%">发卡日期</div>
                    <div style="width: 20%">卡状态</div>
                    <div style="width: 15%">剩余次数</div>
                  </div>
                </el-option>
                <el-option v-for="item in cards" :key="item.id"
                           :label="item.cardNumber" :value="item.cardNumber">
                  <div class="cards-select">
                    <div style="width: 25%">{{item.cardNumber}}</div>
                    <div style="width: 20%">{{item.cardType.cardName}}</div>
                    <div style="width: 20%">{{ item.cardIssuanceDate }}</div>
                    <div style="width: 20%">{{ $dictUtils.getDictLabel("validity_period", item.cardStatus, '-') }} </div>
                    <div style="width: 15%">{{ item.usageTimes }}</div>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="['4', '7'].includes(inputForm.paymentMethod)" :span="24">
            <el-form-item prop="cardTypeName" label="卡类型" :rules="[
            ]">
              <span>{{ inputForm.cardTypeName }}</span>
            </el-form-item>
          </el-col>
          <el-col v-if="['4', '7'].includes(inputForm.paymentMethod)" :span="24">
            <el-form-item prop="cardBalance" label="卡余额(元)" :rules="[
            ]">
              <span>{{ inputForm.cardBalance }}</span>
            </el-form-item>
          </el-col>
          <template v-if="['5', '7'].includes(inputForm.paymentMethod) && inputForm.comName">
            <el-col :span="24">
              <el-form-item prop="cardBalance" label="单位名称" :rules="[
            ]">
                <span>{{ inputForm.comName }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item prop="cardBalance" label="余额" :rules="[
            ]">
                <span>{{ inputForm.advancesReceived }}</span>
              </el-form-item>
            </el-col>
          </template>
          <el-col :span="24">
            <el-form-item prop="remark" label="备注信息">
              <el-input type="textarea" v-model="inputForm.remark" placeholder="请填写备注信息" :maxlength="200"
                        show-word-limit draggable></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-table :data="dataList" border size="small" class="table"
                  @selection-change="selectionChangeHandle"
        >
<!--          <el-table-column-->
<!--            type="selection"-->
<!--            :selectable="selectable"-->
<!--            width="55">-->
<!--          </el-table-column>-->
          <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
          <el-table-column prop="groupName" label="组合名称" align="center"></el-table-column>
          <el-table-column prop="amountReceivable" label="原价(元)" align="center"></el-table-column>
          <el-table-column prop="discount" label="折扣" align="center"></el-table-column>
          <el-table-column prop="amountPaid" label="现价(元)" align="center"></el-table-column>
        </el-table>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button size="small" type="primary" @click="doSubmit()" v-noMoreClick>确认收费</el-button>
      </span>
    </el-dialog>
    <el-dialog
      width="30%"
      title="合并体检卡"
      :visible.sync="mergeCardVisible"
      append-to-body>
      <el-form ref="mergeCardForm"  :model="mergeCardForm" size="small">
        <el-form-item label="主卡" prop="mergeCard1" :rules="[{ required: true, message: '主卡号不能为空', trigger: 'blur' }]">
          <el-input
            v-model="mergeCardForm.mergeCard1"
            style="width: 40%"
            type="input"
            size="small"
            placeholder="请输入体检卡号"
          >
          </el-input>
        </el-form-item>
        <el-form-item label="副卡" prop="mergeCard2" :rules="[{ required: true, message: '副卡号不能为空', trigger: 'blur' }]">
          <el-input
            v-model="mergeCardForm.mergeCard2"
            type="input"
            size="small"
            style="width: 40%"
            placeholder="请输入体检卡号"
          >
          </el-input>
        </el-form-item>
        <el-form-item>
          <span style="color: red">注：合并后副卡将锁定，金额将合并到主卡中</span>
        </el-form-item>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="unMergeCard">取消</el-button>
        <el-button size="small" type="primary" @click="mergeCard" v-noMoreClick>合并</el-button>
      </span>
    </el-dialog>
    <reportComponent ref="reportComponent"></reportComponent>
  </div>
</template>
<script>
import personalChargesService from '@/api/charge/personalChargesService'
import debounce from 'lodash/debounce'
import reportComponent from '@/components/reportComponent/index.vue'

export default {
  components: {reportComponent},
  data () {
    return {
      mergeCardVisible: false,
      visible: false,
      loading: false,
      dataListSelections: [],
      dataList: [],
      cards: [], // 绑定的体检卡列表
      inputForm: {
        archiveId: '',
        amountPaid1: '',
        realPaid: '',
        costType: '1', // 费用类型(0退费、1收费)
        record: {recordId: ''}, // id
        amountReceivable: '', // 应收金额
        discount: '', // 折扣
        amountPaid: '', // 实收金额/退款金额
        paymentMethod: '', // 支付类型
        remark: '', // 备注
        cardType: '1',
        medicalcardId: '',  // 体检卡id
        cardBalance: '',    // 卡余额
        comId: '',      // 单位id
        advancesReceived: '',   // 单位余额
        comName: '',  // 单位名称
        cardTypeName: '',   // 卡名称
        // 非绑定体检卡卡号
        cardType1: '',
        // 绑定体检卡
        cardType2: ''
      },
      PayList: [],
      mergeCardForm: {
        mergeCard2: '',
        mergeCard1: ''
      },
      selectDataList: []
    }
  },
  methods: {
    selectionChangeHandle (val) {
      this.selectDataList = val
      if (!val.length) {
        this.inputForm.amountReceivable = 0
        return
      }
      this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        params: {
          type: '1',
          amounts: val.map(item => item.amountPaid).join(',')
        }
      }).then(({data}) => {
        this.inputForm.amountReceivable = data
      })
    },
    selectable (row, index) {
      return !row.isSelect
    },
    mergeCard () {
      this.$refs['mergeCardForm'].validate((valid) => {
        if (valid) {
          this.$http({
            url: '/physicalexaminationcard/physicalExaminationCard/mergeCard',
            method: 'get',
            params: {
              medicalCardId: this.mergeCardForm.mergeCard1 + ',' + this.mergeCardForm.mergeCard2
            }
          }).then(({data}) => {
            // eslint-disable-next-line eqeqeq
            if (data.result == '01') {
              console.log(data.result)
              this.$message.error(data.msg)
              // this.mergeCardVisible = false
            } else {
              console.log(data.result)
              this.$message.success(data.msg)
              this.mergeCardVisible = false
            }
          })
        }
      })
    },
    unMergeCard () {
      this.mergeCard2 = ''
      this.mergeCard1 = ''
      this.mergeCardVisible = false
    },
    handleChangeCardType2 (e) {
      let curCards = this.cards.find(item => item.cardNumber === e)
      this.inputForm.cardTypeName = curCards.cardType.cardName
      this.inputForm.cardBalance = curCards.cardBalance
      this.inputForm.medicalcardId = curCards.id
    },
    // 置空
    cardTypeHandel () {
      this.inputForm.cardTypeName = ''
      this.inputForm.cardBalance = ''
      this.inputForm.medicalcardId = ''
    },
    findCard () {
      if (!this.inputForm.cardType1) return
      if (!/^[a-zA-Z0-9]+$/.test(this.inputForm.cardType1)) {
        this.inputForm.cardType1 = this.inputForm.cardType1.replace(/[^a-zA-Z0-9]/g, '')
        return this.$message.error('卡号只能包含字母和数字')
      }
      this.$http({
        url: '/physicalexaminationcard/physicalExaminationCard/findCard',
        method: 'post',
        data: {
          cardNumber: this.inputForm.cardType1
        }
      }).then(({data}) => {
        if (data) {
          if (data.archiveId && (data.archiveId !== this.inputForm.archiveId)) {
            this.$confirm(`此体检卡绑定的信息与缴费人信息不一致，确定使用此卡吗?`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              this.inputForm.cardTypeName = data.cardType.cardName
              this.inputForm.cardBalance = data.cardBalance
              this.inputForm.medicalcardId = data.id
            })
          } else {
            this.inputForm.cardTypeName = data.cardType && data.cardType.cardName
            this.inputForm.cardBalance = data.cardBalance
            this.inputForm.medicalcardId = data.id
          }
        } else {
          this.$message.error('未查询到该体检卡号')
        }
      })
    },
    init (id, amountPaid, realPaid, discount, archiveId) {
      this.visible = true
      this.loading = true
      this.PayList = this.$dictUtils.getDictList('tj_pay_type').filter(item => !['7', '4'].includes(item.value)).map(item => {
        return {
          label: item.label,
          id: item.value,
          value: 0 // 金额
        }
      })
      this.$nextTick(() => {
        // 列表数据初始化
        this.dataListSelections = []
        this.dataList = []
        // 表单数据初始化
        this.$refs.inputForm.resetFields()
        this.inputForm.record.archiveId = archiveId
        this.inputForm.record.recordId = id
        this.inputForm.discount = discount
        this.inputForm.amountPaid1 = amountPaid // 金额总和
        this.inputForm.realPaid = realPaid // 已收金额
        personalChargesService.findListByRecordId({recordId: id}).then(({data}) => {
          this.inputForm.amountPaid = data.xjSum // 实收金额
          this.$http({
            url: '/cost/tjPersonalCost/calculateAmount',
            method: 'get',
            params: {
              amounts: amountPaid + ',' + realPaid,
              type: '4'
            }
          }).then(({data}) => {
            this.inputForm.amountReceivable = data // 还应收金额
          })
          this.dataList = [{
            groupName: '合计',
            amountReceivable: data.yjSum,
            discount: data.discount,
            amountPaid: data.xjSum,
            isSelect: true
          }, ...data.itemGroupExDTOList]
          this.cards = data.cards
          this.inputForm.comId = data.company.id
          this.inputForm.advancesReceived = data.company.advancesReceived
          this.inputForm.comName = data.company.name
          this.loading = false
        }).catch(() => {

        })
      })
    },
    doSubmit () {
      // if (this.selectDataList.length === 0) {
      //   this.$message.error('请选择要缴费的项目！')
      //   return
      // }
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          let costTypeDTOList = []
          if (this.inputForm.paymentMethod === '7') {
            let sum = this.PayList.reduce((total, item) => {
              return total + parseFloat(item.value)
            }, 0)
            sum = parseFloat(sum.toFixed(2)) // 确保结果是两位小数的数字
            // 获取卡余额（默认为0）
            const cardBalance = parseFloat(this.inputForm.cardBalance || 0)
            // 计算总金额
            const totalAmount = sum + cardBalance
            // 比较总金额与应收金额
            const receivableAmount = parseFloat(this.inputForm.amountReceivable)
            console.log(totalAmount, receivableAmount)
            if (Math.abs(totalAmount - receivableAmount) > 0.001) { // 使用容差值比较浮点数
              this.$message.error('各类型付款【支付总额】和项目【金额总和】不等！')
              return
            }
            this.PayList.map(item => {
              costTypeDTOList.push({
                costType: item.id,
                amount: item.value
              })
            })
            costTypeDTOList.push({
              costType: 4,
              amount: cardBalance
            })
          } else {
            costTypeDTOList = [{
              costType: this.inputForm.paymentMethod,
              amount: this.inputForm.amountReceivable
            }]
          }
          this.loading = true
          let listPersonalCostDetail = this.dataList.map(item => {
            let {id, amountPaid, amountReceivable, discount} = item
            return {
              groupId: id,  // 项目组合ID
              amountPaid, // 金额
              amountActual: amountReceivable,   // 折后金额
              discount: discount
            }
          })
          personalChargesService.enterPayment({
            ...this.lodash.omit(this.inputForm, 'realPaid'),
            detailDTOList: listPersonalCostDetail,
            costTypeDTOList
          }).then(({data}) => {
            if (data.code === '200') {
              console.log(data)
              this.$message.success(data.msg)
              this.$emit('refreshDataList', data.costId)
              this.visible = false
              let XJ = costTypeDTOList.find((item) => {
                return item.costType === '0'
              })
              console.log(XJ)
              if (this.inputForm.paymentMethod === '7' && XJ && XJ.amount > 0) {
                this.$refs.reportComponent.init({
                  type: '9',
                  recordId: this.inputForm.record.recordId,
                  title: '打印缴费单',
                  paramsData: [
                    {
                      prop: 'FYBH',
                      value: data.costId
                    }
                  ]
                })
              }
            } else {
              this.$message.error(data.msg)
            }
            this.loading = false
          }).catch(() => {
            this.loading = false
          })
        }
      })
    },
    // 多选
    handleChange (val) {
      // 单位预收款对应展示参数
      if (val === '5') {

      } else if (val === '7') {
        // 混合展示参数
        // this.inputForm.
        this.PayList.forEach(item => {
          this.$set(item, 'value', 0)
        })
      }
    },
    changeInputPt2: debounce(function (e, i) {
      if (e.target.value.indexOf('.') >= 0) {
        e.target.value = e.target.value.substring(0, e.target.value.indexOf('.') + i)
      }
    }, 300),
    setTotal () {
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
.cards-select{
  display: flex;
  justify-content: space-between;
  div {
    text-align: center;
  }
}
</style>