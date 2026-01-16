// 减项
<template>
  <el-drawer
    :visible.sync="visible"
    size="45%"
    :withHeader="false"
    :modal="isModal"
    class="el-drawer-right"
    :before-close="handleBeforeClose"
    :destroy-on-close="true"
    append-to-body
  >
    <div class="height-100 width-100 departmentEntry-drawer">
      <div class="drawer-header flex justify-between">
        <div class="drawer-header-title">{{title}}</div>
        <div class="drawer-header-close" style="cursor: pointer;" @click="handleClose">
          <i class="el-icon-close"></i>
        </div>
      </div>
      <div class="drawer-content">
        <div class="drawer-content-table">
          <vxe-toolbar v-if="method === 'plus'">
            <template #buttons>
              <el-row>
                <el-button
                  type="primary"
                  size="mini"
                  icon="el-icon-plus"
                  @click="add()"
                  >添加</el-button
                >
              </el-row>
            </template>
          </vxe-toolbar>
          <div :style="{'height': method === 'minus' ? '100%' : 'calc(100% - 100px)'}">
            <!-- 加项and减项  list数据 -->
            <vxe-table
              border="full"
              auto-resize
              resizable
              :height="method === 'minus' ? 'auto' : '48%'"
              :loading="loading"
              size="small"
              ref="table"
              show-header-overflow
              show-overflow
              highlight-hover-row
              :menu-config="{}"
              :print-config="{}"
              :import-config="{}"
              :export-config="{}"
              :sort-config="{ remote: true }"
              :data="dataList"
              :checkbox-config="{
                reserve: true, // 是否保留勾选状态
              }"
              :row-config="{
                keyField: 'id'
              }"
              header-align="center"
              align="center"
            >
              <!-- <vxe-column type="checkbox" width="40px"></vxe-column> -->
              <vxe-column field="packageName" min-width="180" title="套餐名称">
              </vxe-column>
              <vxe-column field="groupName" min-width="80" title="组合名称">
              </vxe-column>
              <vxe-column field="payType" min-width="80" title="支付类型">
                <template slot-scope="scope">
                  {{scope.row.payType === '0' ? '自费' : scope.row.payType === '1' ? '公费' : ''}}
                </template>
              </vxe-column>
              <vxe-column field="sex" min-width="60" title="性别">
                <template slot-scope="scope">
                  {{ $dictUtils.getDictLabel("disease_gender", scope.row.sex, '-') }}
                </template>
              </vxe-column>
              <vxe-column field="amountReceivable" min-width="60" title="单价">
              </vxe-column>
              <vxe-column field="discount" min-width="50" title="折扣">
              </vxe-column>
              <vxe-column field="amountPaid" min-width="60" title="现价">
              </vxe-column>
              <vxe-column min-width="80" title="操作" fixed="right" v-if="method === 'minus'">
                <template slot-scope="scope">
                  <el-button :disabled="scope.row.isDeduction === '1'" @click="minusDel(scope.row.id)" type="text" icon="el-icon-del" size="small">删除</el-button>
                </template>
              </vxe-column>
            </vxe-table>
            <!-- 加项-分页 -->
            <!-- <vxe-pager
              background
              v-if="method === 'plus'"
              size="small"
              :current-page="tablePage.currentPage"
              :page-size="tablePage.pageSize"
              :total="tablePage.total"
              :page-sizes="[5, 10, 20, 100, 1000, {label: '全量数据', value: 1000000}]"
              :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
              @page-change="currentChangeHandle">
            </vxe-pager> -->
            <!-- 加项-选中的套餐数据 -->
            <vxe-table
              border="full"
              v-if="method === 'plus'"
              style="margin-top: 4%;"
              auto-resize
              resizable
              height="48%"
              :loading="loading"
              size="small"
              ref="table"
              show-header-overflow
              show-overflow
              highlight-hover-row
              :menu-config="{}"
              :print-config="{}"
              :import-config="{}"
              :export-config="{}"
              :sort-config="{ remote: true }"
              :data="newList"
              :checkbox-config="{
                reserve: true, // 是否保留勾选状态
              }"
              :row-config="{
                keyField: 'id'
              }"
              header-align="center"
              align="center"
            >
              <!-- <vxe-column type="checkbox" width="40px"></vxe-column> -->
              <!-- <vxe-column field="packageName" min-width="180" title="套餐名称">
              </vxe-column> -->
              <vxe-column field="groupName" min-width="80" title="组合名称">
              </vxe-column>
              <vxe-column field="payType" min-width="80" title="支付类型">
                <template slot-scope="scope">
                  <el-select size="mini" style="width: 100%;" v-model="scope.row.payType">
                    <el-option key="0" label="自费" value="0"></el-option>
                    <el-option key="1" label="公费" value="1"></el-option>
                  </el-select>
                </template>
              </vxe-column>
              <vxe-column field="sex" min-width="60" title="性别">
                <template slot-scope="scope">
                  {{ $dictUtils.getDictLabel("disease_gender", scope.row.sex, '-') }}
                </template>
              </vxe-column>
              <vxe-column field="amountReceivable" min-width="60" title="单价">
              </vxe-column>
              <vxe-column field="discount" min-width="110" title="折扣">
