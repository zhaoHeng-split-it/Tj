// 科室录入-选择结果模板
<template>
  <div>
    <el-dialog
      :title="title"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
      append-to-body
    >
      <div>
        <el-table
          :data="dataList"
          border
          size="mini"
          style="height: 404px;"
          max-height="404"
          @selection-change="selectionChangeHandle"
          class="table"
          v-loading="loading">
          <el-table-column type="selection" width="40px" align="center"></el-table-column>
          <el-table-column prop="templateValue" min-width="120px" label="内容" align="center" show-overflow-tooltip></el-table-column>
        </el-table>
        <el-pagination
          @size-change="sizeChangeHandle"
          :pager-count="7"
          @current-change="currentChangeHandle"
          :current-page="pageNo"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="pageSize"
          :total="total"
          style="height: 50px"
          background
          layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button
          size="small"
          type="primary"
          v-if="method != 'view'"
          @click="doSubmit()"
          v-noMoreClick
          >确定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
export default {
  data () {
    return {
      id: '',
      title: '选择结果模板',
      // 展示当前弹窗
      visible: false,
      loading: false,
      pageNo: 1,
      pageSize: 10,
      total: 0,
      orderBy: '',
      dataListSelections: [], // 多选
      dataList: [],
      dataRules: {},
      method: ''
    }
  },
  methods: {
    init (id) {
      this.id = id || this.id
      this.visible = true
      this.$nextTick(() => {
        this.loading = true
        departmentEntryService.resultList({
          'current': this.pageNo,
          'size': this.pageSize,
          itemId: this.id,
          commonUse: '1'
        }).then(({ data }) => {
          this.dataList = data.records
          this.total = data.total
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      })
    },
    // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageNo = 1
      this.init()
    },
    // 当前页
    currentChangeHandle (val) {
      this.pageNo = val
      this.init()
    },
    // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val
    },
    // 排序
    sortChangeHandle (obj) {
      if (obj.order === 'ascending') {
        this.orderBy = obj.prop + ' asc'
      } else if (obj.order === 'descending') {
        this.orderBy = obj.prop + ' desc'
      } else {
        this.orderBy = ''
      }
      this.init()
    },
    handleClose () {
      this.visible = false
    },
    doSubmit () {
      let text = this.dataListSelections.map(item => {
        return item.templateValue
      }).join(',')
      this.$emit('getResult', text)
      this.visible = false
    }
  }
}
</script>

<style>
</style>