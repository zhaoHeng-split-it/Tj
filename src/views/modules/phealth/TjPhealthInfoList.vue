<template>
    <div class="content height-100">
        <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm"
                 @keyup.enter.native="refreshList()" @submit.native.prevent>
            <!-- 搜索框-->
            <el-form-item label="体检号:" prop="recordId">
                <el-input style="width: 100px;" size="mini" v-model="searchForm.recordId" placeholder="体检号"
                          clearable></el-input>
            </el-form-item>
            <el-form-item label="档案号:" prop="archive.id">
                <el-input style="width: 100px;" size="mini" v-model="searchForm.archive.id" placeholder="档案号"
                          clearable></el-input>
            </el-form-item>
            <el-form-item label="姓名:" prop="realName">
                <el-input style="width: 100px;" size="mini" v-model="searchForm.realName" placeholder="姓名"
                          clearable></el-input>
            </el-form-item>
            <el-form-item prop="sex" label="性别:">
                <el-select
                        style="width: 100px;"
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
            <el-form-item prop="tjState" label="录入状态:">
                <el-select
                        clearable
                        size="mini"
                        v-model="searchForm.tjState"
                        placeholder="请选择"
                        style="width: 100px"
                >
                    <el-option label="预登记" value="0"></el-option>
                    <el-option label="未录入" value="2"></el-option>
                    <el-option label="录入中" value="3"></el-option>
                    <el-option label="录入结束" value="4"></el-option>
                    <el-option label="弃检" value="5"></el-option>
                    <el-option label="延检" value="6"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item prop="tjTime" label="体检时间:">
                <el-date-picker
                        style="width: 210px;"
                        v-model="tjTime"
                        size="mini"
                        unlink-panels
                        range-separator="至"
                        start-placeholder="开始日期"
                        end-placeholder="结束日期"
                        type="daterange"
                        value-format="yyyy-MM-dd"
                ></el-date-picker>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
                <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
            </el-form-item>
        </el-form>

        <!-- 公卫体检记录信息列表 -->
        <div class="contain border-primary" style="height: calc(100% - 60px)">
            <vxe-toolbar :refresh="{ query: refreshList }">
                <template #buttons></template>
            </vxe-toolbar>
            <div style="height: calc(100% - 80px)">
                <vxe-table
                        border="full"
                        auto-resize
                        resizable
                        height="auto"
                        :loading="loading"
                        size="small"
                        ref="table"
                        show-header-overflow
                        highlight-hover-row
                        :menu-config="{}"
                        :print-config="{}"
                        :import-config="{}"
                        :export-config="{}"
                        @sort-change="sortChangeHandle"
                        :sort-config="{ remote: true }"
                        :data="dataList"
                        :checkbox-config="{}"
                        header-align="center"
                        align="center"
                >
                    <vxe-column type="seq" width="40"></vxe-column>
                    <vxe-column field="id" title="体检号"></vxe-column>
                    <vxe-column field="archive.id" title="档案号"></vxe-column>
                    <vxe-column field="tjState" title="录入状态">
                        <template slot-scope="scope">
                            {{
                            scope.row.tjState === '0' ? '预登记' : scope.row.tjState === '2' ? '未录入' : scope.row.tjState === '3' ? '录入中' : scope.row.tjState === '4' ? '录入结束' : scope.row.tjState === '5' ? '弃检' : scope.row.tjState === '4' ? '延检' : '-'
                            }}
                        </template>
                    </vxe-column>
                    <vxe-column field="tjType" title="体检类型"></vxe-column>
                    <vxe-column field="age" title="年龄"></vxe-column>
                    <vxe-column field="archive.realName" title="姓名"></vxe-column>
                    <vxe-column field="archive.sex" title="性别">
                        <template slot-scope="scope">
                            {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.archive.sex, '-') }}
                        </template>
                    </vxe-column>
                    <vxe-column field="tjDate" title="体检日期">
                        <template slot-scope="scope">
                            {{ scope.row.tjDate ? scope.row.tjDate.slice(0, 10) : '' }}
                        </template>
                    </vxe-column>
                    <vxe-column field="remarks" title="备注"></vxe-column>
                    <vxe-column fixed="right" align="center" width="200" title="操作">
                        <template slot-scope="scope">
                            <el-button :disabled="scope.row.tjState === '1'" type="text" icon="el-icon-view"
                                       size="small" @click="edit(scope.row.id)">公卫问诊
                            </el-button>
                        </template>
                    </vxe-column>
                </vxe-table>
                <el-pagination
                  @size-change="sizeChangeHandle" 
                  @current-change="currentChangeHandle" 
                  :current-page="pageNo" 
                  :page-sizes="[10, 20, 50, 100]" 
                  :page-size="pageSize" 
                  :total="total" 
                  background
                  layout="->, total, prev, pager, next, sizes, jumper"> 
                </el-pagination>
            </div>
        </div>
        <!-- 弹窗, 新增 / 修改 -->
        <TjPhealthInfoForm ref="tjPhealthInfoForm" @refreshDataList="refreshList"></TjPhealthInfoForm>
    </div>
