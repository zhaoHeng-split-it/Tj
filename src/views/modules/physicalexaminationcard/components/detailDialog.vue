<template>
  <div>
    <el-dialog
        title="体检卡消费明细"
        :close-on-click-modal="false"
        v-dialogDrag
        width="80%"
        :visible.sync="visible">
      <vxe-table
          border="full"
          align="center"
          auto-resize
          resizable
          height="500px"
          :loading="loading"
          size="small"
          ref="physicalExaminationCardTable"
          show-header-overflow
          highlight-hover-row
          show-overflow
          :menu-config="{}"
          :print-config="{}"
          :sort-config="{remote:true}"
          :data="dataList"
          :checkbox-config="{}">
        <vxe-column type="seq" width="40"></vxe-column>
        <vxe-column
            field="cardTransactionNumber"
            title="交易号">
        </vxe-column>
        <vxe-column
            field="cardNumber"
            title="体检卡号">
        </vxe-column>
        <vxe-column
            field="cardholder"
            title="持卡人">
        </vxe-column>
        <vxe-column
            field="transactionType"
            title="交易类型">
          <template slot-scope="scope">
            {{$dictUtils.getDictLabel(
              'transaction_type',
              scope.row.transactionType,
              '-'
          )}}
          </template>
        </vxe-column>
        <vxe-column
            field="involvedAmount"
            title="涉及金额(元)">
        </vxe-column>
        <vxe-column
            field="cardBalance"
            title="卡余额(元)">
        </vxe-column>
        <vxe-column
            field="collector.WorkerName"
            title="收费人">
          <template slot-scope="scope">
            {{scope.row.collector && scope.row.collector.workerName}}
          </template>
        </vxe-column>
        <vxe-column
            field="operationTime"
            title="操作时间">
        </vxe-column>
        <vxe-column
            field="tjNumber"
            title="体检编号">
        </vxe-column>
      </vxe-table>
      <vxe-pager
          background
          size="small"
          :current-page="tablePage.currentPage"
          :page-size="tablePage.pageSize"
          :total="tablePage.total"
          :page-sizes="[10, 20, 100, 1000, {label: '全量数据', value: 1000000}]"
          :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
          @page-change="currentChangeHandle">
      </vxe-pager>
      <span slot="footer" class="dialog-footer">
      <el-button size="small" type="primary" @click="doSubmit()" v-noMoreClick>关闭</el-button>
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
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: []
      },
      cardNumber: '',
      name: ''
    }
  },
  components: {
  },
  methods: {
    init ({cardNumber, name}) {
      this.cardNumber = cardNumber
      this.name = name
      this.title = `体检卡消费记录`
      this.visible = true
      this.refreshList()
    },
    refreshList () {
      this.loading = false
      physicalExaminationCardService.detailList({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        cardNumber: this.cardNumber,
        name: this.name
      }).then(({data}) => {
        this.loading = false
        this.dataList = data.records
        this.tablePage.total = data.total
      })
    },
    // 表单提交
    doSubmit () {
      this.visible = false
    },
    currentChangeHandle ({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    }
  }
}
</script>


