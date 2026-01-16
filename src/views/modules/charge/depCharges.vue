<template>
  <div class="height-100 page-style personalCharges">
    <div class="form-style" ref="form-style" v-loading="loading">
      <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm"
        @keyup.enter.native="refreshList()" @submit.native.prevent>
        <!-- 搜索框-->
        <el-form-item prop="comName" label="单位名称">
          <el-input size="small" v-model="searchForm.comName" placeholder="单位名称" clearable></el-input>
        </el-form-item>
        <el-form-item prop="batchName" label="批次名称">
          <el-input size="small" v-model="searchForm.batchName" placeholder="批次名称" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
          <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="table-style" :style="cssVars">
      <vxe-toolbar :refresh="{ query: refreshList }">
        <template #buttons>
        </template>
      </vxe-toolbar>
      <div style="height: calc(100% - 80px)">
        <vxe-table border="full" auto-resize resizable height="auto" :loading="loading" size="small" ref="table"
          show-header-overflow highlight-hover-row :menu-config="{}" :print-config="{}" :import-config="{}"
          :export-config="{}" @sort-change="sortChangeHandle" :sort-config="{ remote: true }" :data="dataList"
          :checkbox-config="{}" header-align="center" align="center">
          <vxe-column type="seq" width="40"></vxe-column>
          <vxe-column field="comName" title="单位名称"> </vxe-column>
          <vxe-column field="batchName" title="批次名称"> </vxe-column>
          <vxe-column field="registration" title="正式登记人数">
          </vxe-column>
          <vxe-column field="completedQuantity" title="体检完成人数"> </vxe-column>
          <vxe-column field="totalAccountsReceivable" title="应收总额(元)"> </vxe-column>
          <vxe-column field="paymentAmount" title="已付费人数"> </vxe-column>
          <vxe-column field="paidAlready" title="已付费金额(元)">
          </vxe-column>
          <vxe-column field="unpaidPayment" title="未付费金额(元)">
          </vxe-column>
          <vxe-column fixed="right" align="center" width="200" title="操作">
            <template slot-scope="scope">
              <el-button type="text" size="small" @click="unitSplit(scope.row)">单位拆分列表</el-button>
              <el-button type="text" size="small" @click="refund(scope.row)">退费</el-button>
              <el-button type="text" size="small" @click="costRecord(scope.row)">费用记录</el-button>
            </template>
          </vxe-column>
        </vxe-table>
        <vxe-pager background size="small" :current-page="tablePage.currentPage" :page-size="tablePage.pageSize"
          :total="tablePage.total" :page-sizes="[
            10,
            20,
            100,
            1000,
            { label: '全量数据', value: 1000000 }
          ]" :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total'
          ]" @page-change="currentChangeHandle">
        </vxe-pager>
      </div>
    </div>
    <DepChargesUnitSplit ref="depChargesUnitSplit" @refreshDataList="refreshList" />
    <!-- <PersonalChargesSF ref="personalChargesSF" @refreshDataList="refreshList" /> -->
    <depChargesTF ref="depChargesTF" @refreshDataList="refreshList" />
    <PersonalChargesRecord ref="personalChargesRecord" @refreshDataList="refreshList" />
  </div>
</template>

<script>
import depChargesService from '@/api/charge/depChargesService'
// import PersonalChargesSF from './depCharges/personalChargesSF.vue'
import DepChargesUnitSplit from './depCharges/depChargesUnitSplit.vue'
import depChargesTF from './depCharges/depChargesTF.vue'
import PersonalChargesRecord from './depCharges/depChargesRecord.vue'

export default {
  components: {
    // PersonalChargesSF,
    DepChargesUnitSplit,
    depChargesTF,
    PersonalChargesRecord
  },
  data () {
    return {
      consultationTime: [],
      searchForm: {
        comName: '', // 单位名称
        batchName: '' // 批次名称
      },
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: []
      },
      loading: false,
      cssVars: {},

      comList: [],
      depList: []
    }
  },
  computed: {
  },
  created () {
  },
  mounted () {
    this.$nextTick(() => {
      this.cssVars = { '--formHeight': this.$refs['form-style'].clientHeight + 'px' }
    })
    this.refreshList()
  },
  methods: {
    refreshList () {
      this.loading = true
      depChargesService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        ...this.searchForm,
        begintjDate: this.consultationTime &&
          this.consultationTime.length !== 0
          ? this.consultationTime[0] + ' 00:00:00'
          : '',
        endtjDate: this.consultationTime &&
          this.consultationTime.length !== 0
          ? this.consultationTime[1] + ' 23:59:59'
          : ''
      }).then(({ data }) => {
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      })
    },
    // 当前页
    currentChangeHandle ({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
    // 排序
    sortChangeHandle (column) {
      this.tablePage.orders = []
      if (column.order != null) {
        this.tablePage.orders.push({ column: this.$utils.toLine(column.property), asc: column.order === 'asc' })
      }
      this.refreshList()
    },

    resetSearch () {
      this.consultationTime = []
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    unitSplit ({ batchId, comName, batchName }) {
      this.$refs.depChargesUnitSplit.init(batchId, comName, batchName)
    },
    // 收费
    charge ({ id, amountPaid, realPaid, discount }) {
      this.$refs.personalChargesSF.init(id, amountPaid, realPaid, discount)
    },
    // 退费
    refund (row) {
      this.$refs.depChargesTF.init(row)
    },
    // 费用记录
    costRecord (row) {
      this.$refs.personalChargesRecord.init(row.batchId)
    }
  }
}
</script>

<style lang="scss" scoped>
.form-style {
  padding: 10px 16px 6px 16px;
}

.page-style {
  padding: 16px;
}

.table-style {
  height: calc(100% - var(--formHeight));
  padding: 16px;
  background-color: #fff;
  border: 1px solid #548aff;
  border-radius: 8px;
  overflow: hidden;
}
</style>
<style lang="scss">
.personalCharges {
  .el-radio--small.is-bordered {
    background-color: #fff;
  }
}
</style>