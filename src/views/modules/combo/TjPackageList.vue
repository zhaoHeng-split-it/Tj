<template>
  <div class="page">
    <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
      <!-- 搜索框-->
      <el-form-item prop="packageName">
        <el-input size="small" v-model="searchForm.packageName" placeholder="套餐名称" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
        <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
      </el-form-item>
    </el-form>

    <div class="table border-primary">
      <vxe-toolbar :refresh="{ query: refreshList }" export print custom>
        <template #buttons>
          <el-button type="primary" size="small" icon="el-icon-plus" @click="add()">新建</el-button>
          <el-button type="warning" size="small" icon="el-icon-edit-outline" @click="edit()" :disabled="$refs.tjPackageTable && $refs.tjPackageTable.getCheckboxRecords().length !== 1" plain>修改</el-button>
          <el-button type="danger" size="small" icon="el-icon-delete" @click="del()" :disabled="$refs.tjPackageTable && $refs.tjPackageTable.getCheckboxRecords().length === 0" plain>删除</el-button>
        </template>
        <template #tools>
          <vxe-button type="default" title="下载导入模板" v-if="hasPermission('combo:tjPackage:import')" class="el-icon-document m-r-12" @click="downloadTpl()" circle> </vxe-button>
        </template>
      </vxe-toolbar>
      <div style="height: calc(100% - 100px)">
        <vxe-table
          align="center"
          border="full"
          auto-resize
          resizable
          height="auto"
          :loading="loading"
          size="small"
          ref="tjPackageTable"
          show-header-overflow
          show-overflow
          highlight-hover-row
          :menu-config="{}"
          :print-config="{}"
          :import-config="{
            importMethod: importMethod,
            types: ['csv', 'xls', 'xlsx'],
            remote: true
          }"
          :export-config="{
            remote: true,
            filename: `套餐数据${moment(new Date()).format('YYYY-MM-DD')}`,
            sheetName: '套餐数据',
            exportMethod: exportMethod,
            types: ['xlsx'],
            modes: ['current', 'selected', 'all']
          }"
          @sort-change="sortChangeHandle"
          :sort-config="{ remote: true }"
          :data="dataList"
          :checkbox-config="{}"
        >
          <vxe-column type="seq" width="40"></vxe-column>
          <vxe-column type="checkbox" width="40px"></vxe-column>
          <vxe-column field="packageName" title="套餐名称">
            <template slot-scope="scope">
              <el-link type="primary" :underline="false" v-if="hasPermission('combo:tjPackage:edit')" @click="edit(scope.row.id)">{{ scope.row.packageName }}</el-link>
              <el-link type="primary" :underline="false" v-else-if="hasPermission('combo:tjPackage:view')" @click="view(scope.row.id)">{{ scope.row.packageName }}</el-link>
              <span v-else>{{ scope.row.packageName }}</span>
            </template>
          </vxe-column>
          <vxe-column field="comName" title="单位"> </vxe-column>
          <vxe-column field="amountReceivable" title="原价"> </vxe-column>
          <vxe-column field="discount" title="折扣"> </vxe-column>
          <vxe-column field="amountPaid" title="现价"> </vxe-column>
          <vxe-column field="sex" title="性别">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '不限') }}
            </template>
          </vxe-column>
          <vxe-column field="type" title="类型">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_TYPE', scope.row.type, '未设置') }}
            </template>
          </vxe-column>
          <vxe-column field="dispOrder" title="显示排序"> </vxe-column>
          <vxe-column fixed="right" align="center" width="300" title="操作">
            <template slot-scope="scope">
<!--              v-if="hasPermission('educsdp:tjEduCsdp:batchcSave')"-->
              <el-button type="text"
												v-if="hasPermission('educsdp:tjEduCsdp:batchSave')"
                         icon="el-icon-view" size="small" @click="PLLR(scope.row.id)">批量录入</el-button>
              <el-button type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看</el-button>
              <!-- <el-button type="text" icon="el-icon-refresh" size="small" @click="synchronize(scope.row.id)">同步到微信</el-button> -->
              <el-button type="text" icon="el-icon-edit" size="small" @click="edit(scope.row.id)">修改</el-button>
              <el-button type="text" icon="el-icon-delete" size="small" @click="del(scope.row.id)">删除</el-button>
            </template>
          </vxe-column>
        </vxe-table>
        <vxe-pager
          style="margin-top: 12px"
          background
          size="small"
          :current-page="tablePage.currentPage"
          :page-size="tablePage.pageSize"
          :total="tablePage.total"
          :page-sizes="[10, 20, 100, 1000, { label: '全量数据', value: 1000000 }]"
          :layouts="['Total', 'PrevPage', 'JumpNumber', 'NextPage', 'Sizes', 'FullJump']"
          @page-change="currentChangeHandle"
        >
        </vxe-pager>
      </div>
    </div>
    <!-- 弹窗, 新增 / 修改 -->
    <TjPackageForm ref="tjPackageForm" @refreshDataList="refreshList"> </TjPackageForm>
    <PLLRComponent ref="PLLRComponent"></PLLRComponent>
  </div>
