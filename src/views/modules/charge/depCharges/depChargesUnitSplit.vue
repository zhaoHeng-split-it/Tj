<template>
  <div>
    <el-drawer :visible.sync="visible" size="80%" :withHeader="false" :modal="isModal" class="el-drawer-self"
               :before-close="handleBeforeClose" :destroy-on-close="true" append-to-body>
      <div class="height-100 width-100">
        <div class="drawer-header flex justify-between">
          <div class="drawer-header-title">单位拆分</div>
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
              size="small" ref="table"
              show-header-overflow
              highlight-hover-row :menu-config="{}" :print-config="{}"
              :import-config="{}" :export-config="{}"
              :sort-config="{ remote: true }" :data="dataList" :checkbox-config="{ reserve: true }"
              checkbox-selection
              @checkbox-change="handleCheckboxChange"
              @checkbox-all="handleCheckAll" header-align="center" align="center">
              <vxe-column type="seq" width="40"></vxe-column>
              <vxe-column type="checkbox" width="60px"></vxe-column>
              <vxe-column field="id" min-width="180" title="拆分编号">
              </vxe-column>
              <vxe-column field="payComName" min-width="180" title="单位名称">
                <template slot-scope="scope">
                  {{ comName }}
                </template>
              </vxe-column>
              <vxe-column field="costType" min-width="80" title="批次名称">
                <template slot-scope="scope">
                  {{ batchName }}
                </template>
              </vxe-column>
              <vxe-column field="amountPaid" min-width="80" title="实收金额">
              </vxe-column>
              <vxe-column field="leaveNum" min-width="80" title="结算人数">
              </vxe-column>
              <vxe-column field="createName" min-width="80" title="操作人">
              </vxe-column>
              <vxe-column field="createDate" min-width="80" title="汇总时间">
              </vxe-column>
              <vxe-column field="modifieDate" min-width="80" title="修改时间">
              </vxe-column>
              <vxe-column field="state" min-width="80" title="结算状态">
                <template slot-scope="scope">
                  {{ scope.row.state == '1' ? '已付费' : '未付费' }}
                </template>
              </vxe-column>
              <vxe-column field="leaveType" min-width="80" title="拆分类型">
                <template slot-scope="scope">
                  {{ scope.row.leaveType == '0' ? '按人员拆分' : '未拆分' }}
                </template>
              </vxe-column>
              <vxe-column width="280" title="操作">
                <template slot-scope="scope">
                  <el-button type="text" icon="el-icon-view" size="small" @click="userSplit(scope.row)">人员拆分
                  </el-button>
                  <el-button type="text" icon="el-icon-view" size="small" @click="del(scope.row)">删除</el-button>
                  <!-- <el-button :disabled="!scope.row.id && scope.row.state != '0'" type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看明细</el-button> -->
                  <el-button type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">打印小票</el-button>
                  <el-button :disabled="(!scope.row.id && dataList.length > 1) ||  scope.row.state === '1'" type="text"
                             icon="el-icon-link" size="small" @click="unitCharges(scope.row)">收费
                  </el-button>
                </template>
              </vxe-column>
            </vxe-table>
          </div>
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
        <div class="drawer-footer flex justify-center align-center">
          <div class="drawer-footer-btns">
            <el-button size="mini" type="primary" :disabled="dataListSelections.length == 0" @click="splitRecordList()">
              合并
            </el-button>
            <el-button plain size="small" @click="handleClose()">关闭</el-button>
          </div>
        </div>
      </div>
    </el-drawer>
    <depChargesRecordDetail ref="depChargesRecordDetail"/>
    <userSplitList ref="userSplitList" @refreshList="refreshList"></userSplitList>
    <depChargesSF ref="depChargesSF" @refreshList="refreshList"></depChargesSF>
  </div>
</template>

<script>
import depChargesService from '@/api/charge/depChargesService'
import depChargesRecordDetail from './depChargesRecordDetail'
import userSplitList from './userSplitList'
import depChargesSF from './depChargesSF'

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
      ID: '',
      comName: '',
      batchName: '',
      dataListSelections: []
    }
  },
  components: {
    depChargesRecordDetail,
    userSplitList,
    depChargesSF
  },
  methods: {
    // 收费
    unitCharges (row) {
      this.$refs.depChargesSF.init(row)
      // let dataForm = row.id ? {id: row.id, comBatch: { id: row.comBatch.id }} : {comBatch: {
      //   id: row.comBatch.id
      // }}
      // this.$http({
      //   url: '/cost/companyBatchCost/unitCharges',
      //   method: 'post',
      //   data: dataForm
      // }).then(({data}) => {
      //   this.$message.success(data)
      //   this.refreshList()
      //   this.loading = false
      // })
    },
    /**
     * 2024/10/15 16:27
     * 作者：赵小赵先生
     * 单位拆分
     **/
    userSplit (row) {
      this.$refs.userSplitList.init(row.comBatch.id, row.id, row.state)
    },
    del (row) {
      if (row.state === '1') {
        this.$message.warning('已付费不能进行任何操作!')
        return
      }
      if (!row.id) {
        this.$message.warning('未拆分的组合不能进行删除!')
        return
      }
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        depChargesService.delete(row.comBatch.id, row.id).then(({data}) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    // 档案ID，进入入口参数（根据 入口+id 请求不同的接口）
    init (id, comName, batchName) {
      this.visible = true
      this.ID = id
      this.comName = comName
      this.batchName = batchName
      this.$nextTick(() => {
        this.refreshList()
      })
    },
    refreshList () {
      this.loading = true
      depChargesService.unitSplitList({
        comBatch: { id: this.ID },
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders
      }).then(({data}) => {
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    currentChangeHandle ({ currentPage, pageSize }) {
      console.log('🚀 ~ currentChangeHandle ~ currentPage, pageSize:', currentPage, pageSize)
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
    //  选中用于合并拆分
    handleCheckboxChange ({records}) {
      this.dataListSelections = records
    },
    //  全选合并拆分
    handleCheckAll ({records}) {
      this.dataListSelections = records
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
      this.$refs.depChargesRecordDetail.init(id)
    },
    // 合并
    splitRecordList (id) {
      let index = 0
      let ids = ''
      let sfalge = false
      let lfalge = false
      this.dataListSelections.map((item) => {
        let costState = item.state
        let leaveId = item.id
        if (costState === '1') {
          sfalge = true
        }
        if (leaveId === '') {
          lfalge = true
        }
        index++
        ids += "'" + leaveId + "',"
      })
      ids = ids.substring(0, ids.length - 1)
      if (index === 0) {
        this.$message.warning('请选者要合并的拆分组合!')
        return
      }
      if (index < 2) {
        this.$message.warning('请选择两个以上的要进行合并的拆分组合!')
        return
      }
      if (sfalge) {
        this.$message.warning('不能更改已收费的拆分组合!')
        return
      }
      if (lfalge) {
        this.$message.warning('请选择已拆分的组合!')
        return
      }

      let dataForm = {
        comBatchId: this.ID,
        leaveIds: ids
      }
      this.$confirm(`确定要把所选的拆分组合进行合并吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        depChargesService.splitRecordList(dataForm).then(({data}) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
      setTimeout(() => {
        this.loading = false
      }, 2000).bind(this)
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