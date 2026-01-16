<template>
  <el-drawer
    :visible.sync="visible"
    size="52%"
    direction="ltr"
    :withHeader="false"
    :modal="isModal"
    class="individualIndex-drawer"
    :before-close="handleBeforeClose"
    :destroy-on-close="true"
    append-to-body
  >
    <div class="height-100 width-100">
      <div class="drawer-header flex justify-between">
        <div class="drawer-header-title">选择组合项目</div>
        <div
          class="drawer-header-close"
          @click="handleClose"
        >
          <i class="el-icon-close"></i>
        </div>
      </div>
      <div
        class="drawer-content"
        v-if="visible"
      >
        <el-row  style="height: 98%">
          <el-col  :span="19" style="height: 100%">
            <div class="drawer-content-search">
              <el-form
                size="small"
                :inline="true"
                class="query-form"
                ref="searchFormProject"
                :model="searchFormProject"
                @keyup.enter.native="refreshList()"
                @submit.native.prevent
              >
                <!-- 搜索框-->
                <el-form-item prop="groupName">
                  <el-input
                    size="small"
                    v-model="searchFormProject.groupName"
                    placeholder="请输入组合项目"
                    clearable
                  ></el-input>
                </el-form-item>
                <el-form-item prop="deptId">
                  <el-select
                      v-model="searchFormProject.deptId"
                      placeholder="所属科室"
                      size="small"
                      style="width: 100%"
                      clearable
                  >
                    <el-option
                        v-for="item in tjDeptList"
                        :key="item.id"
                        :label="item.deptName"
                        :value="item.id"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item>
                  <el-button
                    type="primary"
                    @click="refreshList()"
                    size="small"
                    icon="el-icon-search"
                  >查询</el-button>
                  <el-button
                    @click="resetSearch()"
                    size="small"
                    icon="el-icon-refresh-right"
                  >重置</el-button>
                </el-form-item>
              </el-form>
            </div>
            <div
              class="drawer-content-table"
              v-if="visible"
            >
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
                :expand-config="{
                visibleMethod: visibleMethod
            }"
                :sort-config="{ remote: true }"
                :tree-config="{ transform: false,expandRowKeys: expandRowKeys }"
                :data="dataList"
                :checkbox-config="{
              reserve: true, // 是否保留勾选状态
              checkRowKeys: GroupId,
              checkMethod: ({row}) => {
                if (type === 'kslr') {
                  if (!groupIds.includes(row.id)) {  // 保留勾选状态且不可操作
                    return row.id
                  }
                } else {
                  return row.id
                }
              }
            }"
                @checkbox-all="selectAllCheckboxChange"
                @checkbox-change="selectAllEvent"
                :row-config="{
              keyField: 'id'
            }"
                header-align="center"
                align="center"
              >
                <vxe-column
                  field="deptName"
                  width="110"
                  title="科室名称"
                  tree-node
                >
                  <template slot-scope="scope">
                    <span style="font-weight: 700">{{scope.row.deptName}}</span>
                  </template>
                </vxe-column>
                <vxe-column
                  field="name"
                  width="150"
                  title="组合项目名称"
                >
                  <template slot-scope="scope">
                    <span style="font-weight: 700">{{scope.row.name}}</span>
                  </template>
                </vxe-column>
                <vxe-column
                  type="expand"
                  title="项目"
                >
                  <template #content="{ row }">
                    <vxe-grid
                      style="padding: 16px 50px 16px 30px"
                      width="50%"
                      border
                      resizable
                      show-header-overflow
                      show-overflow
                      highlight-hover-row
                      max-height="300"
                      :columns="columns"
                      :data="row.items"
                      header-align="center"
                      align="center"
                    >
                      <template #sex_default="{ row }">
                        <span style="font-weight: 700">{{ $dictUtils.getDictLabel('disease_gender', row.sex, '-') }}</span>
                      </template>
                    </vxe-grid>
                  </template>
                </vxe-column>
                <vxe-column
                  type="checkbox"
                  width="60px"
                ></vxe-column>
                <vxe-column
                  field="price"
                  min-width="80"
                  title="单价"
                >
                  <template slot-scope="scope">
                    <span style="font-weight: 700">{{scope.row.price}}</span>
                  </template>
                </vxe-column>
              </vxe-table>
            </div>
          </el-col>
          <el-col :span="5" style="height: 100%;overflow: auto">
            已选组合项目：
            <el-tag size="medium" v-for="(item, index) in selectProject" :key="item.id">{{index + 1 }}、{{item.name}}</el-tag>
          </el-col>
        </el-row>

      </div>
      <div class="drawer-footer flex justify-end align-center">
        <div class="drawer-footer-btns">
          <el-button
            class="btn-style"
            plain
            size="small"
            @click="handleClose()"
          >关闭</el-button>
          <el-button
            class="btn-style"
            type="primary"
            size="small"
            @click="doSubmit()"
          >确认</el-button>
        </div>
      </div>
    </div>
  </el-drawer>
</template>