<!--                <template slot-scope="scope">-->
<!--                  <el-input-number-->
<!--                    style="width: 100px"-->
<!--                    size="mini"-->
<!--                    :min="0"-->
<!--                    :max="10"-->
<!--                    v-model="scope.row.discount"-->
<!--                    @input.native="-->
<!--                    changeInputPt2($event, 2, 10, scope.row.packageName)-->
<!--                    "-->
<!--                    @change="-->
<!--                      handlerNumChange(-->
<!--                        'row',-->
<!--                        scope.$rowIndex,-->
<!--                        scope.row.packageName-->
<!--                      )-->
<!--                    "-->
<!--                  ></el-input-number>-->
<!--                </template>-->
                <!-- <template slot-scope="scope">
                  <el-input placeholder="请输入" size="mini" v-model="scope.row.discount"></el-input>
                </template> -->
              </vxe-column>
              <vxe-column field="amountPaid" min-width="60" title="现价">
                <template slot-scope="scope">
                  <el-input :disabled="scope.row.isDiscount === '0'" placeholder="请输入" size="mini" @change="changeTableAmountPaid(scope.$rowIndex ,scope.row)" v-model="scope.row.amountPaid"></el-input>
                </template>
              </vxe-column>
              <vxe-column min-width="80" title="操作" fixed="right">
                <template slot-scope="scope">
                  <el-button @click="plusDel(scope.$rowIndex)" type="text" icon="el-icon-del" size="small">删除</el-button>
                </template>
              </vxe-column>
            </vxe-table>
          </div>
          <!-- 总计 -->
          <div v-if="method === 'plus'" class="departmentEntry-table-summarize flex justify-end align-center">
            <div>
              <span>项目总数 ：</span
              ><span class="summarize-value-weight">{{
                dataList.length + newList.length
              }}</span>
            </div>
            <div>
              <span>原价 ：</span
              ><span class="summarize-value-weight">{{
                inputForm.recordDTO.amountReceivable
              }}</span>
            </div>
            <div class="flex align-center">
              <span>折扣 ：</span><span
              class="summarize-value-blue summarize-value-weight"
            >{{ inputForm.recordDTO.discount }}</span
            >
            </div>
            <div>
              <span>现价 ：</span
              ><span
                class="summarize-value-blue summarize-value-weight"
                >{{ inputForm.recordDTO.amountPaid }}</span
              >
            </div>
          </div>
        </div>
      </div>
      <div class="drawer-footer flex justify-end align-center">
        <div class="drawer-footer-btns">
          <el-button class="btn-style" plain size="small" @click="handleClose()"
            >关闭</el-button
          >
          <el-button
            class="btn-style"
            type="primary"
            size="small"
            v-if="method === 'plus'"
            @click="doSubmit()"
            >确认</el-button
          >
        </div>
      </div>
    </div>
    <!-- 组合项目 -->
    <individualIndexProject
      ref="individualIndexProject"
      type="kslr"
      :groupIds="groupIds"
      @checkList="checkProjectList"
    />
  </el-drawer>
</template>

