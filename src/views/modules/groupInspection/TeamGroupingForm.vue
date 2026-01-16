<!-- 团检分组弹窗 -->
<template>
  <div>
    <el-drawer :wrapperClosable="method == 'view'" :title="title" :visible.sync="visible" direction="rtl" size="50%">
      <div style="padding: 16px">
        <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading" :class="method === 'view' ? 'readonly' : ''" :disabled="method === 'view'" label-width="120px">
          <el-row :gutter="15">
            <el-col :span="12">
              <el-form-item label="分组名称" prop="groupName" :rules="[{ required: true, message: '分组名称不能为空', trigger: 'blur' }]">
                <el-input v-model="inputForm.groupName" placeholder="请填写分组名称"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="单位名称" prop="comId" :rules="[{ required: true, message: '单位不能为空', trigger: 'blur' }]">
                <el-select v-model="inputForm.comId" placeholder="请选择单位" @change="changeCom">
                  <el-option v-for="item in unitList" :key="item.id" :label="item.name" :value="item.id"> </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="部门" prop="comDept.id" :rules="[]">
                <el-select v-model="inputForm.comDept.id" placeholder="请选择">
                  <el-option v-for="item in deptList" :key="item.id" :label="item.deptName" :value="item.id"> </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="批次名称" prop="comBatch.id" :rules="[{ required: true, message: '批次不能为空', trigger: 'blur' }]">
                <el-select v-model="inputForm.comBatch.id" placeholder="请选择">
                  <el-option v-for="item in batchList" :key="item.id" :label="item.batchName" :value="item.id"> </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="体检类型" prop="tjType" :rules="[{ required: true, message: '体检类型不能为空', trigger: 'change' }]">
                <el-select v-model="inputForm.tjType" placeholder="请选择" clearable>
                  <el-option v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')" :key="item.value" :label="item.label" :value="item.value"> </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="婚姻状况" prop="maritalStatus" :rules="[]">
                <el-select v-model="inputForm.maritalStatus" placeholder="请选择">
                  <el-option v-for="item in $dictUtils.getDictList('DICT_MARITAL_STATUS')" :key="item.value" :label="item.label" :value="item.value"> </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="限制年龄" prop="isRestrictAge" :rules="[]">
                <el-radio-group v-model="inputForm.isRestrictAge" @change="resetAgeHandel">
                  <el-radio v-for="item in $dictUtils.getDictList('yes_no')" :label="item.value" :key="item.id">{{ item.label }}</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="分组性别" prop="sex" :rules="[]">
                <el-select v-model="inputForm.sex" placeholder="请选择" @change="getItem" clearable>
                  <el-option v-for="item in $dictUtils.getDictList('DICT_SEX')" :key="item.value" :label="item.label" :value="item.value"> </el-option>
                  <el-option label="不限制" value="NR"> </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12" v-if="inputForm.isRestrictAge === '1'">
              <el-form-item label="年龄下限" prop="ageLow" :rules="[{ required: inputForm.isRestrictAge === '1', message: '年龄下限不能为空', trigger: 'blur' },
              { validator: validator.isDigits, trigger: 'blur' }
              ]">
                <el-input v-model="inputForm.ageLow" @input="ageHandel(inputForm.ageLow)" label="年纪下限"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12" v-if="inputForm.isRestrictAge === '1'">
              <el-form-item label="年龄上限" prop="ageHigh" :rules="[{ required: inputForm.isRestrictAge === '1', message: '年龄上限不能为空', trigger: 'blur' },
              { validator: validator.isDigits, trigger: 'blur' }
              ]">
                <el-input v-model="inputForm.ageHigh" @input="ageHandel1(inputForm.ageHigh)" label="年纪上限"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="原价" prop="amountReceivable" :rules="[{ validator: validator.isMoney, trigger: 'change' }]">
                <el-input disabled v-model="inputForm.amountReceivable" placeholder="请填写原价">
                  <template slot="append">元</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="现价" prop="amountPaid" :rules="[{ validator: validator.isMoney, trigger: 'change' }]">
                <el-input @blur="changeListdiscount"  v-model="inputForm.amountPaid" placeholder="请填写现价">
                  <template slot="append">元</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="折扣" prop="discount" :rules="[]">
                <el-input-number disabled  controls-position="right" v-model="inputForm.discount"
                                 :step="0.1" :min="0" :max="10"></el-input-number>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="分组优先级" prop="priority" :rules="[{ required: true, message: '优先级不能为空', trigger: 'blur' }]">
                <el-input-number v-model="inputForm.priority" controls-position="right" :min="1" :max="999"></el-input-number>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="分组人数" prop="num" :rules="[]">
                <el-input-number v-model="inputForm.num" controls-position="right" :min="1" :max="999"></el-input-number>
              </el-form-item>
            </el-col>
            <el-col :span="16">
              <el-form-item label="检查类型" prop="checkTypeList" :rules="[]">
                <el-checkbox-group v-model="inputForm.checkTypeList">
                  <el-checkbox label="0">职业病</el-checkbox>
                  <el-checkbox label="1">驾驶员</el-checkbox>
                  <el-checkbox label="2">从业人员</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <div class="prompt-self flex align-center" style="height: 50px; padding: 0 0 0 10px">
              <div style="margin-right: 10px; color: #548aff">体检项目选择:</div>
              <el-button
                class="btn-style"
                v-noMoreClick
                type="primary"
                size="small"
                @click="handlePackage('taocan')"
                >选择套餐</el-button
              >
              <el-button
                class="btn-style"
                v-noMoreClick
                type="primary"
                size="small"
                @click="handlePackage('danxiang')"
                >选择单项组合</el-button
              >
                <el-button
                        class="btn-style"
                        v-noMoreClick
                        type="primary"
                        size="small"
                        @click="useHistoryItem()"
                >复用分组项目</el-button
                >
            </div>
            <div style="background: #fff; min-height: 300px; margin-top: 10px">
              <vxe-table
                border="full"
                auto-resize
                resizable
                height="auto"
                max-height="500px"
                :loading="loadingTable"
                size="small"
                ref="packageTable"
                show-header-overflow
                show-overflow
                highlight-hover-row
                :menu-config="{}"
                :print-config="{}"
                :import-config="{}"
                :export-config="{}"
                :sort-config="{ remote: true }"
                :data="inputForm.itemGroupList"
                :checkbox-config="{ reserve: true }"
                header-align="center"
                align="center"
              >
                <vxe-column type="seq" width="60" title="序号"></vxe-column>
                <vxe-column field="groupName" min-width="180" title="组合名称">
                </vxe-column>
                <vxe-column field="sex" min-width="80" title="性别">
                  <template slot-scope="scope">
                    {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '不限制') }}
                  </template>
                </vxe-column>
                <vxe-column field="amountReceivable" min-width="80" title="单价">
                </vxe-column>
                <vxe-column field="discount" min-width="130" title="折扣">
                  <template slot-scope="scope">
                    <el-input-number
                      style="width: 100px"
                      size="mini"
                      :min="zhMoney"
                      :max="10"
                      :step="0.1"
                      :disabled="scope.row.isDiscount === '0' || scope.row.isDiscount === '' || scope.row.amountReceivable === '0'"
                      v-model="scope.row.discount"
                      @change="
                        handlerNumChange(scope.$rowIndex,scope.row.discount)
                      "
                    ></el-input-number>
                  </template>
                </vxe-column>
                <vxe-column field="amountPaid" min-width="80" title="现价">
                </vxe-column>
                <vxe-column fixed="right" width="100px" title="操作">
                  <template slot-scope="scope">
                    <el-button
                      type="text"
                      icon="el-icon-delete"
                      size="small"
                      @click="handleDelete(scope.$rowIndex)"
                      >删除</el-button
                    >
                  </template>
                </vxe-column>
              </vxe-table>
            </div>
          </el-row>
        </el-form>
        <span class="dialog-footer">
          <el-button size="small" @click="visible = false">取消</el-button>
          <el-button size="small" type="primary" v-if="method !== 'view'" @click="doSubmit()" v-noMoreClick>确定</el-button>
        </span>
      </div>
    </el-drawer>
    <!-- 选择套餐 -->
     <customGridSelect
      ref="customGridSelect"
      title="选择套餐"
      placeholder="选择套餐"
      labelName = 'packageName'
      labelValue = 'id'
      :value = "packageIds"
      size="small"
      :limit = '1'
      @getValue='checkPackageList'
      :columns="[
            {
              prop: 'packageName',
              label: '套餐名称'
            }, {
              prop: 'comName',
              label: '所属单位'
            }, {
              prop: 'sex',
              label: '性别',
              dictName: 'DICT_SEX',
              defaultText: '不限制'
            }, {
              prop: 'amountReceivable',
              label: '原价'
            }, {
              prop: 'discount',
              label: '折扣'
            }, {
              prop: 'amountPaid',
              label: '现价'
            }
          ]"
      :searchs="[
            {
              prop: 'packageName',
              label: '套餐名称'
            }
          ]"
      :dataListUrl="`/combo/tjPackage/list?delFlag=0&sex=${this.inputForm.sex}`"
      queryEntityUrl="/combo/tjPackage/queryById"
    ></customGridSelect>
       <!-- 选择组合项目 -->
      <customGridSelect
        ref="customGridSelect1"
        :value="groupIds"
        title="选择组合项目"
        labelName = 'groupName'
        labelValue = 'id'
        :columns="[
           {
          prop: 'groupName',
          label: '组合项目名称'
        },
        {
          prop: 'price',
          label: '单价'
        },
        {
          prop: 'sex',
          label: '性别',
          dictName: 'DICT_SEX',
          defaultText: '不限'
        },
        {
          prop: 'isDiscount',
          label: '是否打折',
          dictName: 'yes_no'
        }
        ]"
        :searchs=" [
          {
            prop: 'groupName',
            label: '组合名称'
          },
          {
            prop: 'dept.id',
            label: '所属科室',
            type: 'selectList',
            props: {
              dataList: customSearchDataList,
              label: 'deptName',
              value: 'id'
            }
          }
        ]"
        queryEntityMethod="post"
        :dataListUrl="`/item/itemGroup/list?isEnable=1&sex=${inputForm.sex}`"
        queryEntityUrl="/item/itemGroup/findByIds"
        @getValue="checkProjectList"
      ></customGridSelect>
    <customGridSelect
      ref="copyGroupDialog"
      :value="companyGroupId"
      title="选择复用分组"
      labelName = 'groupName'
      labelValue = 'id'
      :columns="[
           {
          prop: 'groupName',
          label: '分组名称'
        },
        {
          prop: 'comName',
          label: '单位名称'
        },
        {
          prop: 'batchName',
          label: '批次名称'
        }
        ]"
      :searchs=" [
          {
            prop: 'groupName',
            label: '分组名称'
          }
        ]"
      dataListUrl="/company/companyGroup/list"
      queryEntityUrl="/company/companyGroup/queryById"
      :limit="1"
      @getValue="checkGroupItem"
    >
      <template slot="colum">
        <el-table-column
          label="操作"
          width="100"
        >
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="viewCompanyGroup(scope.row)"
            >查看</el-button>
          </template>
        </el-table-column>
      </template>
    </customGridSelect>
    <viewCompanyGroupPage ref="viewCompanyGroupPage"></viewCompanyGroupPage>
