<template>
  <div class="page">
    <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm"
      @keyup.enter.native="refreshList()" @submit.native.prevent>
      <!-- 搜索框-->
      <el-form-item prop="cardName">
        <el-input size="small" v-model="searchForm.cardName" placeholder="体检卡类型名称" clearable></el-input>
      </el-form-item>
      <el-form-item prop="attribute">
        <el-select v-model="searchForm.attribute" placeholder="请选择卡属性" size="small" style="width: 100%;">
          <el-option v-for="item in $dictUtils.getDictList('DICT_CARDPROPERTIES')" :key="item.value" :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="tjPackage.id">
        <GridSelect title="选择套餐" placeholder="请选择套餐" labelName='packageName' labelValue='id'
          :value="searchForm.tjPackage.id" :limit="1" size="small"
          @getValue='(value) => { searchForm.tjPackage.id=value.id}' :columns="[
              {
                prop: 'packageName',
                label: '套餐名称'
              },
              {
                prop: 'amountReceivable',
                label: '原价'
              },
              {
                prop: 'discount',
                label: '折扣'
              }
              ]" :searchs="[
              {
                prop: 'packageName',
                label: '套餐名称'
              }
              ]" dataListUrl="/combo/tjPackage/list?delFlag=0" queryEntityUrl="/combo/tjPackage/queryById">
        </GridSelect>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="refreshList()" size="small" icon="el-icon-search">查询</el-button>
        <el-button @click="resetSearch()" size="small" icon="el-icon-refresh-right">重置</el-button>
      </el-form-item>
    </el-form>

    <div class="bg-white top" style="height: calc(100% - 60px)">
      <vxe-toolbar :refresh="{query: refreshList}">
        <template #buttons>
          <el-button type="primary" size="small" icon="el-icon-plus" @click="add()">新建</el-button>
          <el-button type="warning" size="small" icon="el-icon-edit-outline" @click="edit()"
            :disabled="$refs.physicalExaminationCardTypeTable && $refs.physicalExaminationCardTypeTable.getCheckboxRecords().length !== 1"
            plain>修改</el-button>
          <el-button type="danger" size="small" icon="el-icon-delete" @click="del()"
            :disabled="$refs.physicalExaminationCardTypeTable && $refs.physicalExaminationCardTypeTable.getCheckboxRecords().length === 0"
            plain>删除</el-button>
        </template>
        <template #tools>
        </template>
      </vxe-toolbar>
      <div style="height: calc(100% - 80px);">
        <vxe-table border="full" align="center" auto-resize resizable height="auto" :loading="loading" size="small"
          ref="physicalExaminationCardTypeTable" show-header-overflow show-overflow highlight-hover-row
          :menu-config="{}" :print-config="{}" :import-config="{
            importMethod: importMethod,
                types: ['csv', 'xls', 'xlsx'],
                remote: true,
            }" :export-config="{
                remote: true,
                filename: `体检卡类型数据${moment(new Date()).format(
            		'YYYY-MM-DD'
                )}`,
                sheetName: '体检卡类型数据',
                exportMethod: exportMethod,
                types: ['xlsx'],
                modes: ['current', 'selected', 'all'],
            }" @sort-change="sortChangeHandle" :sort-config="{remote:true}" :data="dataList" :checkbox-config="{}">
          <vxe-column type="seq" width="40"></vxe-column>
          <vxe-column type="checkbox" width="40px"></vxe-column>
          <vxe-column field="cardName" title="体检卡类型名称">
            <template slot-scope="scope">
              <el-link type="primary" :underline="false"
                v-if="hasPermission('physicalexaminationcard:physicalExaminationCardType:edit')"
                @click="edit(scope.row.id)">{{scope.row.cardName}}</el-link>
              <el-link type="primary" :underline="false"
                v-else-if="hasPermission('physicalexaminationcard:physicalExaminationCardType:view')"
                @click="view(scope.row.id)">{{scope.row.cardName}}</el-link>
              <span v-else>{{scope.row.cardName}}</span>
            </template>
          </vxe-column>
          <vxe-column field="attribute" title="属性">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel("DICT_CARDPROPERTIES", scope.row.attribute, '-') }}
            </template>
          </vxe-column>
          <vxe-column field="amount" title="金额(元)">
          </vxe-column>
          <vxe-column field="tjPackage.packageName" title="套餐">
            <template slot-scope="scope">
              {{scope.row.tjPackage && scope.row.tjPackage.packageName}}
            </template>
          </vxe-column>
          <vxe-column field="discount" title="折扣">
          </vxe-column>
          <vxe-column field="sellingPrice" title="售价(元)">
          </vxe-column>
          <vxe-column field="isDiscountAllowed" title="是否允许打折">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel("yes_no", scope.row.isDiscountAllowed, '-') }}
            </template>
          </vxe-column>
          <vxe-column fixed="right" align="center" width="200" title="操作">
            <template slot-scope="scope">
              <el-button type="text" icon="el-icon-view" size="small" @click="view(scope.row.id)">查看</el-button>
              <el-button type="text" icon="el-icon-edit" size="small" @click="edit(scope.row.id)">修改</el-button>
              <el-button type="text" icon="el-icon-delete" size="small" @click="del(scope.row.id)">删除</el-button>
            </template>
          </vxe-column>
        </vxe-table>
        <vxe-pager background size="small" :current-page="tablePage.currentPage" :page-size="tablePage.pageSize"
          :total="tablePage.total" :page-sizes="[10, 20, 100, 1000, {label: '全量数据', value: 1000000}]"
          :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
          @page-change="currentChangeHandle">
        </vxe-pager>
      </div>
    </div>
    <!-- 弹窗, 新增 / 修改 -->
    <PhysicalExaminationCardTypeForm ref="physicalExaminationCardTypeForm" @refreshDataList="refreshList">
    </PhysicalExaminationCardTypeForm>
  </div>