<script>
import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'
export default {
  data () {
    return {
      selectProject: [],
      expandRowKeys: [],
      method: '',
      loading: false,
      // 展示当前抽屉-选择套餐
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: false,
      // 选择套餐筛选
      searchFormProject: {
        groupName: '',
        deptId: ''
      },
      dataList: [],
      sex: '',
      tjDeptList: [],
      GroupId: [],
      // 项目子节点表格
      columns: [
        { type: 'seq', width: 60 },
        { field: 'itemName', title: '项目名称', 'min-width': 120 },
        {
          field: 'itemName',
          title: '体检性别',
          'min-width': 120,
          slots: {
            default: 'sex_default'
          }
        },
        { field: 'createDate', title: '创建时间', width: 200 }

      ]
    }
  },
  props: {
    groupIds: {
      type: Array,
      default: () => { return [] }
    },
    type: {
      type: String
    }
  },
  created () {
  },
  methods: {
    async init (sex) {
      this.visible = true
      this.sex = sex
      this.loading = true
      let { data } = await IndividualRegistrationService.tjDeptList({ size: -1 })
      this.tjDeptList = data.records
      this.GroupId = [...this.groupIds]
      this.selectProject = []
      this.resetSearch()
    },
    async refreshList () {
      let { data } = await IndividualRegistrationService.findItemGroup2({
        sex: this.sex,
        ...this.searchFormProject
      })
      data.forEach((item) => {
        item.id = item.deptId
      })
      this.dataList = data
      this.expandRowKeys = [data[0].id] || []
      this.$nextTick(() => {
        this.$refs.table.reloadData(data).then(() => {
          this.selectProject = this.$refs.table.getCheckboxRecords()
        })
        this.loading = false
      })
    },
    handleRefresh () {
    },
    // 清除表格选中行
    handleClearAll () {
      this.$refs.table.clearCheckboxRow()
    },
    // 点击遮罩层是否关闭当前弹窗
    handleBeforeClose (done) {
      if (this.GroupId.length) {
        this.$confirm(`确定关闭吗?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          done()
        })
      } else {
        done()
      }
    },
    handleClose () {
      this.handleClearAll()
      this.visible = false
    },
    async doSubmit () {
      this.loading = true
      let { data } = await IndividualRegistrationService.findItemGroup2({
        sex: this.sex,
        groupName: '',
        deptId: ''
      })
      let dataList = []
      let groupIds = []
      for (let index = 0; index < data.length; index++) {
        const element = data[index]
        let list = element.children.filter(item => {
          if (this.GroupId.includes(item.id)) {
            item.groupName = item.name
            return item
          }
        })
        let ids = list.map(item => item.id)
        dataList = [...dataList, ...list]
        groupIds = [...groupIds, ...ids]
      }
      this.$emit('checkList', {
        list: dataList, // 选中列表
        ids: groupIds // 选中id
      })
      this.visible = false
    },
    async resetSearch () {
      this.searchFormProject.deptId = ''
      this.searchFormProject.groupName = ''
      await this.refreshList()
    },
    // 获取树形数据的id 返回一个list
    collectIds (tree) {
      const result = []
      function traverse (node) {
        if (node.id) {
          result.push(node.id)
        }
        if (node.children && node.children.length > 0) {
          node.children.forEach(child => traverse(child))
        }
      }
      if (Array.isArray(tree)) {
        tree.forEach(node => traverse(node))
      } else {
        traverse(tree)
      }
      return result
    },
    selectAllEvent ({ records, checked, row }) {
      let ids = this.collectIds(row)
      console.log(ids)
      if (!checked) {
        this.GroupId = this.GroupId.filter(item => !ids.includes(item))
        this.selectProject = this.selectProject.filter(item => !ids.includes(item.id))
      } else {
        this.GroupId = [...new Set([...this.GroupId, ...ids])]
        this.selectProject = [...new Set([...this.selectProject, ...records])]
        // 合并两个数组
        const combined = [...this.selectProject, ...records]
        // 根据id去重
        this.selectProject = combined.filter((item, index, self) => {
          // 找到当前item在数组中第一次出现的索引
          return self.findIndex(t => t.id === item.id) === index
        })
        this.selectProject = this.selectProject.filter(item => !item.deptName)
      }
    },
    selectAllCheckboxChange (checked) {
      const { records } = checked
      let ids = records.map(item => item.id)
      this.GroupId = [...new Set([...this.GroupId, ...ids])]
      if (!this.GroupId) {
        this.$refs.xTable.setCheckboxRow(this.GroupId, true)
      }
    },
    // 是否展示项目展开按钮
    visibleMethod ({ column, columnIndex, row, rowIndex }) {
      // rowIndex == -1 && row.items 存在
      return rowIndex < 0 && row.items.length > 0
    }
  }
}
</script>

<style scoped lang="scss">
.individualIndex-drawer {
  .drawer-header {
    padding: 12px 16px;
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
    padding: 16px;
    height: calc(100% - 46px - 50px);
    border-bottom: 1px solid #f0f0f0;
    .drawer-content-prompt {
      padding: 6px 16px;
      color: #548aff;
      font-size: 14px;
      margin-bottom: 12px;
      .drawer-prompt-text {
        margin-right: 16px;
      }
      .drawer-prompt-btn {
        cursor: pointer;
      }
    }
    .drawer-content-table {
      background: #fff;
      height: calc(100% - 50px);
    }
  }
  .drawer-footer {
    padding: 0 16px;
    height: 50px;
  }
}
.drawer-content-table{
  ::v-deep thead{
    color: #000;
    font-size: 16px;
  }
}
</style>
