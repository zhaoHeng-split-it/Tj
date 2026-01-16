<!-- 部门弹窗 -->
<template>
  <div>
    <el-dialog title="选择导出项"
      :close-on-click-modal="false"
      v-dialogDrag
      :width=width
      :visible.sync="visible">
      <div v-if="type === 4">
        <el-divider
          content-position="left">选择导出项目
          <el-button
            type="primary"
            size="small"
            style="margin: 0 0 10px 8px"
            @click="selectItemGroup()">选择</el-button>
        </el-divider>
        <!-- 选择项目 -->
        <GridSelectnomal
          :title="'选择项目'"
          :labelName="'itemName'"
          :columns="[
            {
              prop: 'itemName',
              label: '项目名称'
            },
            {
              prop: 'dept.deptName',
              label: '所属科室'
            },
            {
              prop: 'sex',
              label: '性别',
              dictName: 'sex'
            }
          ]" :searchs="[
            {
              prop: 'itemName',
              label: '项目名称'
            },
            {
              prop: 'dept.deptName',
              label: '所属科室'
            }
          ]"
          :dataListUrl="`/item/item/list`"
          queryEntityUrl="/item/item/queryById"
          @getValue="choiceItemGroup"
          ref="gridSelectnomal">
        </GridSelectnomal>
        <el-row :gutter="15">
          <el-table
            :data="field"
            border
            max-height="300px"
            style="width: 100%"
            size="small"
            header-row-class-name="tableHeader">
            <el-table-column
              header-align="center"
              align="center"
              prop="itemName"
              label="项目名称">
            </el-table-column>
            <el-table-column
              header-align="center"
              align="center"
              prop="sex"
              label="性别">
              <template
                slot-scope="scope">
                {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '不限') }}
              </template>
            </el-table-column>
            <el-table-column
              header-align="center"
              align="center"
              prop="dept.deptName"
              label="所属科室">
            </el-table-column>
            <el-table-column
              header-align="center"
              align="center"
              prop="receive"
              label="操作"
              width="80px">
              <template
                slot-scope="scope">
                <el-button
                  type="danger"
                  icon="el-icon-delete"
                  size="mini"
                  circle
                  @click="delRow(scope.$index)"></el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
      </div>
      <div v-else
        v-loading="loading"
        style="min-height: 300px">
        <el-checkbox-group
          v-model="field"
          @change="handleCheckedCitiesChange">
          <el-checkbox
            class="checkBox-style"
            v-for="(field, index) in fields"
            :key="index"
            :label="field"
            border
            size="small">{{ field.label }}</el-checkbox>
        </el-checkbox-group>
      </div>
      <span slot="footer"
        class="dialog-footer" :class="type === 4 ? '' : 'flex justify-between'">
        <el-checkbox
                v-if="type !== 4"
          class="checkAll-style"
          :indeterminate="isIndeterminate"
          v-model="checkAll"
          border
          @change="handleCheckAllChange">全选</el-checkbox>
        <div>
          <el-button
            @click="visible = false">取消</el-button>
          <el-button
            type="primary"
            @click="doSubmit()"
            v-noMoreClick>确定</el-button>
        </div>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import GridSelectnomal from '@/components/gridSelectDialog/index.vue'
