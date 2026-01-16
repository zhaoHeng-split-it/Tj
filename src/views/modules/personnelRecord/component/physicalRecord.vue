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
          <div class="drawer-header-title">体检记录列表</div>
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
              show-overflow
              highlight-hover-row
              :menu-config="{}"
              :print-config="{}"
              :import-config="{}"
              :export-config="{}"
              @sort-change="sortChangeHandle"
              :sort-config="{ remote: true }"
              :data="dataList"
              :checkbox-config="{}"
              header-align="center"
              align="center"
            >
              <vxe-column type="seq" width="40"></vxe-column>
              <vxe-column type="checkbox" width="40px"></vxe-column>
              <vxe-column field="id" min-width="180" title="体检编号">
              </vxe-column>
              <vxe-column field="archive.realName" min-width="80" title="姓名">
              </vxe-column>
              <vxe-column field="archive.sex" min-width="80" title="性别">
                <template slot-scope="scope">
                  {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.archive.sex, '-') }}
                </template>
              </vxe-column>
              <vxe-column field="age" min-width="80" title="年龄">
              </vxe-column>
              <vxe-column field="tjType" min-width="80" title="体检类型">
                <template slot-scope="scope">
                  {{ $dictUtils.getDictLabel('DICT_TJ_TYPE', scope.row.tjType, '-') }}
                </template>
              </vxe-column>
              <vxe-column field="tjDate" min-width="80" title="体检日期">
              </vxe-column>
              <vxe-column width="100" title="操作">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    icon="el-icon-view"
                    size="small"
                    @click="view(scope.row.id)"
                    >查看</el-button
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
            <el-button
              :disabled="dataList.length == 0"
              type="primary"
              size="small"
              @click="allPrevious()"
              >历次对比</el-button
            >
            <el-button plain size="small" @click="handleClose()"
              >关闭</el-button
            >
          </div>
        </div>
      </div>
    </el-drawer>
    <physicalRecordContrast ref="physicalRecordContrast" />
  </div>
</template>

<script>
import personnelRecordService from '@/api/personnelRecord/personnelRecordService'
import physicalRecordContrast from './physicalRecordContrast'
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
      }
    }
  },
  components: {
    physicalRecordContrast
  },
  methods: {
    // 档案ID，进入入口参数（根据 入口+id 请求不同的接口）
    init (id) {
      this.visible = true
      this.$nextTick(() => {
        this.filesId = id
        this.refreshList()
      })
    },
    refreshList () {
      personnelRecordService.findRecordList({
        id: this.filesId
      }).then(({ data }) => {
        this.dataList = data.records
        this.tablePage.total = data.total
      }).catch(() => {

      })
    },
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
    // 登记体检弹窗
    handleBeforeClose (done) {
      done()
    },
    // 关闭弹窗
    handleClose () {
      this.visible = false
    },
    // 历次对比
    allPrevious () {
      let ids = this.$refs.table.getCheckboxRecords().map(item => {
        return item.id
      }) || []
      if (ids.length >= 2) {
        this.$refs.physicalRecordContrast.init(ids.join(','))
      } else {
        this.$message.warning('请选择2条以上对比记录')
      }
    },
    // 查看体检记录
    view (id) {
      this.$refs.physicalRecordContrast.init(id)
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