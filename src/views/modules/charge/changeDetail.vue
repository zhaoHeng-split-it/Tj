<template>
  <div class="height-100 page-style personalCharges">
    <div class="form-style" ref="form-style" v-loading="loading">
      <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm"
               @keyup.enter.native="refreshList()" @submit.native.prevent>
        <!-- 搜索框-->
        <el-form-item prop="recordTime" label="记录时间">
          <el-date-picker
              v-model="recordTime"
              type="daterange"
              size="small"
              align="right"
              value-format="yyyy-MM-dd"
              unlink-panels
              clearable
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item prop="search" label="体检号/档案号/姓名" >
          <el-input style="width: 160px" size="small" v-model="searchForm.search" placeholder="体检号/档案号/姓名" clearable></el-input>
        </el-form-item>
        <el-form-item prop="idCard" label="身份证号" >
          <el-input style="width: 180px" size="small" v-model="searchForm.idCard" placeholder="身份证号" clearable></el-input>
        </el-form-item>
        <el-form-item label="体检分类" prop="costType">
          <el-select style="width: 90px" v-model="searchForm.costType" placeholder="请选择">
            <el-option label="已收费" value="1" />
            <el-option label="已退费" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item prop="createName" label="收费员" >
          <el-input style="width: 150px" size="small" v-model="searchForm.createName" placeholder="收费员" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
          <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="table-style" :style="cssVars">
      <div style="height: calc(100% - 25px)">
        <el-table :row-class-name="rowClass" height="100%" :data="dataList" border size="mini"  v-loading="loading">
          <el-table-column fixed="left" type="index" label="序号" align="center" width="50"></el-table-column>
          <el-table-column prop="record.archive.realName" align="center" show-overflow-tooltip label="姓名" ></el-table-column>
          <el-table-column prop="record.archive.sex" align="center" min-width="50" show-overflow-tooltip label="性别" >
            <template slot-scope="scope" v-if="scope.row.type!=='hj'">
              {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.record.archive.sex, '-') }}
            </template>
          </el-table-column>
          <el-table-column prop="record.age" align="center" min-width="70" show-overflow-tooltip label="年龄（岁）" ></el-table-column>
          <el-table-column prop="record.archive.idCard" align="center" min-width="130" show-overflow-tooltip label="身份证号" ></el-table-column>
          <el-table-column prop="record.id" align="center" min-width="120" show-overflow-tooltip label="体检编号"></el-table-column>
          <el-table-column prop="id" align="center"  min-width="130" show-overflow-tooltip label="费用编号" ></el-table-column>
          <el-table-column prop="costType" align="center" show-overflow-tooltip label="费用类型">
            <template slot-scope="scope">
                  <span v-if="!scope.row.type" :style="{color: scope.row.costType == '1' ? 'green' : 'red'}">
                    {{ scope.row.costType == '1' ? '收费' : '退费' }}
                  </span>
            </template>
          </el-table-column>
          <el-table-column prop="createBy.name" align="center" show-overflow-tooltip label="收费员" ></el-table-column>
          <el-table-column prop="createDate" min-width="130" align="center" show-overflow-tooltip label="收费时间" ></el-table-column>
          <el-table-column prop="groupName" min-width="130" align="center" show-overflow-tooltip label="组合项目名称" ></el-table-column>
          <el-table-column prop="paymentMethod" align="center" show-overflow-tooltip label="支付类型" >
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('tj_pay_type', scope.row.paymentMethod, '') }}
            </template>
          </el-table-column>
          <el-table-column prop="amountReceivable" align="center" min-width="120" show-overflow-tooltip label="应收金额(元)" >
            <template slot-scope="scoped">
              <span :style="searchForm.costType !== '1' ? 'color: red' : ''"><span v-if="searchForm.costType !== '1'">-</span>{{scoped.row.amountReceivable}}</span>
            </template>
          </el-table-column>
          <el-table-column prop="amountPaid" align="center" min-width="120" show-overflow-tooltip label="实收金额(元)" >
            <template slot-scope="scoped">
              <span :style="searchForm.costType !== '1' ? 'color: red' : ''"><span v-if="searchForm.costType !== '1'">-</span>{{scoped.row.amountPaid}}</span>
            </template>
          </el-table-column>
          <el-table-column prop="discountAmount" align="center" min-width="120" show-overflow-tooltip label="优惠金额(元)" >
            <template slot-scope="scoped">
              <span :style="searchForm.costType !== '1' ? 'color: red' : ''"><span v-if="searchForm.costType !== '1'">-</span>{{scoped.row.discountAmount}}</span>
            </template>
          </el-table-column>
          <el-table-column align="center" show-overflow-tooltip label="操作" >
            <template slot-scope="scope" v-if="!scope.row.type">
              <el-button
                  type="text"
                  icon="el-icon-view"
                  size="small"
                  @click="view(scope.row.id)"
              >查看明细</el-button
              >
            </template>
          </el-table-column>
        </el-table>
