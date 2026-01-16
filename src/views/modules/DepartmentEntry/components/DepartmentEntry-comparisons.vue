// 科室录入-历次对比
<template>
  <el-drawer
    :visible.sync="visible"
    size="70%"
    :withHeader="false"
    :modal="isModal"
    class="el-drawer-right"
    :before-close="handleBeforeClose"
    :destroy-on-close="true"
    append-to-body
  >
    <div class="height-100 width-100">
      <div class="drawer-top flex justify-between">
        <div class="drawer-title">体检记录历次对比</div>
        <div class="drawer-close" style="cursor: pointer;" @click="handleClose">
          <i class="el-icon-close"></i>
        </div>
      </div>
      <el-form :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="infoList()" @submit.native.prevent>
        <!-- 搜索框-->
        <el-form-item prop="deptId" label="科室:">
          <el-select
            clearable
            size="mini"
            v-model="searchForm.deptId"
            placeholder="请选择"
            style="width: 100px"
          >
            <el-option key="" label="全部" value=""></el-option>
            <el-option
              v-for="item in classList"
              :key="item.id"
              :label="item.deptName"
              :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="" prop="recordArr">
          <el-checkbox-group v-model="searchForm.recordArr">
            <el-checkbox :label="item.id" v-for="(item, index) in physicalList" :key="index"></el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="custom-button" @click="infoList()" size="mini">查询</el-button>
          <el-button @click="resetSearch()" size="mini">重置</el-button>
        </el-form-item>
      </el-form>
      <div class="drawer-table" ref="drawer-table">
        <el-table
          :data="dataList"
          border
          size="mini"
          style="min-height: 300px;"
          :max-height="maxHeight"
          class="table"
          v-loading="loading">
          <el-table-column prop="itemName" min-width="120px" label="项目名称" align="center" show-overflow-tooltip></el-table-column>
          <el-table-column v-for="(item, index) in tjIds" :key="index" :prop="item" min-width="120px" :label="item" align="center" show-overflow-tooltip></el-table-column>
        </el-table>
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
        </div>
      </div>
    </div>
  </el-drawer>
</template>

<script>
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
export default {
  components: {
  },
  mounted () {
    this.$nextTick(() => {
      // console.log(this.$refs.searchForm)
      // var test = this.$refs['drawer-table'].clientHeight
      // console.log(test)
    })
  },
  data () {
    return {
      method: '',
      loading: false,
      maxHeight: 0, // table的最大高度
      recordId: '', // 当前记录id(本次记录id)
      archiveId: '', // 当前档案号
      // 展示当前抽屉
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: true,
      // 选择套餐筛选
      searchForm: {
        deptId: '',
        recordArr: []
      },
      classList: [], // 科室数据
      physicalList: [], // 体检编号数据
      dataListSelections: [], // 多选
      dataList: [],
      tjIds: [] // 展示的体检号
    }
  },
  methods: {
    init (recordId, archiveId) {
      this.recordId = recordId
      this.visible = true
      this.$nextTick(() => {
        this.$refs.searchForm.resetFields()
        this.searchForm.recordArr = []
        this.searchForm.deptId = ''
        this.maxHeight = this.$refs['drawer-table'].clientHeight
        this.searchForm.recordArr.push(this.recordId)
        this.getPhysicalData(archiveId)
        this.getClassData()
        this.infoList()
      })
    },
    // 查询列表信息
    infoList () {
      this.loading = true
      this.tjIds = []
      if (this.searchForm.recordArr.length <= 0) { // 如果一个没勾，给他赋值当前体检id
        this.searchForm.recordArr.push(this.recordId)
      }
      let ids = this.searchForm.recordArr.join(',')
      departmentEntryService.comparisonsList({
        ids: ids,
        recordId: this.recordId, // 本次记录id
        deptId: this.searchForm.deptId
      }).then(({ data }) => {
        this.dataList = data
        var firstData = {...this.lodash.omit(data[0], 'itemName')}
        for (var key in firstData) {
          this.tjIds.push(key)
        }
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    // 获取“科室”数据
    getClassData () {
      departmentEntryService.classList({size: -1}).then(({ data }) => {
        this.classList = data.records
      })
    },
    // 获取“体检编号”数据
    getPhysicalData (id) {
      departmentEntryService.physicalList({
        archive: {
          id: id
        }
      }).then(({ data }) => {
        this.physicalList = data.records
      })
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
      this.searchForm.recordArr = []
      this.searchForm.deptId = ''
      this.infoList()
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
  // .drawer-title {
  //   color: #242424;
  //   height: 56px;
  //   line-height: 56px;
  //   box-shadow: 0px -1px 0px 0px #f0f0f0 inset;
  //   padding-left: 16px;
  // }
  .query-form{
    padding: 16px 0 0 16px
  }
  .drawer-table {
    background: #fff;
    height: calc(100% - 170px);
    padding: 0 16px 16px;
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
