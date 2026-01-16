<!-- 单位回收站 -->
<template>
  <div>
    <el-dialog title="单位回收站" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <!-- 搜索框-->
        <el-form-item prop="name">
          <el-input size="small" v-model="searchForm.name" placeholder="单位名称" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="small">查询</el-button>
          <el-button @click="resetSearch()" size="small">重置</el-button>
        </el-form-item>
      </el-form>
      <el-table :data="dataList" border size="mini" v-loading="loading" class="table">
        <el-table-column type="index" label="序号" width="50"> </el-table-column>
        <el-table-column prop="name" label="单位名称" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="comBm" label="单位编号" align="center"> </el-table-column>
        <el-table-column prop="contact" label="联系人" align="center"> </el-table-column>
        <el-table-column prop="contactTel" label="联系电话" align="center"> </el-table-column>
        <el-table-column prop="createDate" label="创建时间" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column header-align="center" align="center" fixed="right" width="80" label="操作">
          <template slot-scope="scope">
            <el-button type="text" icon="el-icon-refresh-left" size="small" @click="recovery(scope.row.id)">恢复</el-button>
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
        <el-button @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import groupInspectionService from '@/api/groupInspection/groupInspectionService'
export default {
  data () {
    return {
      searchForm: {
        name: ''
      },
      visible: false,
      dataList: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      loading: false
    }
  },
  components: {},
  methods: {
    init () {
      this.visible = true
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      groupInspectionService.list({
        'current': this.pageNo,
        'size': this.pageSize,
        'delFlag': '1',
        zybComName: '1',
        ...this.searchForm
      }).then(({ data }) => {
        // if (data && data.success) {
        this.dataList = data.records
        this.total = data.total
        this.loading = false
        // }
      })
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
    // 表单提交
    recovery (id) {
      this.loading = true
      groupInspectionService.change({
        'ids': id,
        'status': 0
      }).then(({ data }) => {
        this.loading = false
          // this.visible = false
        this.refreshList()
        this.$emit('refreshDataList')
      })
    }
  }
}
</script>