<!--        <vxe-table :row-class-name="rowClass" border="full" auto-resize resizable height="auto" :loading="loading" size="small" ref="table"-->
<!--                   show-header-overflow highlight-hover-row :menu-config="{}" :print-config="{}" :import-config="{}"-->
<!--                   :export-config="{}" @sort-change="sortChangeHandle" :sort-config="{ remote: true }" :data="dataList"-->
<!--                   :checkbox-config="{}" header-align="center" align="center">-->
<!--          <vxe-column type="seq" width="40"></vxe-column>-->
<!--          <vxe-column field="id" min-width="180" title="费用编号">-->
<!--          </vxe-column>-->
<!--          <vxe-column field="record.id" min-width="180" title="体检编号">-->
<!--          </vxe-column>-->
<!--          <vxe-column field="record.archive.realName" width="80" title="使用人">-->
<!--          </vxe-column>-->
<!--          <vxe-column field="costType" min-width="80" title="费用类型">-->
<!--            <template slot-scope="scope">-->
<!--                  <span v-if="!scope.row.type" :style="{color: scope.row.costType == '1' ? 'green' : 'red'}">-->
<!--                    {{ scope.row.costType == '1' ? '收费' : '退费' }}-->
<!--                  </span>-->
<!--            </template>-->
<!--          </vxe-column>-->
<!--          <vxe-column field="amountPaid" min-width="80" title="金额(元)">-->
<!--          </vxe-column>-->
<!--          <vxe-column field="createBy.name" min-width="80" title="操作人">-->
<!--          </vxe-column>-->
<!--          <vxe-column field="createDate" min-width="80" title="创建时间">-->
<!--          </vxe-column>-->
<!--          <vxe-column field="paymentMethod" min-width="80" title="支付类型 ">-->
<!--            <template slot-scope="scope">-->
<!--              {{ $dictUtils.getDictLabel('tj_pay_type', scope.row.paymentMethod, '-') }}-->
<!--            </template>-->
<!--          </vxe-column>-->
<!--          <vxe-column fixed="right" align="center" width="200" title="操作">-->
<!--            <template slot-scope="scope" v-if="!scope.row.type">-->
<!--              <el-button type="text" size="small" @click="costRecord(scope.row)">费用记录</el-button>-->
<!--            </template>-->
<!--          </vxe-column>-->
<!--        </vxe-table>-->
        <vxe-pager background size="small" :current-page="tablePage.currentPage" :page-size="tablePage.pageSize"
                   :total="tablePage.total" :page-sizes="[
            50,
            100,
            200,
            500,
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
    <personalChargesRecordDetail ref="personalChargesRecordDetail" />
  </div>
</template>

<script>
import personalChargesService from '@/api/charge/personalChargesService'
import personalChargesRecordDetail from './personalCharges/personalChargesRecordDetail'
export default {
  components: {
    personalChargesRecordDetail,
    personalChargesService
  },
  data() {
    return {
      recordTime: [],
      searchForm: {
        costType: '1', // 费用类型
        search: '',
        realName: '',
        idCard: '',
        createName: ''
      },
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        orders: []
      },
      loading: false,
      cssVars: {},

      comList: [],
      depList: []
    }
  },
  computed: {},
  created() {
  },
  mounted() {
    this.$nextTick(() => {
      this.cssVars = {'--formHeight': this.$refs['form-style'].clientHeight + 'px'}
    })
    this.recordTime = [this.moment().startOf('month').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
    this.refreshList()
  },
  methods: {
    rowClass ({row, column, rowIndex, columnIndex}) {
      if (row.type) {
        return 'table-row-last'
      }
    },
    refreshList () {
      this.loading = true
      personalChargesService.findPersonalCostDetailPage({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        ...this.searchForm,
        beginDate: this.recordTime &&
        this.recordTime.length !== 0
            ? this.recordTime[0] + ' 00:00:00'
            : '',
        endDate: this.recordTime &&
        this.recordTime.length !== 0
            ? this.recordTime[1] + ' 23:59:59'
            : ''
      }).then(({data}) => {
        console.log(data)
        // this.dataList = data.date.records
        this.tablePage.total = data.date.total
        let pageDate = {
          record: {
            archive: {
              realName: '合计'
            }
          },
          type: 'hj',
          amountPaid: data.pageDate[1].amountPaid,
          amountReceivable: data.pageDate[1].amountReceivable,
          discountAmount: data.pageDate[1].discountAmount
        }
        // let pageDate = data.pageDate.map((item) => {
        //   return {
        //
        //     amountPaid: item.amountPaid + '/',
        //     type: 'hj'
        //     // record: {
        //     //   id:
        //     // }
        //   }
        // })
        this.dataList = [...data.date.records, pageDate]
        console.log(this.dataList)
        this.loading = false
      })
    },
    // 当前页
    currentChangeHandle ({currentPage, pageSize}) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
    // 排序
    sortChangeHandle (column) {
      this.tablePage.orders = []
      if (column.order != null) {
        this.tablePage.orders.push({column: this.$utils.toLine(column.property), asc: column.order === 'asc'})
      }
      this.refreshList()
    },

    resetSearch () {
      this.consultationTime = []
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    // 查看体检记录
    view (id) {
      this.$refs.personalChargesRecordDetail.init(id)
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
::v-deep .el-table .table-row-last {
  color: red;
  font-weight: 600;
  display: table-row;
  position: sticky;
  bottom:0;
  width: 100%;
  td{
    border: 1px solid #EBEEF5;
  }
}
</style>
<style lang="scss">
.personalCharges {
  .el-radio--small.is-bordered {
    background-color: #fff;
  }
}
</style>