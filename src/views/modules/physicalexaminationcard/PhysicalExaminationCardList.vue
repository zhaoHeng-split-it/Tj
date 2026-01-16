<template>
  <div class="page height-100">
    <el-form size="small" :inline="true" class="query-form" ref="searchForm" :model="searchForm"
             @keyup.enter.native="refreshList()" @submit.native.prevent>
      <!-- 搜索框-->
      <el-form-item prop="cardNumber">
        <el-input size="small" v-model="searchForm.cardNumber" placeholder="体检卡号/姓名/单位" clearable></el-input>
      </el-form-item>
      <el-form-item prop="cardType.id">
        <GridSelect
          title="选择体检卡类型"
          placeholder="请选择体检卡类型"
          labelName='cardName'
          labelValue='id'
          :value="searchForm.cardType.id"
          :limit="1"
          size="small"
          @getValue='(value) => {searchForm.cardType.id=value.id}'
          :columns="[
                    {
                      prop: 'cardName',
                      label: '体检卡类型名称'
                    },
                    {
                      prop: 'attribute',
                      label: '属性',
                      dictName: 'DICT_CARDPROPERTIES'
                    },
                    {
                      prop: 'amount',
                      label: '金额'
                    }
                    ]"
          :searchs="[
                    {
                      prop: 'cardName',
                      label: '体检卡类型名称'
                    }
                    ]"
          dataListUrl="/physicalexaminationcard/physicalExaminationCardType/list"
          queryEntityUrl="/physicalexaminationcard/physicalExaminationCardType/queryById">
        </GridSelect>
      </el-form-item>
      <el-form-item prop="cardStatus">
        <el-select v-model="searchForm.cardStatus" placeholder="请选择卡状态" size="small" style="width: 100%;">
          <el-option
            v-for="item in $dictUtils.getDictList('validity_period')"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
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
          <el-button type="primary" size="small" icon="el-icon-postcard" @click="batchIssuance()" plain>批量新建
          </el-button>
          <el-button type="warning" size="small" icon="el-icon-edit-outline" @click="edit()"
                     :disabled="$refs.physicalExaminationCardTable && $refs.physicalExaminationCardTable.getCheckboxRecords().length !== 1"
                     plain>修改
          </el-button>
          <el-button type="danger" size="small" icon="el-icon-delete" @click="del()"
                     :disabled="$refs.physicalExaminationCardTable && $refs.physicalExaminationCardTable.getCheckboxRecords().length === 0"
                     plain>删除
          </el-button>
        </template>
        <!--          <template #tools>-->
        <!--            <vxe-button-->
        <!--              type="default"-->
        <!--              title="下载导入模板"-->
        <!--              class="el-icon-document m-r-12"-->
        <!--              @click="downloadTpl()"-->
        <!--              circle-->
        <!--                >-->
        <!--            </vxe-button>-->
        <!--          </template>-->
      </vxe-toolbar>
      <div style="height: calc(100% - 80px);">
        <vxe-table
          border="full"
          align="center"
          auto-resize
          resizable
          height="auto"
          :loading="loading"
          size="small"
          ref="physicalExaminationCardTable"
          show-header-overflow
          highlight-hover-row
          :menu-config="{}"
          :print-config="{}"
          :import-config="{
            importMethod: importMethod,
                types: ['csv', 'xls', 'xlsx'],
                remote: true,
            }"
          :export-config="{
                remote: true,
                filename: `体检卡数据${moment(new Date()).format(
            		'YYYY-MM-DD'
                )}`,
                sheetName: '体检卡数据',
                exportMethod: exportMethod,
                types: ['xlsx'],
                modes: ['current', 'selected', 'all'],
            }"
          @sort-change="sortChangeHandle"
          :sort-config="{remote:true}"
          :data="dataList"
          :checkbox-config="{}">
          <vxe-column type="seq" width="40"></vxe-column>
          <vxe-column type="checkbox" width="40px"></vxe-column>
          <vxe-column
            field="cardNumber"
            show-overflow
            title="体检卡号">
            <template slot-scope="scope">
              <el-link type="primary" :underline="false" @click="view(scope.row.id)">{{ scope.row.cardNumber }}
              </el-link>
            </template>
          </vxe-column>
          <vxe-column
            field="cardType.cardName"
            show-overflow
            title="体检卡类型">
            <template slot-scope="scope">
              {{ scope.row.cardType && scope.row.cardType.cardName }}
            </template>
          </vxe-column>
          <vxe-column
            field="archiveId"
            show-overflow
            title="持卡人档案ID">
          </vxe-column>
          <vxe-column
            field="name"
            show-overflow
            title="持卡人姓名">
            <template slot-scope="scope">
              {{ scope.row.name || scope.row.cardholder || '' }}
            </template>
          </vxe-column>
          <vxe-column
            show-overflow
            field="cardName"
            title="购买单位">
          </vxe-column>
          <vxe-column
            show-overflow
            field="cardBalance"
            title="卡余额(元)">
          </vxe-column>
          <vxe-column
            field="cardIssuer.workerName"
            show-overflow
            title="销售人">
          </vxe-column>
          <vxe-column
            field="sellingPrice"
            show-overflow
            title="售价(元)">
          </vxe-column>
          <vxe-column
            field="cardIssuanceDate"
            show-overflow
            title="销售日期">
          </vxe-column>
          <vxe-column
            field="validityPeriod"
            show-overflow
            title="有效期">
          </vxe-column>
          <vxe-column
            field="cardStatus"
            show-overflow
            title="卡状态">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel("validity_period", scope.row.cardStatus, '-') }}
            </template>
          </vxe-column>
          <vxe-column
            field="usageTimes"
            show-overflow
            title="使用次数">
          </vxe-column>
          <vxe-column
            fixed="right"
            align="center"
            width="240"
            title="操作">
            <template slot-scope="scope">
              <el-button v-if="scope.row.cardStatus !== '2'" type="text" icon="el-icon-paperclip" size="small"
                         @click="selectUser(scope.row)">
                {{ scope.row.archiveId == '' || scope.row.archiveId == null ? '绑定用户' : '换绑用户' }}
              </el-button>
              <el-button v-if="scope.row.cardStatus !== '2'" type="text" icon="el-icon-paperclip" size="small"
                         @click="saleCrad(scope.row)">售卡</el-button>
              <el-button v-if="scope.row.cardStatus !== '2'" type="text" icon="el-icon-bank-card" size="small"
                         @click="recharge(scope.row)">充值
              </el-button>
              <el-button type="text" icon="el-icon-bank-card" size="small" @click="detail(scope.row)">消费明细
              </el-button>
              <el-button type="text" icon="el-icon-edit" size="small" @click="edit(scope.row.id)">修改</el-button>
              <el-button v-if="scope.row.archiveId == '' || scope.row.cardholder == null" type="text"
                         icon="el-icon-delete" size="small" @click="del(scope.row.id)">删除
              </el-button>
            </template>
          </vxe-column>
        </vxe-table>
        <vxe-pager
          background
          size="small"
          :current-page="tablePage.currentPage"
          :page-size="tablePage.pageSize"
          :total="tablePage.total"
          :page-sizes="[10, 20, 100, 1000, {label: '全量数据', value: 1000000}]"
          :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
          @page-change="currentChangeHandle">
        </vxe-pager>
      </div>
    </div>
    <customGridSelect
      ref="customGridSelect"
      title="选择用户"
      placeholder="选择用户"
      labelName='realName'
      labelValue='id'
      :value="gridSelectForm.id"
      size="small"
      :limit='1'
      @getValue='getValue'
      :columns="[
            {
              prop: 'id',
              label: '档案号'
            }, {
              prop: 'realName',
              label: '姓名'
            },
            {
              prop: 'sex',
              label: '性别',
              dictName: 'DICT_SEX'
            },
            {
              prop: 'idCard',
              label: '身份证号'
            },
            {
              prop: 'mobile',
              label: '手机号'
            }
          ]"
      :searchs="[
            {
              prop: 'id',
              label: '档案号'
            }, {
              prop: 'realName',
              label: '姓名'
            }
          ]"
      dataListUrl="/archive/tjArchive/list"
      queryEntityUrl="/archive/tjArchive/queryById"
    ></customGridSelect>
    <detailDialog ref="detailDialog"></detailDialog>
    <batchIssuanceForm @refreshDataList="refreshList" ref="batchIssuance"></batchIssuanceForm>
    <rechargeForm @refreshDataList="refreshList" ref="rechargeForm"></rechargeForm>
    <!--         弹窗, 新增 / 修改-->
    <PhysicalExaminationCardForm ref="physicalExaminationCardForm"
                                 @refreshDataList="refreshList"></PhysicalExaminationCardForm>
    <saleCardForm ref="saleCardForm" @refreshDataList="refreshList"></saleCardForm>
  </div>