</template>

<script>
import TjPackageForm from './TjPackageForm'
import tjPackageService from '@/api/combo/tjPackageService'
import PLLRComponent from './PLLR.vue'
export default {
  data () {
    return {
      searchForm: {
        packageName: ''
      },
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: []
      },
      loading: false
    }
  },
  components: {
    TjPackageForm,
    PLLRComponent
  },
  mounted () {
    this.refreshList()
  },
  activated () {
    this.refreshList()
  },
  methods: {
    PLLR (id) {
      this.$refs.PLLRComponent.init(id)
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      tjPackageService
        .list({
          'current': this.tablePage.currentPage,
          'size': this.tablePage.pageSize,
          'orders': this.tablePage.orders,
          'delFlag': '0',
          ...this.searchForm
        })
        .then(({ data }) => {
          this.dataList = data.records
          this.tablePage.total = data.total
          this.loading = false
        })
    },
    // 当前页
    currentChangeHandle ({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
    // 排序
    sortChangeHandle (obj) {
      this.tablePage.orders = []
      if (obj.order != null) {
        this.tablePage.orders = [{ column: obj.column.sortBy || this.$utils.toLine(obj.property), asc: obj.order === 'asc' }]
      } else {
        this.tablePage.orders = [{ column: 'create_date', asc: false }]
      }
      this.refreshList()
    },
    // 新增
    add () {
      this.$refs.tjPackageForm.init('add', '')
    },
    // 修改
    edit (id) {
      id =
        id ||
        this.$refs.tjPackageTable.getCheckboxRecords().map((item) => {
          return item.id
        })[0]
      this.$refs.tjPackageForm.init('edit', id)
    },
    // 查看
    view (id) {
      this.$refs.tjPackageForm.init('view', id)
    },
    // 删除
    del (id) {
      let ids =
        id ||
        this.$refs.tjPackageTable
          .getCheckboxRecords()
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
        tjPackageService.delete(ids).then(({ data }) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    // 同步微信
    synchronize () {

    },
    // 下载模板
    downloadTpl () {
      this.loading = true
      tjPackageService
        .exportTemplate()
        .then(({ data }) => {
          // 将二进制流文件写入excel表，以下为重要步骤
          this.$utils.downloadExcel(data, '请假表单导入模板')
          this.loading = false
        })
        .catch(function (err) {
          this.loading = false
          if (err.response) {
            console.log(err.response)
          }
        })
    },
    // 自定义服务端导入
    importMethod ({ file }) {
      // 处理表单
      const formBody = new FormData()
      formBody.append('file', file)
      this.loading = true
      tjPackageService.importExcel(formBody).then(({ data }) => {
        this.$message.success({
          dangerouslyUseHTMLString: true,
          message: data
        })
        this.refreshList()
      })
    },
    // 自定义服务端导出
    exportMethod ({ options }) {
      // 传给服务端的参数
      const params = {
        current: this.tablePage.currentPage,
        size: this.tablePage.pageSize,
        orders: this.tablePage.orders,
        ...this.searchForm,
        filename: options.filename,
        sheetName: options.sheetName,
        isHeader: options.isHeader,
        original: options.original,
        mode: options.mode,
        selectIds: options.mode === 'selected' ? options.data.map((item) => item.id) : [],
        exportFields: options.columns.map((column) => column.property && column.property.split('.')[0])
      }
      this.loading = true
      return tjPackageService
        .exportExcel(params)
        .then(({ data }) => {
          // 将二进制流文件写入excel表，以下为重要步骤
          this.$utils.downloadExcel(data, options.filename)
          this.loading = false
        })
        .catch(function (err) {
          if (err.response) {
            console.log(err.response)
          }
        })
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    }
  }
}
</script>
<style lang="less" scoped>
.page {
  padding: 16px 16px 32px;
  height: 100%;
  width: 100%;
  .query-form {
    height: 56px;
    padding-left: 5px;
  }
  .table {
    height: calc(100% - 56px);
    padding: 16px;
    background-color: #fff;
  }
}
</style>
