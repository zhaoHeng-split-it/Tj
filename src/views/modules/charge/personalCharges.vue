<template>
  <div class="height-100 page-style personalCharges">
    <div class="form-style" ref="form-style" v-loading="loading">
      <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm"
        @keyup.enter.native="refreshList()" @submit.native.prevent>
        <!-- 搜索框-->
        <el-form-item prop="search" label="体检号/档案号/姓名" >
          <el-input style="width: 120px" size="small" v-model="searchForm.search" placeholder="体检号/档案号/姓名" clearable></el-input>
        </el-form-item>
        <el-form-item prop="createDate" label="付费时间">
          <el-date-picker style="width: 250px" v-model="createDate" type="daterange" size="small" align="right"
                value-format="yyyy-MM-dd" unlink-panels clearable range-separator="至" start-placeholder="开始日期"
                end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item prop="sex" label="性别">
          <el-select style="width: 90px" v-model="searchForm.sex" placeholder="性别" size="small" clearable>
            <el-option v-for="item in $dictUtils.getDictList('DICT_SEX')" :key="item.value" :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="体检分类" prop="isCom">
          <el-select style="width: 90px" v-model="searchForm.isCom" placeholder="请选择">
            <el-option label="个人" value="0" />
            <el-option label="单位" value="1" />
          </el-select>
        </el-form-item>
        <el-form-item prop="consultationTime" label="体检日期">
          <el-date-picker style="width: 250px" v-model="consultationTime" type="daterange" size="small" align="right"
            value-format="yyyy-MM-dd" unlink-panels clearable range-separator="至" start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="体检类型" prop="tjType">
          <el-select style="width: 90px" v-model="searchForm.tjType" placeholder="请选择">
            <el-option v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')" :key="item.id" :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="是否付费" prop="payState">
          <el-radio-group class="is-pay-style" @change="refreshList" v-model="searchForm.payState">
            <el-radio border label="">全部</el-radio>
            <el-radio border label="0">未付费</el-radio>
            <el-radio border label="1">已付费</el-radio>

<!--            <el-radio border v-for="item in $dictUtils.getDictList('tj_is_pay')" :key="item.value"-->
<!--              :label="item.value">{{-->
<!--              item.label }}-->
<!--            </el-radio>-->
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
          <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="table-style" :style="cssVars">
      <!--  :refresh="{ query: refreshList }" export print custom -->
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
          <vxe-column field="id" title="体检编号"> </vxe-column>
          <vxe-column field="archive.id" title="档案编号"> </vxe-column>
          <vxe-column field="archive.realName" title="姓名"> </vxe-column>
          <vxe-column field="archive.sex" title="性别">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.archive.sex, '-') }}
            </template>
          </vxe-column>
          <vxe-column field="age" title="年龄"> </vxe-column>
          <vxe-column field="archive.birthday" title="出生日期"> </vxe-column>
          <vxe-column field="archive.mobile" title="手机号码"> </vxe-column>
          <vxe-column field="com.name" title="体检分类">
            <template slot-scope="scope">
              {{ scope.row.isCom === '0' ? '个人' : '单位' }}
            </template>
          </vxe-column>
          <vxe-column field="tjType" title="体检类型">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_TJ_TYPE', scope.row.tjType, '-') }}
            </template>
          </vxe-column>
          <vxe-column field="tjDate" title="体检日期"> </vxe-column>
          <vxe-column field="payDate" title="付费时间"> </vxe-column>
          <vxe-column field="amountReceivable" title="原价(元)"> </vxe-column>
          <vxe-column field="discount" title="折扣"> </vxe-column>
          <vxe-column field="amountPaid" title="现价(元)"> </vxe-column>
          <vxe-column field="realPaid" title="实收金额(元)"> </vxe-column>
          <vxe-column field="isPay" title="付费状态">
            <template slot-scope="scope">
              <span>
                <el-tag v-if="['0', '2', '5', '7'].includes(scope.row.isPay)" type="danger"> {{
                  $dictUtils.getDictLabel('tj_is_pay', scope.row.isPay, '-') }}</el-tag>
                <el-tag v-if="['3', '4'].includes(scope.row.isPay)"> {{ $dictUtils.getDictLabel('tj_is_pay',
                  scope.row.isPay, '-') }}</el-tag>
                <el-tag v-if="['1', '6'].includes(scope.row.isPay)" type="success">{{
                  $dictUtils.getDictLabel('tj_is_pay', scope.row.isPay, '-') }}</el-tag>
              </span>
            </template>
          </vxe-column>
          <vxe-column fixed="right" align="center" width="200" title="操作">
            <template slot-scope="scope">
              <el-button v-if="['0', '2', '5'].includes(scope.row.isPay)" type="text" size="small"
                @click="charge(scope.row)">收费</el-button>
              <el-button type="text" size="small" @click="costRecord(scope.row.id)">费用记录</el-button>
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
    <PersonalChargesSF ref="personalChargesSF" @refreshDataList="SFsaveCallback" />
    <PersonalChargesRecord ref="personalChargesRecord" @refreshDataList="refreshList" />
  </div>
</template>

<script>
import personalChargesService from '@/api/charge/personalChargesService'
import PersonalChargesSF from './personalCharges/personalChargesSF.vue'
import PersonalChargesRecord from './personalCharges/personalChargesRecord.vue'
export default {
  components: {
    PersonalChargesSF,
    PersonalChargesRecord
  },
  data () {
    return {
      consultationTime: [],
      createDate: [],
      searchForm: {
        search: '',
        sex: '',
        tjType: '',
        payState: '0',
        isCom: '0'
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
  activated () {
    this.$nextTick(() => {
      this.cssVars = { '--formHeight': this.$refs['form-style'].clientHeight + 'px' }
    })
    this.refreshList()
  },
  methods: {
    SFsaveCallback (recordId) {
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
    refreshList () {
      this.loading = true
      personalChargesService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        ...this.searchForm,
        beginTjDate: this.consultationTime &&
          this.consultationTime.length !== 0
          ? this.consultationTime[0]
          : '',
        endTjDate: this.consultationTime &&
          this.consultationTime.length !== 0
          ? this.consultationTime[1]
          : '',
        beginPayDate: this.createDate &&
        this.createDate.length !== 0
            ? this.createDate[0] + ' 00:00:00'
            : '',
        endPayDate: this.createDate &&
        this.createDate.length !== 0
            ? this.createDate[1] + ' 23:59:59'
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
      this.createDate = []
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    // 收费
    charge ({ id, amountPaid, realPaid, discount, archive }) {
      this.$refs.personalChargesSF.init(id, amountPaid, realPaid, discount, archive.id)
    },
    // 费用记录
    costRecord (id) {
      this.$refs.personalChargesRecord.init(id)
    }
  }
}
</script>

<style lang="scss" scoped>
.form-style {
  padding: 4px 16px 4px 16px;
  ::v-deep .el-form-item{
    margin-bottom: 6px;
  }
}

.page-style {
  padding: 16px;
}

.table-style {
  height: calc(100% - var(--formHeight));
  padding: 8px;
  background-color: #fff;
  border: 1px solid #548aff;
  border-radius: 8px;
  overflow: hidden;
}
.is-pay-style{
  ::v-deep .el-radio{
    margin-right: 6px;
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