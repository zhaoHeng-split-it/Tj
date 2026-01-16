<!-- 体检人员回收 -->
<template>
  <div>
    <el-dialog width="80%" title="人员回收站" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible" @close = "closeDialog">
      <el-form :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <!-- 搜索框-->
        <el-form-item prop="recordId" label="体检编号">
          <el-input size="small" v-model="searchForm.recordId" placeholder="体检编号" clearable></el-input>
        </el-form-item>
        <el-form-item prop="realName" label="姓名">
          <el-input size="small" v-model="searchForm.realName" placeholder="姓名" clearable></el-input>
        </el-form-item>
        <el-form-item prop="date" label="删除时间">
          <el-date-picker
            size="mini"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
            placeholder="请选择..."
            v-model="searchForm.date"
            type="daterange">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="small">查询</el-button>
          <el-button @click="resetSearch()" size="small">重置</el-button>
        </el-form-item>
      </el-form>
      <el-table :data="dataList" border size="mini" v-loading="loading" @selection-change="selectionChangeHandle">
        <el-table-column type="selection" header-align="center" align="center" width="50"> </el-table-column>
        <el-table-column type="index" label="序号" width="50"> </el-table-column>
        <el-table-column prop="id" label="体检编号" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="archive.realName" label="姓名" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="archive.sex" label="性别" align="center">
          <template slot-scope="scope">
            {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.archive.sex, '-') }}
          </template>
        </el-table-column>
        <el-table-column prop="age" label="年龄" align="center"> </el-table-column>
        <el-table-column prop="archive.birthday" label="出生日期" align="center"> </el-table-column>
        <el-table-column prop="sysUser.name" label="删除人姓名" align="center"> </el-table-column>
        <el-table-column prop="tjState" label="体检状态" align="center">
          <template slot-scope="scope">
            {{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')}}
          </template>
        </el-table-column>
        <el-table-column prop="deleteDate" label="删除时间" align="center" width="150" show-overflow-tooltip> </el-table-column>
        <el-table-column header-align="center" align="center" fixed="right" width="200" label="操作">
          <template slot-scope="scope">
            <el-button type="text" icon="el-icon-refresh-left" size="small" @click="recovery(scope.row.id)">恢复体检人员</el-button>
            <el-button type="text" icon="el-icon-refresh-left" size="small" @click="del(scope.row.id)">彻底删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination 
        @size-change="sizeChangeHandle" 
        @current-change="currentChangeHandle" 
        :current-page="pageNo" 
        :page-sizes="[10, 20, 50, 100]" 
        :page-size="pageSize" 
        :total="total" background layout="->, total, prev, pager, next, sizes, jumper"> 
      </el-pagination>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="recovery()" :disabled="dataListSelections.length == 0" size="small">人员批量恢复</el-button>
        <el-button @click="closeDialog" size="small">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import personnelManagementService from '@/api/management/personnelManagementService'
export default {
  data () {
    return {
      searchForm: {
        recordId: '',
        realName: '',
        date: []
      },
      visible: false,
      dataList: [],
      pageNo: 1,
      pageSize: 10,
      dataListSelections: [],
      total: 0,
      loading: false
    }
  },
  components: {},
  methods: {
    init () {
      this.visible = true
      this.$nextTick(() => {
        this.$refs.searchForm.resetFields()
        this.refreshList()
      })
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      personnelManagementService.list({
        'current': this.pageNo,
        'size': this.pageSize,
        'beginDeleteDate': this.searchForm.date[0] ? this.searchForm.date[0] + ' 00:00:00' : '',
        'endDeleteDate': this.searchForm.date[1] ? this.searchForm.date[1] + ' 23:59:59' : '',
        ...this.lodash.omit(this.searchForm, ['date'])
      }).then(({ data }) => {
        // if (data && data.success) {
        this.dataList = data.records
        this.total = data.total
        this.loading = false
        // }
      })
    },
    // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val
    },
    // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageNo = 1
      this.refreshList()
    },
    // 当前页
    currentChangeHandle (val) {
      this.pageNo = val
      this.refreshList()
    },
    // 重置
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    closeDialog () {
      this.$emit('refreshDataList')
      this.visible = false
    },
    // 表单提交
    recovery (id) {
      let ids = id || this.dataListSelections.map(item => item.id).join(',')
      this.loading = true
      personnelManagementService.change({
        'ids': ids
      }).then(({ data }) => {
        this.$message.success(data)
        this.refreshList()
      })
    },
    // 彻底删除
    del (id) {
      this.$confirm(`确定彻底删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        personnelManagementService.physicalDelete(id).then(({ data }) => {
          this.$message.success(data)
          this.refreshList()
        })
      })
    }
  }
}
</script>
