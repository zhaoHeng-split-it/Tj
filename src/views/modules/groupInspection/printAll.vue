<template>
  <el-drawer
          :visible.sync="visible"
          size="72%"
          :withHeader="false"
          :modal="true"
          class="el-drawer-self personnelRecord-drawer personnelRecord-archivesMerge"
          :before-close="handleBeforeClose"
          :destroy-on-close="true"
          append-to-body
          @close="drawerClose"
  >
    <div class="height-100 width-100" style="padding: 0 16px">
      <div class="drawer-header flex justify-between">
        <div class="drawer-header-title">报告打印</div>
        <div class="drawer-header-close" @click="handleClose">
          <i class="el-icon-close"></i>
        </div>
      </div>
      <el-form
              :inline="true"
              class="query-form"
              ref="searchForm"
              :model="searchForm"
              @keyup.enter.native="refreshList()"
              @submit.native.prevent
      >
        <!-- 搜索框-->
        <el-form-item label="体检号" prop="recordDTO.id">
          <el-input v-model="searchForm.recordDTO.id" size="mini"></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="searchForm.name" size="mini"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-select
                  clearable
                  size="mini"
                  v-model="searchForm.sex"
                  placeholder="请选择"
          >
            <el-option
                    v-for="item in $dictUtils.getDictList('DICT_SEX')"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="批次" prop="batchId">
          <el-select
                  clearable
                  size="mini"
                  v-model="searchForm.batchId"
                  placeholder="请选择"
                  @change="getGroupList"
          >
            <el-option
                    v-for="item in batchList"
                    :key="item.id"
                    :label="item.batchName"
                    :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="分组" prop="groupId">
          <el-select
                  clearable
                  size="mini"
                  v-model="searchForm.groupId"
                  placeholder="请选择"
          >
            <el-option
                    v-for="item in groupList"
                    :key="item.id"
                    :label="item.groupName"
                    :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="部门" prop="deptId">
          <el-select
                  clearable
                  size="mini"
                  v-model="searchForm.deptId"
                  placeholder="请选择"
          >
            <el-option
                    v-for="item in deptList"
                    :key="item.id"
                    :label="item.deptName"
                    :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item
                label="身份证"
                prop="archiveDTO.idCard"
                class="idCard-input"
        >
          <el-input v-model="searchForm.archiveDTO.idCard" size="mini" clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="打印报告" prop="isPrintGuideZj">
          <el-select v-model="searchForm.isPrintGuideZj" size="mini" placeholder="请选择">
            <el-option label="已打印" value="1"/>
            <el-option label="未打印" value="0"/>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button @click="refreshList()" type="primary" size="mini"
          >查询</el-button
          >
          <el-button @click="resetSearch()" size="mini">重置</el-button>
          <el-button @click="printSelect()" :disabled="!dataListSelections.length" type="success" size="mini"
          >打印</el-button
          >
        </el-form-item>
      </el-form>
      <div class="drawer-content">
        <el-table
                :data="dataList"
                border
                size="medium"
                @selection-change="selectionChangeHandle"
                v-loading="loading"
                class="table"
        >
          <el-table-column
                  fixed="left"
                  type="selection"
                  header-align="center"
                  align="center"
                  width="50"
                  :selectable="selectable"
          >
          </el-table-column>
          <el-table-column
                  fixed="left"
                  type="index"
                  label="序号"
                  width="50"
          ></el-table-column>
          <el-table-column
                  prop="id"
                  align="center"
                  show-overflow-tooltip
                  width="120"
                  label="体检编号"
          >
          </el-table-column>
          <el-table-column
                  prop="archive.realName"
                  label="真实姓名"
                  align="center"
                  width="120"
          >
          </el-table-column>
          <el-table-column prop="archive.sex" label="性别" align="center">
            <template slot-scope="scope">
              {{
                $dictUtils.getDictLabel('DICT_SEX', scope.row.archive.sex, '-')
              }}
            </template>
          </el-table-column>
          <el-table-column
                  prop="age"
                  label="年龄"
                  align="center"
                  show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
                  prop="archive.mobile"
                  label="电话号码"
                  align="center"
                  show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
                  prop="comBatch.batchName"
                  label="批次名称"
                  align="center"
                  show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
                  prop="comGroup.groupName"
                  label="分组名称"
                  align="center"
                  show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
                  prop="comDept.deptName"
                  label="部门名称"
                  align="center"
                  show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
                  prop="tjType"
                  label="体检类型"
                  align="center"
                  show-overflow-tooltip
          >
            <template slot-scope="scope">
              {{
                $dictUtils.getDictLabel('DICT_TJ_TYPE', scope.row.tjType, '-')
              }}
            </template>
          </el-table-column>
          <el-table-column prop="tjState" label="体检状态" align="center">
            <template slot-scope="scope">
              <span
                      v-if="scope.row.tjState === '0'"
                      class="mark_darkgoldenrod"
              >{{
                  $dictUtils.getDictLabel(
                      'DICT_TJ_STATE',
                      scope.row.tjState,
                      '-'
                  )
                }}</span
              >
              <span v-else-if="scope.row.tjState === '2'" class="mark_gray">{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
              <span
                      v-else-if="scope.row.tjState === '3'"
                      class="mark_crimson"
              >{{
                  $dictUtils.getDictLabel(
                      'DICT_TJ_STATE',
                      scope.row.tjState,
                      '-'
                  )
                }}</span
              >
              <span v-else-if="scope.row.tjState === '4'" class="mark_green">{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
              <span v-else-if="scope.row.tjState === '5'" class="mark_red">{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
              <span v-else-if="scope.row.tjState === '6'" class="mark_blue">{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
              <span v-else>{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="isEndSummary" label="总检状态" align="center">
            <template slot-scope="scope">
              <span
                      :class="[
                  scope.row.isEndSummary === '1' ? 'mark_green' : 'mark_red'
                ]"
              >{{
                  scope.row.isEndSummary === '0'
                      ? '未总检'
                      : scope.row.isEndSummary === '1'
                          ? '已总检'
                          : '已预总检'
                }}</span
              >
            </template>
          </el-table-column>
<!--          1 已审核 0 未审核-->
          <el-table-column prop="isSummaryApprove" label="总检审核" align="center">
            <template slot-scope="scope">
              <span
                      :class="[
                  scope.row.isSummaryApprove === '1' ? 'mark_green' : 'mark_red'
                ]"
              >{{
                  scope.row.isSummaryApprove === '0'
                      ? '未审核'
                      : '已审核'
                }}</span
              >
            </template>
          </el-table-column>
          <el-table-column prop="isPrintGuideZj" label="报告打印" align="center" show-overflow-tooltip>
            <template slot-scope="scope">
              <span :class="[scope.row.isPrintGuideZj === '1' ? 'mark_green' : 'mark_red']">{{ scope.row.isPrintGuideZj === '0' ? '未打印' : '已打印'}}</span>
            </template>
          </el-table-column>

          <el-table-column
                  prop="tjDate"
                  label="体检时间"
                  align="center"
                  width="150"
                  show-overflow-tooltip
          >
          </el-table-column>
        </el-table>
        <vxe-pager background size="small"
                   :current-page="tablePage.currentPage"
                   :page-size="tablePage.pageSize"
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
  </el-drawer>
</template>

<script>
import teamInspectionPersonnelService from '@/api/groupInspection/teamInspectionPersonnelService'

export default {
  data () {
    return {
      visible: false,
      searchForm: {
        id: '',
        batchId: '',
        recordDTO: {
          id: ''
        },
        archiveDTO: {
          idCard: ''
        },
        name: '',
        sex: '',
        groupId: '',
        deptId: '',
        isPrintGuideZj: ''
      },
      loading: false,
      dataList: [],
      dataListSelections: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: []
      },
      batchList: [],
      groupList: [],
      deptList: [],
      websocket: null
    }
  },
  computed: {
    reviewCount () {
      return this.$store.state.config.reviewCount
    }
  },
  methods: {
    printSelect () {
      let str = ''
      if (this.$route.query.pageType === 'zyb') {
        str = 'PLDYZYB|'
      } else {
        str = 'ZGPLDY|'
      }
      // this.loading = true
      this.websocket.send(str + this.dataListSelections.map(item => item.id).join(','))
      this.websocket.onmessage = (e) => {
        if (e.data === 'PrintSuccess') {
          // this.loading = false
          this.$message.success('打印完成')
        }
      }
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    selectable (row, index) {
      return row.step === '3'
      // 总检次数仅总检 根据总检状态判断
// isEndSummary === '0'? '未总检': scope.row.isEndSummary === '1' ? '已总检': '已预总检'
//       if (this.reviewCount === '0') {
//         return row.isEndSummary === '1'
//       } else {
//         return row.isSummaryApprove === '1'
//       }
    },
    // 获取部门列表
    getDeptList () {
      this.$http({
        url: `/company/companyDept/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.comId
        }
      }).then(({ data }) => {
        this.deptList = data.records
      })
    },
    // 获取分组列表
    getGroupList () {
      this.groupList = []
      this.searchForm.groupId = ''
      this.$http({
        url: `/company/companyGroup/list`,
        method: 'get',
        params: {
          size: -1,
          comBatchId: this.searchForm.batchId
        }
      }).then(({ data }) => {
        this.groupList = data.records
      })
    },
    // 获取批次列表
    getBatchList () {
      this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.searchForm.id
        }
      }).then(({ data }) => {
        this.batchList = data.records
      })
    },
    // 关闭弹窗
    handleClose () {
      // this.websocket.close()
      this.visible = false
    },
    init (id) {
      this.searchForm.id = id
      this.visible = true
      this.refreshList()
      this.getBatchList()
      this.getDeptList()
      this.websocket = new WebSocket('ws://127.0.0.1:8081')
      this.websocket.onopen = () => {
        this.websocket.send('SZHN')
      }
    },
    drawerClose () {
    },
    handleBeforeClose (done) {
      // this.loading = true
      this.websocket.close(3003, '手动断开')
      setTimeout(() => {
        this.websocket.onclose = () => {
          // this.loading = false
        }
        done()
      }, 100)
    },
    // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      teamInspectionPersonnelService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        ...this.searchForm
      }).then(({data}) => {
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      })
    },
    currentChangeHandle ({currentPage, pageSize}) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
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
  padding: 0;
  height: calc(100% - 170px);
}
.query-form {
  // height: 56px;
  padding-top: 0px;
  background-color: transparent;
  padding-left: 5px;
  ::v-deep .el-form-item {
    margin-bottom: 0px;
  }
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
</style>