<script>
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
import individualIndexProject from '../../IndividualRegistration/components/individualIndex-project'
import debounce from 'lodash/debounce'
import {isMoney} from "@/utils/validate";
export default {
  components: {
    individualIndexProject
  },
  data () {
    return {
      adjustPricesMsg: '',
      title: '',
      method: '',
      loading: false,
      // 展示当前抽屉-选择套餐
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: false,
      recordId: '', // 当前记录id
      sex: '', // 当前人员性别
      dataList: [], // 原有的项目
      newList: [], // 新添加的项目
      // 已选中组合项目id
      groupIds: [],
      inputForm: {
        recordDTO: {
          discount: 10, // 折扣
          amountReceivable: 0, // 现价
          amountPaid: 0 // 原价
        }
      },
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 5,
        orders: []
      }
    }
  },
  computed: {
    userInfo: {
      get () {
        return JSON.parse(localStorage.getItem('user'))
      }
    }
  },
  methods: {
    // 计算总折扣
    amountPaidChange () {
      let {amountPaid, amountReceivable} = this.inputForm.recordDTO
      this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        method: 'get',
        params: {
          // 算出的值*10 为当前折扣 因此方法为除法算法  因此 除0.1  即 0.5*10 = 0.5 / 0.1
          amounts: amountPaid + ',' + amountReceivable + ',' + '0.1',
          type: '3'
        }
      }).then(({data}) => {
        this.inputForm.recordDTO.discount = data
      })
    },
    changeTableAmountPaid (index, {amountPaid, amountReceivable}) {
      if (amountPaid * 1 > amountReceivable * 1) {
        this.adjustPricesMsg = '现价不可超出原价'
        this.$message.error(this.adjustPricesMsg)
        return
      }
      this.adjustPricesMsg = ''
      this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        method: 'get',
        params: {
          // 算出的值*10 为当前折扣 因此方法为除法算法  因此 除0.1  即 0.5*10 = 0.5 / 0.1
          amounts: amountPaid + ',' + amountReceivable + ',0.1',
          type: '3'
        }
      }).then(({data}) => {
        this.$set(this.newList[index], 'discount', data)
        this.handlerNumSum()
        if (data < this.userInfo.zhMoney) {
          this.$http({
            url: '/cost/tjPersonalCost/calculateAmount',
            method: 'get',
            params: {
              // 算出的值*10 为当前折扣 因此方法为除法算法  因此 除0.1  即 0.5*10 = 0.5 / 0.1
              amounts: amountReceivable + ',' + this.userInfo.zhMoney + ',0.1',
              type: '2'
            }
          }).then((res) => {
            this.adjustPricesMsg = '折扣权限不足，最低折扣价格为：' + res.data
            this.$message.error(this.adjustPricesMsg)
          })
        } else {
          this.adjustPricesMsg = ''
        }
      })
    },
    init (recordId, method, sex) {
      this.method = method
      this.sex = sex
      this.visible = true
      this.recordId = recordId
      this.newList = []
      this.$nextTick(() => {
        if (method === 'plus') {
          this.getPlusData()
          this.title = '加项'
        } else if (method === 'minus') {
          this.title = '减项'
          this.getMinusData()
        }
      })
    },
    // 减项-外部list数据（原有的数据）
    getMinusData () {
      this.loading = true
      departmentEntryService.minusList({
        recordId: this.recordId
      }).then(({ data }) => {
        this.dataList = data
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    // 减项删除
    minusDel (id) {
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        departmentEntryService.minusDel({
          groupId: id,
          recordId: this.recordId
        }).then(({ data }) => {
          this.$message.success(data)
          this.getMinusData()
          this.loading = false
        })
      })
    },
    // 加项-外部list数据（原有的数据）
    getPlusData () {
      this.loading = true
      departmentEntryService.plusList({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        record: {
          id: this.recordId
        }
      }).then(({ data }) => {
        this.dataList = data
        // 计算总单价，总现价
        this.handlerNumSum()
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    // 添加组合
    add () {
      var comList = [...this.newList, ...this.dataList]
      this.groupIds = comList.map(item => item.id)
      this.$refs.individualIndexProject.init(this.sex)
    },
    // 加项删除
    plusDel (index) {
      this.newList.splice(index, 1)
      // 计算总单价，总现价
      this.handlerNumSum()
    },
    // 选中的组合 展示在新的table中，可操作
    checkProjectList ({ list }) {
      // 删除list中与该人员重复的项目
      this.groupIds.map((item) => {
        list.map((val, index) => {
          if (item === val.id) {
            list.splice(index, 1)
          }
        })
      })
      let newList = []
      if (list.length > 0) {
        for (let index = 0; index < list.length; index++) {
          const group = list[index]
          newList.push({
            id: group.id, // 组合项目ID 必需
            groupName: group.name, // 组合项目名称
            sex: group.sex,
            record: {
              id: this.recordId // 体检编号
            },
            dept: {
              id: group.deptId // 科室id
            },
            isAddItem: 1, // 是否加项标识
            discount: 10, // 折扣 必需
            amountPaid: this.setRadix(group.price, 3), // 现价（实收金额） 必需
            amountReceivable: this.setRadix(group.price, 3), // 原价（应收金额） 必需
            payType: '0', // 支付类型 0：自费
            delFlag: 0
          })
        }
      }
      this.newList = [...newList, ...this.newList]
      // 计算总单价，总现价
      this.handlerNumSum()

    },
    // 价格保留两位小数
    setRadix (e, i) {
      return (Math.round(e * 100) / 100).toFixed(2)
      e = (typeof e) === 'number' ? e.toString() : e
      if (e.indexOf('.') >= 0) {
        let length = e.split('.')[1].length === 1 ? '0' : ''
        e = e.substring(0, e.indexOf('.') + i) + length
      } else {
        e = e + '.00'
      }
      return e
    },
    // 判断折扣权限 计算现价 限制小数位
    changeInputPt2 (e, i, l = 0, type) {
      let getDiscountNum = 10
      let getDiscountText = 10
      if (type === 'all') {
        getDiscountNum = this.userInfo.begMoney || 10
        getDiscountText = '总折扣'
      } else {
        getDiscountNum = type ? (this.userInfo.tcMoney || 10) : (this.userInfo.zhMoney || 10)
        getDiscountText = type ? '套餐项目' : '组合项目'
      }
      let value = e.target.value
      if (e.target.value < getDiscountNum) {
        this.$message.warning(`折扣权限不足,当前你${getDiscountText}能够打折的最大折扣为:${getDiscountNum}折!`)
        return
      }
      if (e.target.value.indexOf('.') >= 0) {
        value = e.target.value.substring(0, e.target.value.indexOf('.') + i)
      }
      if (l > 0) {
        e.target.value = value >= 10 ? 10 : value.substring(0, l)
      } else {
        e.target.value = value
      }
    },
    // 判断折扣权限 计算现价 限制小数位
    handlerNumChange: debounce(function (type, index, packageName) {
      let getDiscountNum = 10
      let getDiscountText = 10
      if (packageName === 'all') {
        getDiscountNum = this.userInfo.begMoney || 10
        getDiscountText = '总折扣'
      } else {
        getDiscountNum = packageName ? (this.userInfo.tcMoney || 10) : (this.userInfo.zhMoney || 10)
        getDiscountText = packageName ? '套餐项目' : '组合项目'
      }
      if (type === 'row') {
        if (this.newList[index].discount < getDiscountNum) {
          this.newList[index].discount = this.newList[index].discount <= getDiscountNum ? getDiscountNum : this.newList[index].discount
          this.$message.warning(`折扣权限不足,当前你${getDiscountText}能够打折的最大折扣为:${getDiscountNum}折!`)
          return
        }

        // 原价 * 折扣（折扣取整，否则计算有误）
        let amountPaid = this.newList[index].amountReceivable * (this.newList[index].discount * 10)
        amountPaid = amountPaid / 100
        // 现价保留两位小数
        this.newList[index].amountPaid = this.setRadix(amountPaid, 3)
      } else {
        if (this.inputForm.recordDTO.discount < getDiscountNum) {
          this.inputForm.recordDTO.discount = this.inputForm.recordDTO.discount <= getDiscountNum ? getDiscountNum : this.inputForm.recordDTO.discount
          this.$message.warning(`折扣权限不足,当前你${getDiscountText}能够打折的最大折扣为:${getDiscountNum}折!`)
          return
        }
        for (let i = 0; i < this.newList.length; i++) {
          const element = this.newList[i]
          // 整体赋值折扣价
          element.discount = this.inputForm.recordDTO.discount
          // 原价 * 折扣（折扣取整，否则计算有误）
          let amountPaid = element.amountReceivable * (element.discount * 10)
          amountPaid = amountPaid / 100
          element.amountPaid = this.setRadix(amountPaid, 3)
        }
      }
      this.handlerNumSum()
    }, 100),
    // 计算原价，现价
    handlerNumSum () {
      let amountReceivable = 0 // 现价
      let amountPaid = 0 // 原价
      let lists = [...this.dataList, ...this.newList]
      for (let i = 0; i < lists.length; i++) {
        amountReceivable += lists[i].amountReceivable * 1
        amountPaid += lists[i].amountPaid * 1
      }

      this.inputForm.recordDTO.amountReceivable = this.setRadix(amountReceivable, 3)
      this.inputForm.recordDTO.amountPaid = this.setRadix(amountPaid, 3)
      this.amountPaidChange()
    },
    // 当前页
    currentChangeHandle ({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.getPlusData()
    },
    // 排序
    sortChangeHandle (column) {
      this.tablePage.orders = []
      if (column.order != null) {
        this.tablePage.orders.push({column: this.$utils.toLine(column.property), asc: column.order === 'asc'})
      }
      this.getPlusData()
    },
    // 点击遮罩层是否关闭当前弹窗
    handleBeforeClose (done) {
      done()
      if (this.method === 'minus') {
        this.$emit('getDeptData')
      }
    },
    // 关闭弹窗
    handleClose () {
      this.visible = false
      if (this.method === 'minus') {
        this.$emit('getDeptData')
      }
    },
    // 提交选中套餐
    doSubmit () {
      if (this.adjustPricesMsg) {
        this.$message.error(this.adjustPricesMsg)
        return
      }
      this.loading = true
      departmentEntryService.plusSave(this.newList).then(({ data }) => {
        this.$message.success(data)
        this.$emit('getDeptData')
        this.loading = false
        this.visible = false
      }).catch(() => {
        this.loading = false
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.departmentEntry-drawer {
  .drawer-header {
    padding: 12px 16px;
    border-bottom: 1px solid #f0f0f0;
    .drawer-header-title {
      color: #242424;
    }
    .drawer-header-close {
      color: rgba($color: #000000, $alpha: 0.9);
      font-size: 16px;
    }
  }
  .drawer-content {
    padding: 16px;
    height: calc(100% - 46px - 50px);
    border-bottom: 1px solid #f0f0f0;
    .drawer-content-search {
      margin-bottom: 12px;
      .el-input-group__append,
      .el-input-group__prepend {
        background: #1890ff;
        padding: 7px 20px 0;
        border-color: #1890ff;
      }
    }
    .drawer-content-prompt {
      padding: 6px 16px;
      color: #548aff;
      font-size: 14px;
      margin-bottom: 12px;
      .drawer-prompt-text {
        margin-right: 16px;
      }
      .drawer-prompt-btn {
        cursor: pointer;
      }
    }
    .drawer-content-table {
      background: #fff;
      height: 100%;
      // height: calc(100% - 90px);
    }
  }
  .drawer-footer {
    padding: 0 16px;
    height: 50px;
  }
}
</style>
<style lang="scss" scoped>
.departmentEntry-package {
  .drawer-content-search {
    .el-input-group__append,
    .el-input-group__prepend {
      background: #1890ff;
      padding: 7px 20px 0;
      border-color: #1890ff;
    }
  }
}
.departmentEntry-table-summarize {
  margin-top: 16px;
  color: #242424;
  & div {
    margin-left: 20px;
  }
  // 总计
  .summarize-value-weight {
    font-weight: 600;
  }
  .summarize-value-orange {
    color: #ff9900;
  }
  .summarize-value-blue {
    color: #0243ff;
  }
}
</style>