<!--      <historyItem @saveHistory="saveHistory" ref="historyItem"></historyItem>-->
  </div>
</template>

<script>
import customGridSelect from '@/components/gridSelectDialog/index'
import teamGroupingService from '@/api/groupInspection/teamGroupingService'
import groupInspectionService from '@/api/groupInspection/groupInspectionService'
import { debounce } from 'lodash'
import {isMoney} from '@/utils/validate'
import historyItem from './historyItem.vue'
import viewCompanyGroupPage from '@/views/modules/zyb/groupInspection/viewCompanyGroupPage.vue'
import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'
export default {
  data () {
    return {
      title: '',
      method: '',
      visible: false,
      loading: false,
      loadingTable: false,
      activeName: 'first',
      inputForm: {
        id: '',
        groupName: '',
        comBatch: {
          id: ''
        },
        comDept: {
          id: ''
        },
        ageLow: '',
        ageHigh: '',
        maritalStatus: '',
        tjType: '',
        isRestrictAge: '0',
        priority: '',
        num: '',
        amountReceivable: '0.00',
        discount: '10.0',
        amountPaid: '0.00',
        sex: 'NR',
        comId: '',
        checkType: '',
        checkTypeList: [],
        itemGroupList: [],
        packageGroups: []
      },
      packageCheckboxRecords: [],
      packageIds: '',
      groupIds: '',
      unitList: [],
      options: [],
      batchList: [],
      deptList: [],
      tjDeptList: [],
      companyGroupId: '',
      adjustPricesMsg: '',
      customSearchDataList: []
    }
  },
  components: {
    viewCompanyGroupPage,
    customGridSelect,
    historyItem
  },
  computed: {
    zhMoney () {
      return this.$store.state.user.discount.zhMoney
    }
  },
  methods: {
    /**
     * 2026/1/13 14:31
     * 作者：赵小赵先生
     * 获取查询科室数据列表
     **/
    getsearchDeptList () {
      this.$http({
        url: '/departmentmanagement/tjDept/list',
        methods: 'get',
        params: {
          size: -1
        }
      }).then(({data}) => {
        this.customSearchDataList = data.records
      })
    },
    /**
     * 2025/9/3 16:57
     * 作者：赵小赵先生
     * 行折扣修改
     **/
    async handlerNumChange (index) {
      let {amountReceivable, discount} = this.inputForm.itemGroupList[index]
      let {data} = await this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        method: 'get',
        params: {
          amounts: amountReceivable + ',' + discount + ',' + '0.1',
          type: '2'
        }
      })
      this.$set(this.inputForm.itemGroupList[index], 'amountPaid', data)
      this.$forceUpdate()
      this.handlerAmountPaid()
    },
    /**
     * 2025/8/7 15:19
     * 作者：赵小赵先生
     * 改变现价 计算折扣
     **/
    async amountPaidChange () {
      let val = this.inputForm.amountPaid
      // 判断整数、两位小数
      if (isMoney(val)) {
        let { data } = await this.$http({
          url: '/cost/tjPersonalCost/calculateAmount',
          method: 'get',
          params: {
            amounts: val + ',' + this.inputForm.amountReceivable + ',' + '0.1',
            type: '3'
          }
        })
        this.inputForm.discount = data
      } else {
        this.$message.error('请输入整数或两位小数')
      }
    },
    /**
     * 2025/8/7 15:59
     * 作者：赵小赵先生
     * 改变总折扣计算细项现价
     **/
    changeListdiscount () {
      if (this.inputForm.amountPaid * 1 > this.inputForm.amountReceivable * 1) {
        this.adjustPricesMsg = '现价不可超出原价'
        this.$message.error('现价不可超出原价')
        return
      }
      if (this.inputForm.itemGroupList.length === 0) return
      this.$http({
        url: '/cost/tjPersonalCost/adjustPrices',
        method: 'post',
        data: {
          newTotalPrice: this.inputForm.amountPaid,
          inputParam: this.inputForm.itemGroupList.map((item) => {
            return {
              name: item.id,
              price: item.amountReceivable,
              discountAllowed: item.isDiscount
            }
          })
        }
      }).then(({data}) => {
        if (data.success) {
          this.adjustPricesMsg = ''
          const convertToIdKeyObject = (data) => {
            const result = {}
            data.forEach(item => {
              result[item.name] = item
            })
            return result
          }
          const convertedData = convertToIdKeyObject(data.data)
          this.inputForm.itemGroupList.forEach((item) => {
            item.discount = convertedData[item.id].discount
            item.amountPaid = convertedData[item.id].adjustedPrice
          })
          // 重新计算总折扣
          this.amountPaidChange()
          this.$refs.packageTable.loadData(this.inputForm.itemGroupList)
        } else {
          this.adjustPricesMsg = data.msg
          this.$message.error(data.msg)
        }
      })
    },
    viewCompanyGroup ({id}) {
      this.$refs.viewCompanyGroupPage.init(id)
    },
    checkGroupItem (data) {
      this.$http({
        url: '/company/companyGroup/queryById',
        method: 'get',
        params: {
          id: data.id
        }
      }).then(({ data }) => {
        let list = data.itemGroupList
        this.loadingTable = false
        const setList = (list) => {
          if (data.isGroupEnable === '1') {
            let disableNamesList = data.disableNames.split(',')
            let alertText = disableNamesList.length > 3 ? `${disableNamesList.slice(0, 3).join(',')}等${disableNamesList.length}项` : disableNamesList.join(',')
            this.$alert(`【${alertText}】被禁用,本次无法使用`, '提示', {
              confirmButtonText: '知道了',
              callback: action => {
                this.inputForm.itemGroupList = list.filter(item => {
                  return item.isEnable !== '0'
                })
                // 计算原价现价
                this.$http({
                  url: '/cost/tjPersonalCost/calculateAmount',
                  method: 'get',
                  params: {
                    amounts: this.inputForm.itemGroupList.map(item => item.newAmountPaid).join(','),
                    type: '1'
                  }
                }).then(({data}) => {
                  this.inputForm.amountPaid = data
                })
                // 计算原价现价
                this.$http({
                  url: '/cost/tjPersonalCost/calculateAmount',
                  method: 'get',
                  params: {
                    amounts: this.inputForm.itemGroupList.map(item => item.newAmountReceivable).join(','),
                    type: '1'
                  }
                }).then(({data}) => {
                  this.inputForm.amountReceivable = data
                })
              }
            })
          } else {
            this.inputForm.itemGroupList = list
          }
        }
        if (data.isPriceModify === '1') {
          // 有修改
          let editList = data.modifyNames.split(',')
          let text = editList.length > 3 ? `${editList.slice(0, 3).join(',')}等${editList.length}项` : editList.join(',')
          this.$alert(`【${text}】价格有变化，可前往原分组修改`, '提示', {
            confirmButtonText: '知道了',
            callback: action => {
              this.inputForm.amountPaid = data.newAmountPaid
              this.inputForm.amountReceivable = data.newAmountReceivable
              list.forEach((item) => {
                item.amountPaid = item.newAmountPaid
                item.amountReceivable = item.newAmountReceivable
              })
              setList(list)
            }
          })
        } else {
          this.inputForm.amountPaid = data.amountPaid
          this.inputForm.amountReceivable = data.amountReceivable
          list.forEach((item) => {
            item.amountPaid = item.amountPaid
            item.amountReceivable = item.amountReceivable
          })
          setList(list)
        }
        this.groupIds = list.map(item => item.id).join(',')
        this.inputForm.discount = data.discount
      })
    },
    saveHistory (list) {
      this.inputForm.itemGroupList = list
    },
    useHistoryItem () {
      this.$refs.copyGroupDialog.init()

      // this.$refs.viewCompanyGroupPage.init()
    },
    init (method, id, comId) {
      this.method = method
      this.inputForm.id = id
      // this.inputForm.comId = comId
      this.inputForm.itemGroupList = []
      this.packageIds = ''
      this.groupIds = ''
      this.getUnitList()
      this.getsearchDeptList()
      if (method === 'add') {
        this.title = `新建分组`
      } else if (method === 'edit') {
        this.title = '修改分组'
      } else if (method === 'view') {
        this.title = '查看分组'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.resetAgeHandel()
        this.$refs.inputForm.resetFields()
        this.inputForm.comId = comId
        this.getBatchList()
        this.getDeptList()
        if (method === 'edit' || method === 'view') {
          // 修改或者查看
          this.loading = true
          teamGroupingService.queryById(id).then(({ data }) => {
            this.inputForm = this.recover(this.inputForm, data)
            let list = data.itemGroupList
            const setList = (list) => {
              if (data.isGroupEnable === '1') {
                let disableNamesList = data.disableNames.split(',')
                let alertText = disableNamesList.length > 3 ? `${disableNamesList.slice(0, 3).join(',')}等${disableNamesList.length}项` : disableNamesList.join(',')
                this.$alert(`【${alertText}】已被禁用,无法使用，请更新`, '提示', {
                  confirmButtonText: '更新',
                  callback: action => {
                    this.inputForm.itemGroupList = list.filter(item => {
                      return item.isEnable !== '0'
                    })
                    // 计算原价现价
                    this.$http({
                      url: '/cost/tjPersonalCost/calculateAmount',
                      method: 'get',
                      params: {
                        amounts: this.inputForm.itemGroupList.map(item => item.newAmountPaid).join(','),
                        type: '1'
                      }
                    }).then(({data}) => {
                      this.inputForm.amountPaid = data
                    })
                    // 计算原价现价
                    this.$http({
                      url: '/cost/tjPersonalCost/calculateAmount',
                      method: 'get',
                      params: {
                        amounts: this.inputForm.itemGroupList.map(item => item.newAmountReceivable).join(','),
                        type: '1'
                      }
                    }).then(({data}) => {
                      this.inputForm.amountReceivable = data
                    })
                  }
                })
              } else {
                this.inputForm.itemGroupList = list
              }
            }
            if (data.isPriceModify === '1') {
              // 有修改
              let editList = data.modifyNames.split(',')
              let text = editList.length > 3 ? `${editList.slice(0, 3).join(',')}等${editList.length}项` : editList.join(',')
              this.$alert(`【${text}】价格有变化，请更新`, '提示', {
                confirmButtonText: '更新',
                callback: action => {
                  this.inputForm.amountPaid = data.newAmountPaid
                  this.inputForm.amountReceivable = data.newAmountReceivable
                  list.forEach((item) => {
                    item.amountPaid = item.newAmountPaid
                    item.amountReceivable = item.newAmountReceivable
                  })
                  setList(list)
                }
              })
            } else {
              setList(list)
            }
            this.packageIds = data.packageGroups.map(item => item.id).join(',')
            this.groupIds = data.itemGroupList.map(item => item.id).join(',')
            this.inputForm.checkTypeList = (data.checkType && data.checkType.split(',')) || []
            this.loading = false
          })
        }
      })
    },
        // 体检套餐弹窗
    handlePackage (val) {
      if (val === 'taocan') {
        this.$refs.customGridSelect.init()
      } else {
        this.$refs.customGridSelect1.init()
      }
    },
    getItem () {
      this.inputForm.itemGroupList = []
    },
    // 选中套餐
    async checkPackageList (list) {
      this.inputForm.itemGroupList = []
      this.inputForm.packageGroups = []
      this.loadingTable = true
      let { data } = await IndividualRegistrationService.findItemGroup({id: list.id})
      if (data.length > 0) {
        let isEnableList = data.filter(item => item.isEnable === '0').map((item) => {
          return item.groupName
        })
        if (isEnableList.length) {
          let alertText = isEnableList.length > 3 ? `${isEnableList.slice(0, 3).join(',')}等${isEnableList.length}项` : isEnableList.join(',')
          this.$alert(`【${alertText}】已被禁用，本次无法使用`, '提示', {
            confirmButtonText: '确定',
            callback: action => {
            }
          })
        }
        let dataList = []
        let groupList = data.filter(item => item.isEnable === '1')
        for (let index = 0; index < groupList.length; index++) {
          const group = groupList[index]
          dataList.push({
            amountPaid: group.amountPaid + '',
            amountReceivable: group.price + '',
            discount: group.discount,
            packageId: list.id,
            groupName: group.groupName,
            id: group.id,
            isDiscount: group.isDiscount
          })
        }
        this.loadingTable = false
        this.inputForm.itemGroupList = dataList
        this.groupIds = this.inputForm.itemGroupList.map(item => item.id).join(',')
        this.packageIds = list.id
        this.inputForm.packageGroups.push(list)
        this.inputForm.amountReceivable = list.amountReceivable
        this.inputForm.discount = list.discount
        this.inputForm.amountPaid = list.amountPaid
        // this.$http({
        //   url: '/cost/tjPersonalCost/calculateAmount',
        //   method: 'get',
        //   params: {
        //     amounts: list.amountReceivable + ',' + list.discount + ',0.1',
        //     type: '2'
        //   }
        // }).then(({data}) => {
        //   this.inputForm.amountPaid = data
        // })
      }
    },
    // 单项组合(选中列表， 选中id， 取消选中id【用于套餐和问卷的选中】)
    checkProjectList (list) {
      this.loadingTable = true
      list.forEach((item) => {
        item.amountPaid = item.price
        item.amountReceivable = item.price
        item.discount = (this.inputForm.itemGroupList.find((items) => items.id === item.id) || {}).discount || 10
      })
      this.inputForm.itemGroupList = list
      this.groupIds = this.inputForm.itemGroupList.map(item => item.id).join(',')
      this.loadingTable = false
      this.handlerNumSum()
      // 计算总现价
      // this.handlerAmountPaid()
    },
    /**
     * 2025/8/7 15:23
     * 作者：赵小赵先生
     * 计算总价格
     **/
    async handlerNumSum () {
      if (this.inputForm.itemGroupList.length === 0) return
      let {data} = await this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        method: 'get',
        params: {
          amounts: this.inputForm.itemGroupList.map(item => item.amountReceivable).join(','),
          type: '1',
          t: 2
        }
      })
      this.inputForm.amountReceivable = data
      this.handlerAmountPaid()
    },
    /**
     * 2025/8/7 15:46
     * 作者：赵小赵先生
     * 计算现价 总价*折扣
     **/
    async handlerAmountPaid () {
      let { data } = await this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        method: 'get',
        params: {
          amounts: this.inputForm.itemGroupList.map(item => item.amountPaid).join(','),
          type: '1',
          t: 1
        }
      })
      this.inputForm.amountPaid = data
      // 计算总折扣
      this.amountPaidChange()
    },
    // 删除组合项目
    handleDelete (index) {
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.inputForm.itemGroupList.splice(index, 1)
        this.groupIds = this.inputForm.itemGroupList.map(item => item.id).join(',')
        this.handlerNumSum()
      })
    },
    // 获取单位
    getUnitList () {
      groupInspectionService
        .list({
          size: '-1',
          delFlag: '0'
        })
        .then(({ data }) => {
          this.unitList = data.records
        })
    },
    // 获取批次
    getBatchList () {
      this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.inputForm.comId
        }
      }).then(({ data }) => {
        this.batchList = data.records
      })
    },
    // 获取部门列表
    getDeptList () {
      this.$http({
        url: `/company/companyDept/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.inputForm.comId
        }
      }).then(({ data }) => {
        this.deptList = data.records
      })
    },
    // 切换单位
    changeCom () {
      this.inputForm.comDept.id = ''
      this.inputForm.comBatch.id = ''
      this.batchList = []
      this.deptList = []
      this.getBatchList()
      this.getDeptList()
    },
    // 年龄限制
    ageHandel: debounce(function (currentValue) {
      if (this.inputForm.ageHigh !== '' && this.inputForm.ageHigh < currentValue) {
        this.inputForm.ageHigh = ''
      }
    }, 800),
    ageHandel1: debounce(function (currentValue) {
      if (this.inputForm.ageLow !== '' && this.inputForm.ageLow > currentValue) {
        this.inputForm.ageLow = ''
      }
    }, 800),
    // 限制年龄切换
    resetAgeHandel () {
      this.inputForm.ageHigh = ''
      this.inputForm.ageLow = ''
    },
    // 表单提交
    doSubmit () {
      if (this.adjustPricesMsg) {
        this.$message.error(this.adjustPricesMsg)
        return
      }
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          this.inputForm.checkType = this.inputForm.checkTypeList && this.inputForm.checkTypeList.join(',')
          let inputForm = this.lodash.omit(this.inputForm, 'checkTypeList')
          teamGroupingService.save(inputForm).then(({ data }) => {
            this.loading = false
            this.visible = false
            this.$message.success(data)
            this.$emit('refreshDataList', this.inputForm.comBatch.id)
          })
        }
      })
    }
  }
}
</script>
<style lang="less" scoped>
.dialog-footer {
  margin-top: 16px;
  float: right;
}
::v-deep .el-drawer__header {
  margin-bottom: 10px;
}
.info {
  width: 100%;
  height: 30px;
  background-color: #e6f0ff;
  padding: 4px 16px;
  margin-bottom: 8px;
  font-size: 14px;
  .clear {
    color: #ff6363;
    padding-left: 8px;
    cursor: pointer;
  }
}
::v-deep .el-drawer__body {
  /* 更改chrom当前模块滚动条样式 */
  &::-webkit-scrollbar {
    /*滚动条整体样式*/
    width: 0px; /*高宽分别对应横竖滚动条的尺寸*/
    height: 3px;
  }
  &::-webkit-scrollbar-thumb {
    /*滚动条里面小方块*/
    border-radius: 10px;
    -webkit-box-shadow: inset 0 0 4px #c7d1da;
    /* background: #535353; */
  }
  &::-webkit-scrollbar-track {
    /*滚动条里面轨道*/
    /* -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2); */
    border-radius: 4px;
    /* background: #EDEDED; */
  }
  .searchPackage {
    margin-bottom: 10px;
    .el-input-group__append,
    .el-input-group__prepend {
      background: #1890ff;
      padding: 7px 20px 0;
      border-color: #1890ff;
    }
  }
  .tabs {
    .el-table {
      transition: margin 0.3s ease;
    }
  }
}
.mask_box {
  position: relative;
}
.mask {
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  cursor: not-allowed;
  background: rgba(0, 0, 0, 0);
}
::v-deep .radio_table {
  .el-radio__input.is-checked .el-radio__inner {
    background-color: #409EFF !important;
  }
  .el-radio__label {
    display: none;
  }
}
</style>
