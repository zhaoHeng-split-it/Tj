// 科室录入-结果模板增删改查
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
        <!-- <div class="drawer-title">结果模板</div> -->
        <div class="drawer-top flex justify-between">
          <div class="drawer-title">结果模板</div>
          <div class="drawer-close" style="cursor: pointer;" @click="handleClose">
            <i class="el-icon-close"></i>
          </div>
        </div>
        <el-form :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="init()" @submit.native.prevent>
          <!-- 搜索框-->
          <el-form-item label="性别:" prop="sex">
            <el-select
              v-model="searchForm.sex"
              style="width: 80px"
              size="mini"
              clearable
              placeholder="请选择"
            >
              <el-option
                v-for="item in $dictUtils.getDictList('disease_gender')"
                :key="item.value"
                :label="item.label"
                :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="类型:" prop="templateType">
            <el-select
              v-model="searchForm.templateType"
              style="width: 80px"
              size="mini"
              clearable
              placeholder="请选择"
            >
              <el-option
                v-for="item in $dictUtils.getDictList('DICT_TEMPLATE_TYPE')"
                :key="item.value"
                :label="item.label"
                :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="内容:" prop="templateValue">
            <el-input style="width: 120px;" size="mini" v-model="searchForm.templateValue" placeholder="请输入内容" clearable></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" class="custom-button" @click="init()" size="mini">查询</el-button>
            <el-button @click="resetSearch()" size="mini">重置</el-button>
          </el-form-item>
        </el-form>
        
        <div class="drawer-table">
          <vxe-toolbar>
            <template #buttons>
              <el-row>
                <el-button
                  type="primary"
                  size="mini"
                  icon="el-icon-plus"
                  @click="add()"
                  >新建</el-button
                >
              </el-row>
            </template>
          </vxe-toolbar>
          <el-table
            :data="dataList"
            border
            size="mini"
            @selection-change="selectionChangeHandle"
            class="table"
            v-loading="loading">
<!--            <el-table-column type="selection" width="40px" align="center"></el-table-column>-->
            <el-table-column prop="commonUse" min-width="40px" label="是否常用" align="center">
              <template slot-scope="scope">
                <el-checkbox v-model="scope.row.commonUse" @change="changeUse(scope.$index)"></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column prop="templateType" min-width="40px" label="类型" align="center">
              <template slot-scope="scope">
                {{ $dictUtils.getDictLabel("DICT_TEMPLATE_TYPE", scope.row.templateType, '-') }}
              </template>
            </el-table-column>
            <el-table-column prop="templateValue"
                             min-width="120px"
                             label="内容" align="center"></el-table-column>
            <el-table-column fixed="right" width="200px" label="操作" align="center">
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
            <!-- <el-button
              class="btn-style"
              type="primary"
              size="small"
              @click="doSubmit()"
              >确认</el-button
            > -->
          </div>
        </div>
      </div>
      <!-- 增、删、改、查小结模板 -->
    <DepartmentEntryNewResult @refreshData="init" ref="departmentEntryNewResult" />
    </el-drawer>
</template>

<script>
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
import DepartmentEntryNewResult from './DepartmentEntry-newResult'
export default {
  components: {
    DepartmentEntryNewResult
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
        sex: '',
        templateType: '',
        templateValue: ''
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
        departmentEntryService.resultList({
          'current': this.pageNo,
          'size': this.pageSize,
          itemId: this.id,
          ...this.searchForm
        }).then(({ data }) => {
          data.records.map((item) => {
            item.commonUse = item.commonUse === '1'
          })
          this.total = data.total
          this.dataList = data.records
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      })
    },
    // 新增
    add () {
      this.$refs.departmentEntryNewResult.init('add', '', this.id)
    },
    // 查看
    view (id) {
      this.$refs.departmentEntryNewResult.init('view', id, '')
    },
    // 编辑
    edit (id) {
      this.$refs.departmentEntryNewResult.init('edit', id, '')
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
        departmentEntryService.deleteResult(ids).then(({ data }) => {
          this.$message.success(data)
          this.init()
          this.loading = false
        })
      })
    },
    // 是否常用
    changeUse (index) {
      var obj = {
        id: '',
        itemId: '', // 项目id
        templateValue: '', // 模板内容
        templateTsValue: '', // 提示内容
        templateType: '', // 模板类型
        isPositive: '', // 是否阳性(1是 0否)
        commonUse: true, // 是否常用
        sex: '', // 性别
        dispOrder: 0
      }
      obj = this.recover(obj, this.dataList[index])
      obj.commonUse = obj.commonUse === true ? '1' : '0' // 取相反的
      this.loading = true
      departmentEntryService.saveResult(obj).then(({ data }) => {
        this.$message({
          message: data,
          type: 'success'
        })
        this.init()
        this.loading = false
      }).catch(() => {
        this.loading = false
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
    // 重置
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.init()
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
  // .drawer-title {
  //   color: #242424;
  //   height: 56px;
  //   line-height: 56px;
  //   box-shadow: 0px -1px 0px 0px #f0f0f0 inset;
  //   padding-left: 16px;
  // }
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
  .query-form{
    padding: 16px 0 0 16px
  }
  .drawer-table {
    background: #fff;
    height: calc(100% - 46px - 50px - 56px);
    padding: 0 16px 16px;
    border-bottom: 1px solid #f0f0f0;
    .table {
      height: calc(100% - 50px - 45px);
    }
  }
  ::v-deep .el-form-item{
    margin-bottom: 0px;
  }
  .drawer-footer {
    padding: 0 16px;
    height: 50px;
  }
}
</style>
