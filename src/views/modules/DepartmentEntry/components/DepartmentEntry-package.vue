// 科室录入-小结模板删改查，选择
<template>
  <el-drawer
      :visible.sync="visible"
      size="45%"
      :withHeader="false"
      :modal="isModal"
      class="el-drawer-right"
      :before-close="handleBeforeClose"
      :destroy-on-close="true"
      append-to-body
    >
      <div class="height-100 width-100">
        <div class="drawer-top flex justify-between">
          <div class="drawer-title">科室小结模版</div>
          <div class="drawer-close" style="cursor: pointer;" @click="handleClose">
            <i class="el-icon-close"></i>
          </div>
        </div>
        <div class="drawer-table">
          <el-table
            :data="dataList"
            border
            size="mini"
            @selection-change="selectionChangeHandle"
            class="table"
            v-loading="loading">
            <el-table-column type="selection" width="40px" align="center"></el-table-column>
            <el-table-column prop="content" min-width="180" label="内容" align="center"></el-table-column>
            <el-table-column prop="dept.deptName" min-width="60" label="科室" align="center"></el-table-column>
            <el-table-column prop="right" width="200px" label="操作" align="center">
              <template slot-scope="scope">
                <el-button
                  type="text"
                  icon="el-icon-view"
                  size="small"
                  @click="view(scope.row.id)"
                  >查看</el-button
                >
                <el-button
                  type="text"
                  icon="el-icon-edit-outline"
                  size="small"
                  @click="edit(scope.row.id)"
                  >编辑</el-button
                >
                <el-button
                  type="text"
                  style="color: #ff4d4f;"
                  icon="el-icon-delete"
                  size="small"
                  @click="del(scope.row.id)"
                  >删除</el-button
                >
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            @size-change="sizeChangeHandle"
            :pager-count="7"
            @current-change="currentChangeHandle"
            :current-page="pageNo"
            :page-sizes="[10, 20, 50, 100]"
            :page-size="pageSize"
            :total="total"
            class="flex align-end"
            style="height: 50px"
            background
            layout="total, sizes, prev, pager, next, jumper">
          </el-pagination>
        </div>
        <div class="drawer-footer flex justify-end align-center">
          <div class="drawer-footer-btns">
            <el-button
              class="btn-style"
              plain
              size="small"
              @click="handleClose()"
              >关闭</el-button
            >
            <el-button
              class="btn-style"
              type="primary"
              size="small"
              @click="doSubmit()"
              >确认</el-button
            >
          </div>
        </div>
      </div>
      <!-- 增、删、改、查小结模板 -->
    <DepartmentEntryNewTemplate @refreshData="init" ref="departmentEntryNewTemplate" />
    </el-drawer>
</template>

<script>
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
import DepartmentEntryNewTemplate from './DepartmentEntry-newTemplate'
export default {
  components: {
    DepartmentEntryNewTemplate
  },
  data () {
    return {
      method: '',
      loading: false,
      id: '',
      // 展示当前抽屉
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: true,
      // 选择套餐筛选
      searchForm: {
        name: ''
      },
      pageNo: 1,
      pageSize: 10,
      total: 0,
      orderBy: '',
      dataListSelections: [], // 多选
      dataList: [],
      sex: ''
    }
  },
  methods: {
    init (id) {
      this.id = id || this.id
      this.visible = true
      this.$nextTick(() => {
        this.loading = true
        departmentEntryService.templateList({
          'current': this.pageNo,
          'size': this.pageSize,
          dept: {
            id: this.id
          }
        }).then(({ data }) => {
          this.dataList = data.records
          this.total = data.total
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      })
    },
    // 查看
    view (id) {
      this.$refs.departmentEntryNewTemplate.init('view', id, {})
    },
    // 编辑
    edit (id) {
      this.$refs.departmentEntryNewTemplate.init('edit', id, {})
    },
    // 删除
    del (id) {
      let ids = id
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        departmentEntryService.deleteTemplate(ids).then(({ data }) => {
          this.$message.success(data)
          this.init()
          this.loading = false
        })
      })
    },
    // 每页数
    sizeChangeHandle (val) {
      console.log(val, '111')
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
      this.refreshList()
    },
    // 点击遮罩层是否关闭当前弹窗
    handleBeforeClose (done) {
      if (this.dataListSelections.length > 0) {
        this.$confirm(`关闭前是否提交当前选中数据?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.loading = true
          this.doSubmit()
          done()
        }).catch(() => {
          done()
        })
      } else {
        done()
      }
    },
    // 关闭
    handleClose () {
      this.visible = false
    },
    doSubmit () {
      let text = this.dataListSelections.map(item => {
        return item.content
      }).join(',')
      this.$emit('getSum', text)
      this.visible = false
    }
  }
}
</script>

<style lang="scss" scoped>
.el-drawer-right {
  .drawer-top {
    padding: 12px 16px;
    border-bottom: 1px solid #f0f0f0;
    .drawer-title {
      color: #242424;
    }
    .drawer-close {
      color: rgba($color: #000000, $alpha: 0.9);
      font-size: 16px;
    }
  }
  .drawer-table {
    background: #fff;
    height: calc(100% - 46px - 50px);
    padding: 16px;
    border-bottom: 1px solid #f0f0f0;
    .table {
      height: calc(100% - 50px);
    }
  }
  .drawer-footer {
    padding: 0 16px;
    height: 50px;
  }
}
</style>
