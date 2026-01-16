<!-- 团检单位 -->
<template>
  <div class="content">
    <el-form :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
      <!-- 搜索框-->
      <el-form-item label="单位名称/编码:" prop="name">
        <el-input size="mini" v-model="searchForm.name" placeholder="请输入单位名称" clearable></el-input>
      </el-form-item>
      <!-- <el-form-item label="日期:" prop="name">
         <el-date-picker
            size="mini"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
            placeholder="请选择..."
            v-model="searchForm.name"
            type="daterange">
          </el-date-picker>
      </el-form-item> -->
      <el-form-item>
        <el-button class="custom-button" @click="refreshList()" size="mini">查询</el-button>
        <el-button @click="resetSearch()" size="mini">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 单位信息列表 -->
    <div class="contain border-primary">
      <el-table  height="calc( 100% - 56px - 36px)" :data="dataList" border size="medium" @selection-change="selectionChangeHandle" @sort-change="sortChangeHandle" v-loading="loading" class="table">
<!--        <el-table-column type="selection" header-align="center" align="center" width="50"> </el-table-column>-->
        <el-table-column type="index" label="序号" width="50"></el-table-column>
        <el-table-column prop="name" align="center" show-overflow-tooltip label="单位名称">
          <template slot-scope="scope">
            <el-link type="primary" :underline="false" v-if="hasPermission('groupInspection:groupInspection:edit')" @click="edit(scope.row.id)">{{ scope.row.name }}</el-link>
            <el-link type="primary" :underline="false" v-else-if="hasPermission('groupInspection:groupInspection:view')" @click="view(scope.row.id)">{{ scope.row.name }}</el-link>
            <span v-else>{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="code" label="单位编号" align="center"> </el-table-column>
        <el-table-column prop="comNum" label="团体编号" align="center"> </el-table-column>
        <el-table-column prop="comTel" label="单位电话" align="center"> </el-table-column>
        <el-table-column prop="contact" label="联系人" align="center"> </el-table-column>
        <el-table-column prop="contactTel" label="手机号" align="center"> </el-table-column>
        <el-table-column prop="createDate" label="创建时间" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column header-align="center" align="center" fixed="right" width="230" label="操作">
          <template slot-scope="scope">
            <el-button type="text" icon="el-icon-view" size="small" @click="printReport(scope.row.id)">打印报告</el-button>
            <el-button type="text" icon="el-icon-view" size="small" @click="printAll(scope.row.id)">批量打印</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle" :current-page="pageNo" :page-sizes="[10, 20, 50, 100]" :page-size="pageSize" :total="total" background layout="->,total, prev, pager, next, sizes, jumper"> </el-pagination>
    </div>
    <reportComponent ref="reportComponent"></reportComponent>
    <printAll ref="printAll"></printAll>
    <customGridSelect
      ref="customGridSelect"
      title="选择单位"
      placeholder="选择单位"
      labelName = 'batchName'
      labelValue = 'id'
      :value = "batchId"
      size="small"
      :limit = '1'
      @getValue='getValue'
      :columns="[
            {
              prop: 'batchName',
              label: '批次名称'
            }, {
              prop: 'regPnum',
              label: '正式登记人数'
            }, {
              prop: 'actualPnum',
              label: '体检完成人数'
            }
          ]"
      :searchs="[
            {
              prop: 'batchName',
              label: '批次名称'
            }
          ]"
      :dataListUrl="'/company/companyBatch/list?comId='+comId"
      queryEntityUrl="/company/companyBatch/queryById"
    ></customGridSelect>
  </div>
</template>

<script>
import GroupInspectionForm from './GroupInspectionForm'
import UnitRecycleBinDialog from './UnitRecycleBinDialog'
import groupInspectionService from '@/api/groupInspection/groupInspectionService'
import reportComponent from '@/components/reportComponent'
import printAll from './printAll.vue'
import customGridSelect from '@/components/gridSelectDialog/index.vue'

export default {
  data () {
    return {
      batchId: '',
      comId: '',
      searchForm: {
        name: '',
        code: ''
      },
      dataList: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      dataListSelections: [],
      loading: false
    }
  },
  components: {
    GroupInspectionForm,
    UnitRecycleBinDialog,
    reportComponent,
    printAll,
    customGridSelect
  },
  created () {
    this.refreshList()
  },
  activated () {
    this.refreshList()
  },
  methods: {
    getValue (e) {
      this.batchId = e.id
      let type = this.$route.query.pageType === 'zyb' ? '6' : '3'
      this.$refs.reportComponent.init({
        type,
        recordId: this.comId,
        title: '打印报告',
        paramsData: [
          {
            prop: 'batchId',
            value: this.batchId
          }
        ]
      })
    },
    printAll (id) {
      console.log(id)
      this.$refs.printAll.init(id)
    },
    printReport (id) {
      this.comId = id
      this.batchId = ''
      this.$nextTick(() => {
        this.$refs.customGridSelect.init()
      })
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      let pageSearchForm = {}
      if (this.$route.query.pageType === 'zyb') {
        pageSearchForm.zybComName = '1'
      }
      groupInspectionService.list({
        'current': this.pageNo,
        'size': this.pageSize,
        'delFlag': '0',
        ...this.searchForm,
        ...pageSearchForm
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
    // 新增
    add () {
      this.$refs.groupInspectionForm.init('add', '')
    },
    // 修改
    edit (id) {
      id =
        id ||
        this.dataListSelections.map((item) => {
          return item.id
        })[0]
      this.$refs.groupInspectionForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.groupInspectionForm.init('view', id)
    },
    // 删除
    del (id) {
      let ids =
        id ||
        this.dataListSelections
          .map((item) => {
            return item.id
          })
          .join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        groupInspectionService.delete(ids).then(({ data }) => {
          // if (data && data.success) {
          this.$message.success(data)
          this.refreshList()
          // }
          this.loading = false
        })
      })
    },
    // 单位回收站
    recovery () {
      this.$refs.unitRecycleBinDialog.init()
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    }
  }
}
</script>
<style lang="less" scoped>
.content {
  padding: 16px 16px 32px;
  height: 100%;
  background-color: #F8FAFF;
}
.query-form {
  height: 56px;
  padding-top: 0px;
  background-color: transparent;
  padding-left: 5px;
}
.contain {
  background-color: #fff;
  width: calc(100% - 2px);
  height: calc(100% - 56px);
  padding: 16px;
  // overflow: auto;
  .pull-right {
    float: right;
  }
  .table {
    margin: 16px 0
  }
}
.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}
</style>
