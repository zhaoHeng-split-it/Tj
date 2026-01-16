<template>
  <div>
    <el-drawer
      :visible.sync="visible"
      size="80%"
      :withHeader="false"
      :modal="isModal"
      class="el-drawer-self"
      :before-close="handleBeforeClose"
      :destroy-on-close="true"
      append-to-body
    >
      <div class="height-100 width-100">
        <div class="drawer-header flex justify-between">
          <div class="drawer-header-title">费用记录</div>
          <div class="drawer-header-close" @click="handleClose">
            <i class="el-icon-close"></i>
          </div>
        </div>
        <div class="drawer-content">
          <div style="height: calc(100% - 40px)">
            <vxe-table
              border="full"
              auto-resize
              resizable
              height="auto"
              :loading="loading"
              size="small"
              ref="table"
              show-header-overflow
              highlight-hover-row
              :menu-config="{}"
              :print-config="{}"
              :import-config="{}"
              :export-config="{}"
              :sort-config="{ remote: true }"
              :data="dataList"
              :checkbox-config="{}"
              header-align="center"
              align="center"
            >
              <vxe-column type="seq" width="40"></vxe-column> 
              <vxe-column field="id" min-width="180" title="费用编号">
              </vxe-column>
              <vxe-column field="record.id" min-width="180" title="体检编号">
              </vxe-column>
              <vxe-column field="cardholder" width="80" title="持卡人">
              </vxe-column>
              <vxe-column field="record.archive.realName" width="80" title="使用人">
              </vxe-column>
              <vxe-column field="costType" min-width="80" title="费用类型">
                <template slot-scope="scope">
                  <span :style="{color: scope.row.costType == '1' ? 'green' : 'red'}">
                    {{ scope.row.costType == '1' ? '收费' : '退费' }}
                  </span>
                </template>
              </vxe-column>
              <vxe-column field="amountPaid" min-width="80" title="金额(元)">
              </vxe-column>
              <vxe-column field="createBy.name" min-width="80" title="操作人"> 
              </vxe-column>
              <vxe-column field="createDate" min-width="80" title="创建时间">
              </vxe-column>
              <vxe-column field="paymentMethod" min-width="80" title="支付类型 ">
                <template slot-scope="scope">
                  {{ $dictUtils.getDictLabel('tj_pay_type', scope.row.paymentMethod, '-') }}
                </template>
              </vxe-column>
							<vxe-column field="cardNumber" min-width="80" title="体检卡号">
                <template slot-scope="scope">
                  <span>
                    {{ scope.row.cardNumber}}
                  </span>
                </template>
							</vxe-column>
              <vxe-column width="200" title="操作" fixed="right">
                <template slot-scope="scope">
                  <el-button v-if="scope.row.costType == '1' && (!scope.row.isCostPay || scope.row.isCostPay == '0') " type="text" size="small"
                             @click="refund(scope.row)">退费</el-button>
                  <el-button
                    type="text"
                    icon="el-icon-view"
                    size="small"
                    @click="view(scope.row.id)"
                    >查看明细</el-button
                  >
                  <el-button
                    v-if="scope.row.costType === '1'"
                    type="text"
                    icon="el-icon-view"
                    size="small"
                    @click="printSFD(scope.row.id)"
                    >打印小票</el-button
                  >
                </template>
              </vxe-column>
            </vxe-table>
          </div>
          <vxe-pager
            background
            size="small"
            :current-page="tablePage.currentPage"
            :page-size="tablePage.pageSize"
            :total="tablePage.total"
            :page-sizes="[
              10,
              20,
              100,
              1000,
              { label: '全量数据', value: 1000000 }
            ]"
            :layouts="[
              'PrevPage',
              'JumpNumber',
              'NextPage',
              'FullJump',
              'Sizes',
              'Total'
            ]"
            @page-change="currentChangeHandle"
          >
          </vxe-pager>
        </div> 
        <div class="drawer-footer flex justify-center align-center">
          <div class="drawer-footer-btns">
            <el-button plain size="small" @click="handleClose()"
              >关闭</el-button
            >
          </div>
        </div>
      </div>
    </el-drawer>
    <personalChargesRecordDetail ref="personalChargesRecordDetail" />
    <PersonalChargesTF ref="personalChargesTF" @refreshDataList="TFsaveCallback" />
  </div>
</template>

<script>
import personalChargesService from '@/api/charge/personalChargesService'
import personalChargesRecordDetail from './personalChargesRecordDetail'
import PersonalChargesTF from './personalChargesTF.vue'

export default {
  data () {
    return {
      // 展示当前抽屉-选择套餐
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: false,
      filesId: '',
      dataList: [],
      loading: false,
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: []
      },
      ID: ''
    }
  },
  components: {
    PersonalChargesTF,
    personalChargesRecordDetail
  },
  methods: {
    TFsaveCallback (recordId) {
      this.$confirm('是否打印发票?', '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning'
      }).then(() => {
        this.$callReportInit({
          type: 9,
          recordId: recordId,
          title: '打印发票'
        })
      })
      this.refreshList()
    },
    // 退费
    refund ({ record, id }) {
      this.$refs.personalChargesTF.init(record.id, id)
    },
    printSFD (id) {
      personalChargesService.recordQueryById({ id: id }).then(({ data }) => {
        let XJ = data.costTypeDTOList.find((item) => {
          return item.costType === '0'
        })
        if (data.paymentMethod === '7' && XJ && XJ.amountPaid > 0) {
          this.$refs.reportComponent.init({
            type: '9',
            recordId: data.record.id,
            title: '打印缴费单',
            paramsData: [
              {
                prop: 'FYBH',
                value: data.id
              }
            ]
          })
        } else {
          this.$message.error('当前暂无可打印收费信息')
        }
      })
    },
    // 档案ID，进入入口参数（根据 入口+id 请求不同的接口）
    init (id) {
      this.visible = true
      this.ID = id
      this.$nextTick(() => {
        this.refreshList()
      })
    },
    refreshList () {
      this.loading = true
      personalChargesService.recordList({
        record: { id: this.ID },
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders
      }).then(({ data }) => {
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    currentChangeHandle ({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
    // 登记体检弹窗
    handleBeforeClose (done) {
      done()
    },
    // 关闭弹窗
    handleClose () {
      this.visible = false
    },
    // 查看体检记录
    view (id) {
      this.$refs.personalChargesRecordDetail.init(id)
    }
  }
}
</script>

<style lang="scss" scoped>
.drawer-header {
  padding: 12px 16px;
  font-weight: 600;
  border-bottom: 1px solid #f0f0f0;
  .drawer-header-title {
    color: #242424;
  }
  .drawer-header-close {
    color: rgba($color: #000000, $alpha: 0.9);
font-size: 16px;
  }
}
.drawer-content {
  padding: 16px 16px 6px;
  height: calc(100% - 46px - 50px);
  border-bottom: 1px solid #f0f0f0;
}
.drawer-footer {
  padding: 0 16px;
  height: 50px;
}
</style>