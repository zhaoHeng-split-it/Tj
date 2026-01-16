<template>
  <div>
    <el-dialog
      :close-on-click-modal="false"
      v-dialogDrag
      title="人员拆分"
      width="80%"
      :visible.sync="visible">
      <div style="text-align: right;font-size: 16px;">
        <span>费用汇总： 发票金额(元) <span style="font-weight: 600">{{invoiceValue}} </span>     结算人数 <span style="font-weight: 600">{{ rightTableList.length }}</span></span>
      </div>
      <el-row :gutter="15">
        <el-col :span="12">
          <div style="margin-bottom: 12px">
            <span>未拆分人员：</span>
            <el-button type="primary" size="mini"
                       :disabled="leftDataListSelections.length === 0"
                       @click="leftSelectAll"
            >批量添加</el-button>
          </div>
            <vxe-table
                    show-overflow
                    border="full"
                    auto-resize
                    resizable
                    height="500px"
                    :loading="loading"
                    :scroll-y="{
                      enabled: true,
                      gt: 30
                    }"
                    size="small" ref="table"
                    show-header-overflow
                    @checkbox-change="leftHandleCheckboxChange"
                    @checkbox-all="leftHandleCheckAll"
                    highlight-hover-row :menu-config="{}" :print-config="{}"
                    :import-config="{}" :export-config="{}" :sort-config="{ remote: true }" :data="leftTableList"
                    :checkbox-config="{}" header-align="center" align="center">
                <vxe-column type="seq" width="60"></vxe-column>
                <vxe-column type="checkbox" width="60px"></vxe-column>
                <vxe-column field="name" min-width="100" title="姓名">
                </vxe-column>
                <vxe-column field="gender" min-width="80" title="性别">
                    <template slot-scope="scope">
                        {{ $dictUtils.getDictLabel("disease_gender", scope.row.gender, '-') }}
                    </template>
                </vxe-column>
                <vxe-column field="age" min-width="80" title="年龄">
                </vxe-column>
                <vxe-column field="actualReceivedAmount" min-width="80" title="应收金额">
                </vxe-column>
                <vxe-column field="amountReceivable" min-width="80" title="实收金额">
                </vxe-column>
                <vxe-column width="120" title="操作">
                    <template slot-scope="scope">
                        <el-button type="text" icon="el-icon-check" size="small"
                                   @click="leftSelectRow(scope.$rowIndex)"
                        >选择</el-button>
                    </template>
                </vxe-column>
            </vxe-table>
        </el-col>
        <el-col :span="12">
          <div style="margin-bottom: 12px">
            <span>已拆分人员：</span>
            <el-button type="primary" size="mini"
                       @click="removeAll"
                       :disabled="rightDataListSelections.length === 0"
            >批量移除</el-button>
          </div>
            <vxe-table
                    show-overflow
                    border="full"
                    auto-resize
                    resizable
                    height="500px"
                    :loading="loading"
                    :scroll-y="{
                      enabled: true,
                      gt: 30
                    }"
                    size="small" ref="table"
                    show-header-overflow
                    @checkbox-change="rightHandleCheckboxChange"
                    @checkbox-all="rightHandleCheckAll"
                    highlight-hover-row :menu-config="{}" :print-config="{}"
                    :import-config="{}" :export-config="{}" :sort-config="{ remote: true }" :data="rightTableList"
                    :checkbox-config="{}" header-align="center" align="center">
                <vxe-column type="seq" width="60"></vxe-column>
                <vxe-column type="checkbox" width="60px"></vxe-column>
                <vxe-column field="name" min-width="100" title="姓名">
                </vxe-column>
                <vxe-column field="gender" min-width="80" title="性别">
                    <template slot-scope="scope">
                        {{ $dictUtils.getDictLabel("disease_gender", scope.row.gender, '-') }}
                    </template>
                </vxe-column>
                <vxe-column field="age" min-width="80" title="年龄">
                </vxe-column>
                <vxe-column field="actualReceivedAmount" min-width="80" title="应收金额">
                </vxe-column>
                <vxe-column field="amountReceivable" min-width="80" title="实收金额">
                </vxe-column>
                <vxe-column width="120" title="操作">
                    <template slot-scope="scope">
                        <el-button type="text" icon="el-icon-check" size="small"
                                   @click="removeRight(scope.$rowIndex)"
                        >移除</el-button>
                    </template>
                </vxe-column>
            </vxe-table>
<!--          <el-table max-height="550" :data="rightTableList" border size="mini" @selection-change="rightSelectionChangeHandle"-->
<!--                    v-loading="loading" class="table">-->
<!--            <el-table-column type="selection" header-align="center" align="center" width="50">-->
<!--            </el-table-column>-->
<!--            <el-table-column type="index" label="序号" align="center" width="50"></el-table-column>-->

<!--            <el-table-column prop="name" label="姓名" align="center" ></el-table-column>-->
<!--            <el-table-column prop="gender" label="性别" align="center" >-->
<!--              <template slot-scope="scope">-->
<!--                {{ $dictUtils.getDictLabel("disease_gender", scope.row.gender, '-') }}-->
<!--              </template>-->
<!--            </el-table-column>-->
<!--            <el-table-column prop="age" label="年龄" align="center" ></el-table-column>-->
<!--            <el-table-column prop="actualReceivedAmount" label="应收金额" align="center"></el-table-column>-->
<!--            <el-table-column prop="amountReceivable" label="实收金额" align="center" ></el-table-column>-->
<!--            <el-table-column header-align="center" align="center" fixed="right" width="130" label="操作">-->
<!--              <template slot-scope="scope">-->
<!--                <el-button type="text" icon="el-icon-close" size="small" @click="removeRight(scope.$index)"-->
<!--                >移除</el-button>-->
<!--              </template>-->
<!--            </el-table-column>-->
<!--          </el-table>-->
        </el-col>
      </el-row>
      <span slot="footer" class="dialog-footer">
      <el-button size="small" @click="visible = false">关闭</el-button>
      <el-button size="small" type="primary"  @click="doSubmit()" v-noMoreClick>确定</el-button>
    </span>
    </el-dialog>
  </div>