import dataExportService from '@/api/retrieveRegistration/dataExportService'
export default {
  data () {
    return {
      method: '',
      visible: false,
      loading: false,
      width: '50%',
      fields1: [
        {
          field: 'recordId',
          label: '体检编号'
        },
        {
          field: 'archiveId',
          label: '档案编号'
        },
        {
          field: 'realName',
          label: '姓名'
        },
        {
          field: 'sex',
          label: '性别'
        },
        {
          field: 'age',
          label: '年龄'
        },
        {
          field: 'birthday',
          label: '出生日期'
        },
        {
          field: 'mobile',
          label: '手机号码'
        },
        {
          field: 'idCard',
          label: '身份证件'
        },
        {
          field: 'isCom',
          label: '体检分类'
        },
        {
          field: 'comId',
          label: '单位'
        },
        {
          field: 'comDeptId',
          label: '部门'
        },
        {
          field: 'comBatchId',
          label: '批次'
        },
        {
          field: 'comGroupId',
          label: '分组'
        },
        {
          field: 'tjType',
          label: '体检类型'
        },
        {
          field: 'formalRegDate',
          label: '登记日期'
        },
        {
          field: 'tjDate',
          label: '体检日期'
        },
        {
          field: 'tjState',
          label: '体检状态'
        },
        {
          field: 'isTjReplace',
          label: '是否替检'
        },
        {
          field: 'isPrintGuide',
          label: '导检单打印'
        },
        {
          field: 'isPrintGuideZj',
          label: '总检报告打印'
        },
        {
          field: 'isEndSummary',
          label: '总检状态'
        },
        {
          field: 'summaryDate',
          label: '总检日期'
        },
        {
          field: 'summaryMan',
          label: '总检医生'
        },
        {
          field: 'isGetReport',
          label: '领取报告'
        },
        {
          field: 'amountPaid',
          label: '金额'
        },
        {
          field: 'isPay',
          label: '付费状态'
        },
        {
          field: 'deptSummaryResult',
          label: '科室小结'
        },
        {
          field: 'summarySuggest',
          label: '总检建议'
        }
      ],
      fields2: [],
      fields3: [
        {
          field: '1',
          label: '基本信息'
        },
        {
          field: '2',
          label: '套餐费用'
        },
        {
          field: '3',
          label: '项目费用'
        },
        {
          field: '4',
          label: '结果信息'
        },
        {
          field: '5',
          label: '科室结果'
        },
        {
          field: '6',
          label: '总检建议'
        }
      ],
      fields: [],
      field: [],
      ids: '',
      type: '',
      inputForm: {
        selectIds: [],
        mode: 'selected',
        filename: '',
        sheetName: 'EXCEL文档',
        exportFields: []
      },
      isIndeterminate: false,
      checkAll: false
    }
  },
  components: {
    GridSelectnomal
  },
  activated () {
    this.$bus.$off('EXPORT')
    let that = this
    this.$bus.$on('EXPORT', (ids, type, tjResult) => {
      that.tjResult = tjResult
      that.init(ids, type)
    })
  },
  methods: {
    init (ids, type) {
      Object.assign(this._data, this.$options.data())
      this.ids = ids
      this.type = type
      this.fields = []
      switch (type) {
        case 1:
          this.inputForm.filename = '人员信息'
          this.inputForm.selectIds = ids.split(',')
          this.fields = this.fields1
          break
        case 2:
          this.inputForm.filename = '体检结果'
          this.loading = true
          if (this.ids.split(',').length > 1) {
              dataExportService.getItemList().then(({ data }) => {
              this.fields2 = data
              data.forEach((e) => {
                let fieldList = e.itemIds.map(item => e.id + '_'+ item)
                this.fields.push({
                  field: fieldList,
                  label: e.groupName
                })
              })
              this.loading = false
            })
          } else {
            this.$http({
              url: '/item/itemGroupEx/findList',
              method: 'get',
              params: {
                'record.id': this.ids
              }
            }).then(({ data}) => {
              this.fields2 = data
              data.forEach((e) => {
                let fieldList = e.itemIds.map(item => e.id + '_'+ item)
                this.fields.push({
                  field: fieldList,
                  label: e.groupName
                })
              })
              this.loading = false
            })
          }
          break
        case 3:
          this.inputForm.filename = '项目明细'
          this.fields = this.fields3
          break
        case 4:
          this.inputForm.filename = '小项'
          break
        default:
          this.inputForm.filename = '导出文件'
      }
      this.visible = true
      this.$nextTick(() => {
        this.field = []
        this.checkAll = false
      })
    },
    // 选择组合项目
    selectItemGroup () {
      this.$refs.gridSelectnomal.init()
    },
    choiceItemGroup (e) {
      this.field = e
    },
    // 删除行事件
    delRow (index) {
      this.$confirm(`确定删除当前组合项目吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.field.splice(index, 1)
      })
    },
    doSubmit () {
      switch (this.type) {
        case 1:
          this.doSubmit1()
          break
        case 2:
          this.doSubmit2()
          break
        case 3:
          this.doSubmit3()
          break
        case 4:
          this.doSubmit4()
          break
        default:
          this.doSubmit5()
      }
    },
    // 人员基本信息表单提交
    doSubmit1 () {
      if (!this.field.length) {
        this.$message.error('请选择导出字段')
        return
      }
      this.inputForm.exportFields = this.field
        .map((item) => item.field)
      dataExportService
        .exportPersonalInfo(this.inputForm)
        .then(({ data }) => {
          this.$prompt('请输入导出文件名', '若不输入则使用默认文件名', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputPattern: /^(?![ ]*$).*$/,
            inputErrorMessage: '文件名不能为空'
          })
            .then(({ value }) => {
              this.$utils.downloadExcel(data, value)
              this.$message.success('导出文件成功')
            })
            .catch(() => {
              this.$utils.downloadExcel(data, this.inputForm.filename)
            })
          this.visible = false
        })
    },
    doSubmit2 () {
      this.inputForm.selectIds = this.field.map((item) => item.field).join(',').split(',')
      this.inputForm.exportFields = this.fields1.slice(0, 8).map((item) => item.field).join(',').split(',')
      dataExportService.exportItemResult({
        options: this.inputForm,
        ids: this.ids,
        isYang: this.tjResult
      }).then(({ data }) => {
        this.$prompt('请输入导出文件名', '若不输入则使用默认文件名', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputPattern: /^(?![ ]*$).*$/,
          inputErrorMessage: '文件名不能为空'
        }).then(({ value }) => {
          this.$utils.downloadExcel(data, value)
          this.$message.success('导出文件成功')
        }).catch(() => {
          this.$utils.downloadExcel(data, this.inputForm.filename)
        })
        this.visible = false
      })
    },
    doSubmit3 () {
      this.inputForm.selectIds = this.field.map((item) => item.field).join(',').split(',')
      this.inputForm.exportFields = this.fields1.slice(0, 8).map((item) => item.field).join(',').split(',')
      dataExportService.exportProjectDetails({
        options: this.inputForm,
        ids: this.ids
      })
        .then(({ data }) => {
          this.$prompt('请输入导出文件名', '若不输入则使用默认文件名', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputPattern: /^(?![ ]*$).*$/,
            inputErrorMessage: '文件名不能为空'
          }).then(({ value }) => {
            this.$utils.downloadExcel(data, value)
            this.$message.success('导出文件成功')
          }).catch(() => {
            this.$utils.downloadExcel(data, this.inputForm.filename)
          })
          this.visible = false
        })
    },
    doSubmit4 () {
      this.inputForm.selectIds = this.field.map((item) => item.id).join(',').split(',')
      this.inputForm.exportFields = this.fields1.slice(0, 8).map((item) => item.field).join(',').split(',')
      dataExportService.exportSmallItem({
        options: this.inputForm,
        ids: this.ids
      }).then(({ data }) => {
        this.$prompt('请输入导出文件名', '若不输入则使用默认文件名', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputPattern: /^(?![ ]*$).*$/,
          inputErrorMessage: '文件名不能为空'
        }).then(({ value }) => {
          this.$utils.downloadExcel(data, value)
          this.$message.success('导出文件成功')
        }).catch(() => {
          this.$utils.downloadExcel(data, this.inputForm.filename)
        })
        this.visible = false
      })
    },
    handleCheckAllChange (val) {
      this.field = val ? this.fields : []
      this.isIndeterminate = false
    },
    handleCheckedCitiesChange (value) {
      let checkedCount = value.length
      this.checkAll = checkedCount === this.fields.length
      this.isIndeterminate = checkedCount > 0 && checkedCount < this.fields.length
    }
  }
}
</script>
<style lang="less" scoped>
.checkBox-style {
  width: 160px;
  overflow: hidden;
  margin: 0 4px 10px !important;
}
</style>