</template>

<script>
import TjPhealthInfoForm from './TjPhealthInfoForm'
import tjPhealthInfoService from '@/api/phealth/tjPhealthInfoService'

export default {
  data () {
    return {
      tjTime: [], // 体检时间
      searchForm: {
        recordId: '', // 体检号
        archive: {
          id: '' // 档案号
        },
        realName: '', // 姓名
        sex: '', // 性别
        tjType: '', // 体检类型
        tjState: '', // 录入状态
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
    TjPhealthInfoForm
  },
  mounted () {
    this.refreshList()
  },
  methods: {
    // 获取数据列表
    refreshList () {
      this.loading = true
      tjPhealthInfoService.list({
        'current': this.pageNo,
        'size': this.pageSize,
        ...this.searchForm,
        beginTjDate: this.tjTime &&
        this.tjTime.length !== 0
          ? this.tjTime[0] + ' 00:00:00'
          : '',
        endTjDate: this.tjTime &&
        this.tjTime.length !== 0
          ? this.tjTime[1] + ' 23:59:59'
          : ''
      }).then(({data}) => {
        this.dataList = data.records
        this.total = data.total
        this.loading = false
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
      this.tablePage.orders = []
      if (obj.order != null) {
        this.tablePage.orders = [{
          column: obj.column.sortBy || this.$utils.toLine(obj.property),
          asc: obj.order === 'asc'
        }]
      } else {
        this.tablePage.orders = [{column: 'create_date', asc: false}]
      }
      this.refreshList()
    },
    // 新增
    add () {
      this.$refs.tjPhealthInfoForm.init('add', '')
    },
    // 修改
    edit (id) {
      id = id || this.$refs.tjPhealthInfoTable.getCheckboxRecords().map(item => {
        return item.id
      })[0]
      console.log(id)
      this.$refs.tjPhealthInfoForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.tjPhealthInfoForm.init('view', id)
    },
    // 删除
    del (id) {
      let ids = id || this.$refs.tjPhealthInfoTable.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        tjPhealthInfoService.delete(ids).then(({data}) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    // 下载模板
    downloadTpl () {
      this.loading = true
      tjPhealthInfoService.exportTemplate().then(({data}) => {
        // 将二进制流文件写入excel表，以下为重要步骤
        this.$utils.downloadExcel(data, '请假表单导入模板')
        this.loading = false
      }).catch(function (err) {
        this.loading = false
        if (err.response) {
          console.log(err.response)
        }
      })
    },
    // 自定义服务端导入
    importMethod ({file}) {
      // 处理表单
      const formBody = new FormData()
      formBody.append('file', file)
      this.loading = true
      tjPhealthInfoService.importExcel(formBody).then(({data}) => {
        this.$message.success({
          dangerouslyUseHTMLString: true,
          message: data
        })
        this.refreshList()
      })
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    }
  }
}
</script>
<style scoped>
.content{
  padding: 10px;
}
.border-primary{
  background-color: #fff;
  padding: 16px;
  overflow: auto;
}
</style>

