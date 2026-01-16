<template>
  <div>
    <el-dialog title="费用明细" width="75%" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form dis style="position: relative;" :model="inputForm" size="small" ref="inputForm" v-loading="loading"
        label-width="80px">
        <el-row>
          <el-col :span="12">
            <el-table :data="dataList" border size="small" class="table">
              <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
              <el-table-column prop="groupName" label="组合名称" align="center"> </el-table-column>
              <el-table-column prop="amountActual" label="原价(元)" align="center" width="70"> </el-table-column>
              <el-table-column prop="discount" label="折扣" align="center" width="70"> </el-table-column>
              <el-table-column prop="amountPaid" label="现价(元)" align="center" width="70"> </el-table-column>
            </el-table>
          </el-col>
          <el-col :span="12">
            <el-row class="recordDetail">
              <el-col :span="12" class="readonly">
                <el-form-item prop="costType" label="费用类型">
                  <template slot-scope="scope">
							  <span :style="{color: inputForm.costType == '1' ? 'green' : 'red'}">
							    {{ inputForm.costType == '1' ? '收费' : '退费' }}
							  </span>
                  </template>
                </el-form-item>
              </el-col>
              <el-col :span="24" class="readonly">
                <el-form-item prop="amountPaid" label="金额(元)">
                  <div class="flex">
                    <el-input style="width: 300px;" disabled v-model="inputForm.amountPaid"></el-input>
                    <div>【{{ inputForm.discount }}折后金额】</div>
                  </div>
                  <div>
                    <span v-for="(item, index) in inputForm.costTypeDTOList" :key="index">
                      {{ $dictUtils.getDictLabel('tj_pay_type', item.costType, '-') }}: {{
                        item.amountPaid }}</span>
                  </div>
                </el-form-item>
              </el-col>

              <el-col :span="24" class="readonly">
                <el-form-item prop="createDate" label="创建时间">
                  <el-input disabled v-model="inputForm.createDate"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24" class="readonly">
                <el-form-item prop="remark" label="备注信息">
                  <el-input disabled type="textarea" v-model="inputForm.remark" placeholder="请填写备注信息" :maxlength="200"
                            show-word-limit draggable></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'" class="readonly">
                <el-form-item prop="createDate" label="卡号">
                  <el-input disabled v-model="inputForm.cardDTO.cardNumber"></el-input>
                </el-form-item>
              </el-col>
<!--              <el-col :span="12">-->
<!--                <el-form-item prop="createDate" label="登记次数">-->
<!--                  <el-input disabled v-model="inputForm.cardDTO.cardNumber"></el-input>-->
<!--                </el-form-item>-->
<!--              </el-col>-->
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'" class="readonly">
                <el-form-item prop="createDate" label="状态">
                  <el-select disabled v-model="inputForm.cardDTO.cardStatus" placeholder="请选择卡状态" size="small" style="width: 100%;">
                    <el-option
                      v-for="item in $dictUtils.getDictList('validity_period')"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'" class="readonly">
                <el-form-item prop="createDate" label="卡类别">
                  <el-input disabled v-model="inputForm.cardDTO.cardType.cardName"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'" class="readonly">
                <el-form-item prop="createDate" label="销售金额">
                  <el-input disabled v-model="inputForm.cardDTO.sellingPrice"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'" class="readonly">
                <el-form-item prop="createDate" label="余额">
                  <el-input disabled v-model="inputForm.cardDTO.cardBalance"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'"class="readonly">
                <el-form-item prop="createDate" label="有效日期">
                  <el-input disabled v-model="inputForm.cardDTO.validityPeriod"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'" class="readonly">
                <el-form-item prop="createDate" label="允许使用次数">
                  <el-input disabled v-model="inputForm.cardDTO.usageTimes"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'" class="readonly">
                <el-form-item prop="createDate" label="购买人">
                  <el-input disabled v-model="inputForm.cardDTO.cardholder"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'" class="readonly">
                <el-form-item prop="createDate" label="联系电话">
                  <el-input disabled v-model="inputForm.cardDTO.phone"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="inputForm.paymentMethod === '4'" class="readonly">
                <el-form-item prop="createDate" label="购买单位">
                  <el-input disabled v-model="inputForm.cardDTO.cardName"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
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
import personalChargesService from '@/api/charge/personalChargesService'
export default {
  data () {
    return {
      visible: false,
      loading: false,
      dataList: [],
      inputForm: {
        record: {
          archive: {
            realName: ''
          }
        },
        id: '',
        costType: '1', // 费用类型(0退费、1收费)
        discount: '', // 折扣
        amountPaid: '', // 实收金额/退款金额
        createDate: '',
        remark: '', // 备注
        costTypeDTOList: [],
        paymentMethod: '', // 支付方式(0现金、1支付宝、2微信、3银行卡、4体检卡)
        cardDTO: {
          cardNumber: '',
          cardStatus: '',
          cardType: {
            cardName: ''
          },
          sellingPrice: '',
          cardBalance: '',
          validityPeriod: '',
          usageTimes: '',
          cardholder: '',
          phone: '',
          cardName: ''
        }
      }
    }
  },
  methods: {
    init (id) {
      this.visible = true
      this.loading = true
      this.$nextTick(() => {
        // 列表数据初始化
        this.dataList = []
        // 表单数据初始化
        this.$refs.inputForm.resetFields()
        personalChargesService.recordQueryById({ id: id }).then(({ data }) => {
          this.inputForm = this.recover(this.inputForm, data)
          this.dataList = [...data.detailDTOList, { groupName: '合计', amountActual:data.amountReceivable, discount: data.discount, amountPaid: data.amountPaid }]
          console.log(data)
          this.loading = false
        }).catch(() => {

        })
      })
    }
  }
}
</script>
<style scoped lang="scss">
.recordDetail {
  ::v-deep .el-form-item{
    margin-bottom: 6px;
  }
}

</style>