</template>

<script>
  import PhysicalExaminationCardTypeForm from './PhysicalExaminationCardTypeForm'
  import physicalExaminationCardTypeService from '@/api/physicalexaminationcard/physicalExaminationCardTypeService'
  import GridSelect from '@/components/gridSelect'
  export default {
    data () {
      return {
        searchForm: {
          cardName: '',
          attribute: '',
          tjPackage: {
            id: ''
          }
        },
        dataList: [],
        tablePage: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          orders: [{ column: 'a.create_date', asc: false }]
        },
        loading: false
      }
    },
    components: {
      GridSelect,
      PhysicalExaminationCardTypeForm
    },
    mounted () {
      // this.refreshList()
    },
  methods: {
      init () {
        this.refreshList()
      },
      // 获取数据列表
      refreshList () {
        this.loading = true
        physicalExaminationCardTypeService.list({
          'current': this.tablePage.currentPage,
          'size': this.tablePage.pageSize,
          'orders': this.tablePage.orders,
          ...this.searchForm
        }).then(({data}) => {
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
          this.tablePage.orders = [{ column: 'a.create_date', asc: false }]
        }
        this.refreshList()
      },
      // 新增
      add () {
        this.$refs.physicalExaminationCardTypeForm.init('add', '')
      },
      // 修改
      edit (id) {
        id = id || this.$refs.physicalExaminationCardTypeTable.getCheckboxRecords().map(item => {
          return item.id
        })[0]
        this.$refs.physicalExaminationCardTypeForm.init('edit', id)
      },
      // 查看
      view (id) {
        this.$refs.physicalExaminationCardTypeForm.init('view', id)
      },
      // 删除
      del (id) {
        let ids = id || this.$refs.physicalExaminationCardTypeTable.getCheckboxRecords().map(item => {
          return item.id
        }).join(',')
        this.$confirm(`确定删除所选项吗?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.loading = true
          physicalExaminationCardTypeService.delete(ids).then(({data}) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
        })
      },
      // 下载模板
      downloadTpl () {
        this.loading = true
        physicalExaminationCardTypeService.exportTemplate().then(({data}) => {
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
      importMethod ({ file }) {
      // 处理表单
        const formBody = new FormData()
        formBody.append('file', file)
        this.loading = true
        physicalExaminationCardTypeService.importExcel(formBody).then(({data}) => {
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
        return physicalExaminationCardTypeService.exportExcel(params).then(({data}) => {
      // 将二进制流文件写入excel表，以下为重要步骤
          this.$utils.downloadExcel(data, options.filename)
          this.loading = false
        }).catch(function (err) {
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
  height: 100%;
  padding: 12px;
}
</style>