</template>

<script>
import customGridSelect from '@/components/gridSelectDialog/index'
import PhysicalExaminationCardForm from './PhysicalExaminationCardForm'
import batchIssuanceForm from './components/batchIssuanceForm.vue'
import physicalExaminationCardService from '@/api/physicalexaminationcard/physicalExaminationCardService'
import GridSelect from '@/components/gridSelect'
import rechargeForm from './components/rechargeForm.vue'
import detailDialog from './components/detailDialog'
import saleCardForm from './saleCardForm.vue'

export default {
  data () {
    return {
      curItem: {
        id: ''
      },
      gridSelectForm: {
        id: '',
        realName: '',
        cardStatus: ''
      },
      searchForm: {
        cardNumber: '',
        cardType: {
          id: ''
        },
        cardStatus: ''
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
    GridSelect,
    PhysicalExaminationCardForm,
    customGridSelect,
    rechargeForm,
    batchIssuanceForm,
    detailDialog,
    saleCardForm
  },
  mounted () {
    // this.refreshList()
  },
  methods: {
    init () {
      this.refreshList()
    },
    // 批量发放
    batchIssuance () {
      this.$refs.batchIssuance.init('add')
    },
    // 消费明细
    detail (row) {
      this.$refs.detailDialog.init(row)
    },
    // 充值
    recharge ({id, cardStatus, archiveId}) {
      // console.log(archiveId)
      switch (cardStatus) {
        case '1':
          this.$refs.rechargeForm.init(id, archiveId)
          break
        case '2':
        case '3':
          this.$message.warning(cardStatus === '3' ? '该帐号已失效，不能进行交易！' : '该帐号已锁定，不能进行交易！')
        default:
      }
    },
    // 绑定用户
    selectUser ({archiveId, id, cardStatus}) {
      switch (cardStatus) {
        case '1':
          this.gridSelectForm.id = archiveId
          this.curItem.id = id
          this.gridSelectForm.cardStatus = cardStatus
          this.$refs.customGridSelect.init()
          break
        case '2':
        case '3':
          this.$message.warning(cardStatus === '3' ? '该帐号已失效，不能绑定用户！' : '该帐号已锁定，不能绑定用户！')
        default:
      }
    },
    getValue (data) {
      this.loading = true
      physicalExaminationCardService.saveArchive({
        archiveId: data.id,
        name: data.realName,
        id: this.curItem.id,
        cardStatus: this.gridSelectForm.cardStatus
      }).then(({data}) => {
        this.loading = false
        this.$message.success(data)
        this.refreshList()
      }).catch(() => {
        this.loading = false
      })
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      physicalExaminationCardService.list({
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
    currentChangeHandle ({currentPage, pageSize}) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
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
        this.tablePage.orders = [{column: 'a.create_date', asc: false}]
      }
      this.refreshList()
    },
    // 新增
    add () {
      this.$refs.physicalExaminationCardForm.init('add', '')
    },
    // 修改
    edit (id) {
      id = id || this.$refs.physicalExaminationCardTable.getCheckboxRecords().map(item => {
        return item.id
      })[0]
      this.$refs.physicalExaminationCardForm.init('edit', id)
    },
    saleCrad (row) {
      this.$refs.saleCardForm.init('edit', row.id)
    },
    // 查看
    view (id) {
      this.$refs.physicalExaminationCardForm.init('view', id)
    },
    // 删除
    del (id) {
      let ids = id || this.$refs.physicalExaminationCardTable.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        physicalExaminationCardService.delete(ids).then(({data}) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    // 下载模板
    downloadTpl () {
      this.loading = true
      physicalExaminationCardService.exportTemplate().then(({data}) => {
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
      physicalExaminationCardService.importExcel(formBody).then(({data}) => {
        this.$message.success({
          dangerouslyUseHTMLString: true,
          message: data
        })
        this.refreshList()
      })
    },
    // 自定义服务端导出
    exportMethod ({options}) {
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
      return physicalExaminationCardService.exportExcel(params).then(({data}) => {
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
  padding: 12px;
}
</style>
