<template>
  <div class="pages border-primary" style="height: 100%">
    <el-form :inline="true" class="search query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="体检号/档案号" prop="recordOrArchive">
          <el-input v-model="searchForm.recordOrArchive" placeholder="请输入体检号/档案号" clearable></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="realName">
          <el-input v-model="searchForm.realName" placeholder="请输入姓名" clearable></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-select v-model="searchForm.sex" placeholder="请选择" clearable>
            <el-option
              v-for="item in $dictUtils.getDictList('DICT_SEX')"
              :key="item.value"
              :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="tjState">
          <el-select v-model="searchForm.tjState" placeholder="请选择" clearable>
            <el-option
                v-for="item in $dictUtils.getDictList('DICT_TJ_STATE')"
                :key="item.value"
                :label="item.label"
                :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
<!--		<el-form-item label="弃检" prop="qiJian">-->
<!--		  <el-select v-model="searchForm.qiJian" placeholder="请选择">-->
<!--		    <el-option-->
<!--		        v-for="item in $dictUtils.getDictList('yes_no')"-->
<!--		        :key="item.value"-->
<!--		        :label="item.label"-->
<!--		        :value="item.value">-->
<!--		    </el-option>-->
<!--		  </el-select>-->
<!--		</el-form-item>-->
<!--        <el-form-item label="领取报告" prop="isGetReport">-->
<!--          <el-select v-model="searchForm.isGetReport" placeholder="请选择">-->
<!--            <el-option label="已领取" value="1"/>-->
<!--            <el-option label="未领取" value="0"/>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
        <el-form-item label="导检单" prop="isPrintGuide">
          <el-select v-model="searchForm.isPrintGuide" placeholder="请选择">
            <el-option label="未打印" value="0"/>
            <el-option label="待回收" value="1"/>
            <el-option label="已回收" value="2"/>
          </el-select>
        </el-form-item>
        <el-form-item label="总检" prop="isEndSummary">
          <el-select v-model="searchForm.isEndSummary" placeholder="请选择" clearable>
            <el-option label="已总检" value="1"/>
            <el-option label="已预总检" value="2"/>
            <el-option label="未总检" value="0"/>
          </el-select>
        </el-form-item>
        <el-form-item label="审核状态" prop="isSummaryApprove">
          <el-select v-model="searchForm.isSummaryApprove" placeholder="请选择" clearable>
            <el-option label="已审核" value="1"/>
            <el-option label="未审核" value="0"/>
          </el-select>
        </el-form-item>
       <el-form-item label="体检分类" prop="isCom">
         <el-select v-model="searchForm.isCom" placeholder="请选择" clearable>
           <el-option label="个人" value="0"/>
           <el-option label="单位" value="1"/>
         </el-select>
       </el-form-item>
       <el-form-item label="体检类型" prop="tjType">
         <el-select v-model="searchForm.tjType" placeholder="请选择" clearable>
           <el-option
               v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')"
               :key="item.value"
               :label="item.label"
               :value="item.value">
           </el-option>
         </el-select>
       </el-form-item>
        <el-form-item label="体检时间" prop="date">
          <el-date-picker
            style="width: 240px;"
            v-model="searchForm.date"
            type="daterange"
            clearable
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="登记时间" prop="regDate">
          <el-date-picker
              style="width: 240px;"
              v-model="searchForm.regDate"
              type="daterange"
              clearable
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="mini" v-no-more-click>查询</el-button>
          <el-button @click="resetSearch()" size="mini">重置</el-button>
        </el-form-item>
      </el-form>
    <div class="bg-white top" style="height: calc(100% - 134px)">
      <div style="height: calc(100% - 40px)">
        <vxe-table border="full" align="center" auto-resize resizable height="auto" :loading="loading" size="small"
          ref="table" show-header-overflow show-overflow highlight-hover-row :menu-config="{}" :print-config="{}"
          :import-config="{
              importMethod: importMethod,
              types: [],
              remote: true,
            }" 
          :export-config="{}" @sort-change="sortChangeHandle" :sort-config="{ remote: true }"
          :data="dataList" :checkbox-config="{}" header-align="center">
          <vxe-column type="seq" fixed="left" width="40"></vxe-column>
          <vxe-column type="checkbox" fixed="left" width="40px"></vxe-column>
          <vxe-column field="id" title="体检号" width="110">
          </vxe-column>
          <vxe-column field="archive.realName" title="单位" width="140">
            <template slot-scope="scope">
              <span>{{ scope.row.com ? scope.row.com.name : '个人' }}</span>
            </template>
          </vxe-column>
          <vxe-column field="regDate" title="登记日期" width="120"> </vxe-column>
          <vxe-column field="archive.id" title="档案号" width="110"> </vxe-column>
          <vxe-column field="archive.realName" title="姓名" width="110"> </vxe-column>
          <vxe-column field="archive.sex" title="性别" width="50">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.archive && scope.row.archive.sex, '-') }}
            </template>
          </vxe-column>
          <vxe-column field="age" title="年龄" width="50"> </vxe-column>
          <vxe-column field="archive.mobile" title="电话" width="110"> </vxe-column>
          <vxe-column field="tjState" title="状态" width="110">
            <template slot-scope="scope">
              <span v-if="scope.row.tjState === '0'" class="mark_darkgoldenrod">{{
                $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-') }}</span>
              <span v-else-if="scope.row.tjState === '2'" class="mark_gray">{{ $dictUtils.getDictLabel('DICT_TJ_STATE',
                scope.row.tjState, '-') }}</span>
              <span v-else-if="scope.row.tjState === '3'" class="mark_crimson">{{
                $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-') }}</span>
              <span v-else-if="scope.row.tjState === '4'" class="mark_green">{{ $dictUtils.getDictLabel('DICT_TJ_STATE',
                scope.row.tjState, '-') }}</span>
              <span v-else-if="scope.row.tjState === '5'" class="mark_red">{{ $dictUtils.getDictLabel('DICT_TJ_STATE',
                scope.row.tjState, '-') }}</span>
              <span v-else-if="scope.row.tjState === '6'" class="mark_blue">{{ $dictUtils.getDictLabel('DICT_TJ_STATE',
                scope.row.tjState, '-') }}</span>
              <span v-else>{{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-') }}</span>
            </template>
          </vxe-column>
          <vxe-column field="isEndSummary" title="总检" width="110">
            <template slot-scope="scope">
              <span :class="[scope.row.isEndSummary === '1' ? 'mark_green' : 'mark_red']">{{ scope.row.isEndSummary ===
                '0' ? '未总检' : scope.row.isEndSummary === '1' ? '已总检' : '已预总检' }}</span>
            </template>
          </vxe-column>
          <vxe-column field="isPrintGuideZj" title="报告状态" width="110">
            <template slot-scope="scope">
              <span :class="[scope.row.isEndSummary === '1' ? 'mark_green' : 'mark_red']">{{ scope.row.isEndSummary ===
                '0' ? '未打印' : '已打印' }}</span>
            </template>
          </vxe-column>
          <vxe-column field="summaryDate" title="总检日期" width="110"> </vxe-column>
          <vxe-column field="packageName" title="套餐" width="110"> </vxe-column>
          <vxe-column field="tjDate" title="体检日期" width="110"> </vxe-column>
          <vxe-column field="isPrintGuide" title="导检单" width="110">
            <template slot-scope="scope">
              {{ scope.row.isPrintGuide === '0' ? '未打印' : scope.row.isPrintGuide === '1' ? '待回收' : '已回收' }}
            </template>
          </vxe-column>
          <vxe-column field="tjType" title="体检类型" width="100">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_TJ_TYPE', scope.row.tjType, '-') }}
            </template>
          </vxe-column>
          <vxe-column field="isGetReport" title="领取报告">
            <template slot-scope="scope">
              {{ scope.row.isGetReport === '0' ? '未领取' : '已领取' }}
            </template>
          </vxe-column>
          <vxe-column field="getReportDate" title="领取时间" width="110"> </vxe-column>
          <vxe-column field="isSummaryApprove" title="审核状态" width="110">
            <template slot-scope="scope">
              <span :class="[scope.row.isSummaryApprove === '1' ? 'mark_green' : 'mark_red']">{{
                scope.row.isSummaryApprove === '0' ? '未审核' : '已审核' }}</span>
            </template>
          </vxe-column>
          <vxe-column field="qiJian" title="弃检" width="110">
            <template slot-scope="scope">
              <span :class="[scope.row.qiJian === '1' ? 'mark_green' : 'mark_red']">{{ $dictUtils.getDictLabel('yes_no',
                scope.row.qiJian, '-') }}</span>
            </template>
          </vxe-column>
          <vxe-column field="summaryApproveDate" title="审核时间" width="110"> </vxe-column>
          <vxe-column field="amountPaid" title="金额" width="110"> </vxe-column>
          <vxe-column field="isPay" title="付费状态" width="110">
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
        </vxe-table>
        <vxe-pager background size="small" :current-page="tablePage.currentPage" :page-size="tablePage.pageSize"
          :total="tablePage.total" :page-sizes="[10, 20, 100, 1000, { title: '全量数据', value: 1000000 }]"
          :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
          @page-change="currentChangeHandle">
        </vxe-pager>
      </div>
    </div>
    <div class="control_btn">
      <el-button size="mini" type="primary" @click="sendData">数据传输</el-button>
      <el-button size="mini" type="success" @click="downloadData">数据包下载</el-button>
      <el-button size="mini" type="warning" @click="importDate">导入数据包</el-button>
    </div>
  </div>
</template>

<script>

import GridSelect from '@/components/gridSelect/index.vue'
export default {
  data () {
    return {
      comId: '',
      searchForm: {
        recordOrArchive: '',
        sex: '',
        realName: '',
        date: [],
        tjState: '',
        isAdvance: '',
        isGetReport: '',
        isPrintGuide: '',
        isEndSummary: '',
        isSummaryApprove: '',
        isNursing: '1',
        isCom: '',
        tjType: '',
        com: {
          id: ''
        }
      },
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: [{ column: 'a.create_date', asc: false }]
      },
      loading: false
    }
  },
  components: {
    GridSelect
  },
  activated () {
    this.refreshList()
  },
  methods: {
    // 获取数据列表
    refreshList () {
      this.loading = true
      let searchForm = this.lodash.omit(this.searchForm, ['date', 'regDate'])
      this.$http({
        url: `/record/tjRecord/list`,
        method: 'get',
        params: {
          'current': this.tablePage.currentPage,
          'size': this.tablePage.pageSize,
          'com.id': this.com && this.com.id,
          'beginTjDate': this.searchForm.date && this.searchForm.date[0],
          'endTjDate': this.searchForm.date && this.searchForm.date[1],
          'startDateReg': this.searchForm.regDate && this.searchForm.regDate[0],
          'endDateReg': this.searchForm.regDate && this.searchForm.regDate[1],
          ...searchForm
        }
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
    sortChangeHandle (obj) {
      this.tablePage.orders = []
      if (obj.order != null) {
        this.tablePage.orders = [{ column: obj.column.sortBy || this.$utils.toLine(obj.property), asc: obj.order === 'asc' }]
      } else {
        this.tablePage.orders = [{ column: 'a.create_date', asc: false }]
      }
      this.refreshList()
    },
    getValue (data) {
      if (data) {
        this.searchForm.com.id = data.id
      } else {
        this.searchForm.com.id = ''
      }
    },
    // 传输数据
    sendData () {
      let ids = this.$refs.table.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      if (ids) {
        this.loading = true
        this.$http({
          url: '/sync/record/sendData',
          method: 'post',
          params: {
            ids
          }
        }).then(({data}) => {
          this.$message.success(data)
        }).finally(() => {
          this.loading = false
        })
      } else {
        this.$message.warning('请至少选择一条信息')
      }
      
    },
    // 下载数据包
    downloadData () {
      let ids = this.$refs.table.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      if (ids) {
        this.$utils.download('/sync/record/downloadData', {ids})
      } else {
        this.$message.warning('请至少选择一条信息')
      }
    },
    // 导入数据包
    importDate () {
      this.$refs.table.importData()
    },
    // 自定义服务端导入
    importMethod ({ file }) {
      // 处理表单
      const formBody = new FormData()
      formBody.append('file', file)
      this.loading = true
      this.$http({
        url: '/sync/record/importData',
        method: 'post',
        data: formBody
      }).then(({ data }) => {
        this.$message.success({
          dangerouslyUseHTMLString: true,
          message: data
        })
        this.refreshList()
      })
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    }
  }
}
</script>
<style lang="less" scoped>
.pages {
  width: 100%;
  height: 100%;
  background-color: #fff;
  padding: 16px;
  overflow: auto;

  .search {
    padding: 8px 16px;
    background-color: #E6F0FF;
    margin-bottom: 16px;

    ::v-deep .el-form-item {
      margin-bottom: 5px;

      .el-input__inner {
        width: 140px;
      }
    }
  }

  .table {
    height: calc(100% - 120px - 30px);
    margin-bottom: 16px;

    .el-table {
      margin-bottom: 16px;
    }
  }

  .control_btn {
    text-align: center;
    height: 30px;

    .el-button {
      margin-bottom: 10px;
    }
  }
}

.custom-button {
  background-color: #3DD0FF !important;
  color: #fff !important;
}

.mark_red {
  color: red !important;
}

.mark_green {
  color: green !important;
}

.mark_gray {
  color: gray !important;
}

.mark_blue {
  color: blue !important;
}

.mark_crimson {
  color: crimson !important;
}

.mark_darkgoldenrod {
  color: darkgoldenrod !important;
}

.tj-state-box {
  width: 28px;
  height: 45px;
}

.el-table {
  ::v-deep {
    .hover-row {

      &,
      &.el-table__row--striped {

        &,
        &.current-row {
          >td.el-table__cell {
            background-color: transparent;
          }
        }
      }
    }
  }
}
</style>
