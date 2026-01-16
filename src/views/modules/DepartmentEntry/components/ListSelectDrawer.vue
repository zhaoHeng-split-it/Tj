<template>
  <el-drawer
    title="标记重要异常"
    :visible.sync="visible"
    :size="drawerSize"
    @close="handleClose"
  >
    <div class="drawer-content">
      <div class="drawer-content-table">
        <el-table
          :data="tableData"
          v-loading="loading"
          size="small"
          ref="gridTable"
          height="366px"
          border
          @row-click="handleRowClick"
          @selection-change="selectionChangeHandle"
          style="width: 100%"
        >
          <el-table-column
            header-align="center"
            align="center"
            width="50"
            v-if="limit <= 1"
          >
            <template slot-scope="scope">
              <el-radio
                :label="scope.row.id"
                :value="
                  dataListAllSelections[0] && dataListAllSelections[0].id
                  "
                @change.native="getTemplateRow(scope.row)"
              >
                <span></span>
              </el-radio>
            </template>
          </el-table-column>
          <el-table-column
            type="selection"
            header-align="center"
            v-if="limit > 1"
            align="center"
            width="50"
          ></el-table-column>
          <el-table-column
            prop="symptom"
            header-align="center"
            align="center"
            label="症状"
          ></el-table-column>
          <el-table-column
            prop="type"
            header-align="center"
            align="center"
            label="分类"
          ></el-table-column>
        </el-table>
      </div>

      <!-- 分页组件 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pageNum"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        style="text-align: right;"
      >
      </el-pagination>
    </div>
    <div class="drawer-footer" style="margin-top: 20px; text-align: right;">
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确认</el-button>
    </div>
  </el-drawer>
</template>

<script>
export default {
  props: {
    limit: {
      type: Number,
      default: 999
    },
    // 抽屉尺寸（ElementUI抽屉属性）
    drawerSize: {
      type: [String, Number],
      default: '80%'
    }
  },
  data () {
    return {
      visible: false,
      loading: false, // 列表加载状态
      tableData: [], // 列表数据
      pageNum: 1,
      pageSize: 10,
      total: 0,
      itemId: '',
      dataListSelections: [],
      dataListAllSelections: [],
      itemInfo: {
        itemId: '',
        groupId: '',
        deptId: ''
      },
      selectIds: ''
    }
  },
  methods: {
    getTemplateRow (row) {
      this.dataListAllSelections = [row]
      this.dataListSelections = [row]
      this.$forceUpdate()
      this.$nextTick(() => {
        this.changePageCoreRecordData()
      })
    },
    init (item, data) {
      this.visible = true
      this.itemInfo = item
      this.selectIds = data
      this.loadListData()
    },
    setSelectRow () {
      if (!this.selectIds) {
        this.$refs.gridTable.clearSelection()
        return
      }
      this.$refs.gridTable.clearSelection()
      for (let i = 0; i < this.tableData.length; i++) {
        if (this.selectIds.indexOf(this.tableData[i].id) >= 0) {
          this.$refs.gridTable.toggleRowSelection(this.tableData[i], true)
        }
      }
    },
    handleRowClick (row) {
      if (this.limit === 1) {
        this.dataListAllSelections = [row]
        this.dataListSelections = [row]
        this.$nextTick(() => {
          this.changePageCoreRecordData()
        })
      } else {
        this.$refs.gridTable.toggleRowSelection(row)
      }
    },
    // 加载列表数据
    loadListData () {
      this.loading = true
      this.$http({
        url: '/item/significant/itemSignificantAbnormal/list',
        method: 'get',
        params: {
          item: {
            id: this.itemInfo.itemId
          },
          'current': this.pageNum,
          'size': this.pageSize
        }
      }).then(({data}) => {
        this.loading = false
        console.log(data)
        this.tableData = data.records
        this.total = data.total
        this.pageNo = data.current
        this.$nextTick(() => {
          this.setSelectRow()
        })
      })
    },

    // 分页 - 每页条数变化
    handleSizeChange (val) {
      this.pageSize = val
      this.loadListData()
    },
    // 分页 - 当前页变化
    handleCurrentChange (val) {
      this.pageNum = val
      this.loadListData()
    },
    // 取消按钮
    handleCancel () {
      this.visible = false
    },
    // 关闭抽屉（清空选中状态）
    handleClose () {
      this.visible = false
    },
    // 确认按钮 - 向父组件返回数据
    handleConfirm () {
      // 调用父组件方法并返回数据
      this.$emit('confirm', this.dataListAllSelections, this.itemInfo)
      // 关闭抽屉
      this.visible = false
    },
    // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val
      this.$nextTick(() => {
        this.changePageCoreRecordData()
      })
    },
    changePageCoreRecordData () {
      if (this.limit === 1) return
      // 标识当前行的唯一键的名称
      let idKey = 'id'
      let that = this
      // 如果总记忆中还没有选择的数据，那么就直接取当前页选中的数据，不需要后面一系列计算
      if (this.dataListAllSelections.length <= 0) {
        this.dataListSelections.forEach(row => {
          that.dataListAllSelections.push(row)
        })
        return
      }
      // 总选择里面的key集合
      let selectAllIds = []
      this.dataListAllSelections.forEach(row => {
        selectAllIds.push(row[idKey])
      })
      let selectIds = []
      // 获取当前页选中的id
      this.dataListSelections.forEach(row => {
        selectIds.push(row[idKey])
        // 如果总选择里面不包含当前页选中的数据，那么就加入到总选择集合里
        if (selectAllIds.indexOf(row[idKey]) < 0) {
          that.dataListAllSelections.push(row)
        }
      })
      let noSelectIds = []
      // 得到当前页没有选中的id
      this.tableData.forEach(row => {
        if (selectIds.indexOf(row[idKey]) < 0) {
          noSelectIds.push(row[idKey])
        }
      })
      noSelectIds.forEach(id => {
        if (selectAllIds.indexOf(id) >= 0) {
          for (let i = 0; i < that.dataListAllSelections.length; i++) {
            if (that.dataListAllSelections[i][idKey] === id) {
              // 如果总选择中有未被选中的，那么就删除这条
              that.dataListAllSelections.splice(i, 1)
              break
            }
          }
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.drawer-content{
  padding: 16px;
  height: calc(100% - 46px - 50px);
  border-bottom: 1px solid #f0f0f0;
  .drawer-content-table {
    background: #fff;
    height: calc(100% - 90px);
  }
}
</style>