</template>

<script>
import depChargesService from '@/api/charge/depChargesService'

export default {
  data () {
    return {
      visible: false,
      loading: false,
      batchId: '',
      leftTableList: [],
      rightTableList: [],
      leftDataListSelections: [],
      rightDataListSelections: [],
      invoiceValue: '',
      settlementCount: '',
      mainId: '',
      state: ''
    }
  },
  components: {
  },
  computed: {
    // async invoiceValue () {
    //   if (this.rightTableList.length === 0) {
    //     return 0
    //   } else {
    //     let {data} = this.$http({
    //       url: '/cost/tjPersonalCost/calculateAmount',
    //       method: 'get',
    //       params: {
    //         type: '1',
    //         amounts: this.rightTableList.map((item) => {
    //           return item.amountReceivable
    //         }).join(',')
    //       }
    //     })
    //     return data
    //   }
    // }
  },
  methods: {
    computedInvoiceValue () {
      if (this.rightTableList.length > 0) {
        this.$http({
          url: '/cost/tjPersonalCost/calculateAmount',
          method: 'get',
          params: {
            type: '1',
            amounts: this.rightTableList.map((item) => {
              return item.amountReceivable
            }).join(',')
          }
        }).then(({data}) => {
          this.invoiceValue = data
        })
      } else {
        this.invoiceValue = 0
      }
    },
    /**
     * 2024/10/16 9:33
     * 作者：赵小赵先生
     * 批量移除
     **/
    removeAll () {
      if (this.state === '1') {
        this.$message.error('已付费人员不允许操作')
        return
      }
      // let isPayList = this.rightTableList.filter((item) => {
      //   return item.isPay === '1' || item.isPay === '5'
      // })
      // if (isPayList.length) {
      //   this.$message.warning('不能移除已收费的人员!')
      //   return
      // }
      this.leftTableList = this.leftTableList.concat(this.rightDataListSelections)
      this.rightTableList = this.rightTableList.filter(item => !this.rightDataListSelections.includes(item))
      this.computedInvoiceValue()
    },
    /**
     * 2024/10/16 9:31
     * 作者：赵小赵先生
     * 多选添加
     **/
    leftSelectAll () {
      if (this.state === '1') {
        this.$message.error('已付费人员不允许操作')
        return
      }
      // 将已选择的数据添加到右侧
      this.rightTableList = this.rightTableList.concat(this.leftDataListSelections)
      // 将已添加的数据从左侧删除
      this.leftTableList = this.leftTableList.filter(item => !this.leftDataListSelections.includes(item))
      this.leftDataListSelections = []
      this.computedInvoiceValue()
    },
    // 选择
    leftSelectRow (index) {
      if (this.state === '1') {
        this.$message.error('已付费人员不允许操作')
        return
      }
      this.rightTableList.push(this.leftTableList[index])
      this.leftTableList.splice(index, 1)
      this.computedInvoiceValue()
    },
    // 移除
    removeRight (index) {
      if (this.state === '1') {
        this.$message.error('已付费人员不允许操作')
        return
      }
      this.leftTableList.push(this.rightTableList[index])
      this.rightTableList.splice(index, 1)
      this.computedInvoiceValue()
    },
    init (batchId, mainId, state) {
      this.leftTableList = []
      this.rightTableList = []
      this.leftDataListSelections = []
      this.rightDataListSelections = []
      this.batchId = batchId
      this.mainId = mainId
      this.visible = true
      this.loading = true
      // state == '1' ? '已付费' : '未付费'
      this.state = state
      this.$nextTick(() => {
        depChargesService.getSplitStaff({
          id: mainId || '',
          comBatch: {
            id: batchId
          }
        }).then(({data}) => {
          this.leftTableList = data.Unsplit
          this.rightTableList = data.staffList
          // this.invoiceValue = data.invoiceValue
          // this.settlementCount = data.settlementCount
          this.loading = false
        })
      })
    },
    // 表单提交
    doSubmit () {
      let dataForm = {
        comBatch: {
          id: this.batchId
        },
        detailDTOList: this.rightTableList.map((item) => {
          return {
            record: {
              id: item.recordId
            },
            actualReceivedAmount: item.amountReceivable,
            name: item.name,
            gender: item.gender,
            amountReceivable: item.amountReceivable
          }
        })
        // this.rightTableList
      }
      if (this.mainId) {
        dataForm.id = this.mainId
      }
      this.loading = true
      // console.log(dataForm)
      depChargesService.personnelSplit(dataForm).then(({data}) => {
        this.$message.success(data)
        this.loading = false
        this.$emit('refreshList')
        this.visible = false
      }).catch(() => {
        this.loading = false
      })
    },
    // 左侧选中
    leftHandleCheckboxChange ({records}) {
      this.leftDataListSelections = records
    },
    // 左侧全选
    leftHandleCheckAll ({records}) {
      this.leftDataListSelections = records
    },
    // 右侧选中
    rightHandleCheckboxChange ({records}) {
      this.rightDataListSelections = records
    },
    // 右侧全选
    rightHandleCheckAll ({records}) {
      this.rightDataListSelections = records
    }
  }
}
</script>


