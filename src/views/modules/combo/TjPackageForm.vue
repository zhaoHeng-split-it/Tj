<template>
  <div>
    <el-dialog
      :title="title"
      width="60%"
      :close-on-click-modal="false"
       v-dialogDrag
      :visible.sync="visible">
      <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading" :class="method==='view'?'readonly':''"  :disabled="method==='view'"
               label-width="100px">
        <el-row  :gutter="15">
          <el-col :span="8" style="height: 50px;">
              <el-form-item label="套餐名称" prop="packageName"
                  :rules="[
                  {required: true, message: '套餐名称不能为空', trigger: 'change'}
                   ]">
                <el-input v-model="inputForm.packageName" placeholder="请填写套餐名称"     ></el-input>
             </el-form-item>
          </el-col>
           <el-col :span="8" style="height: 50px;">
              <el-form-item label="单位" prop="comId"
                  :rules="[]">
                <el-select
                  v-model="inputForm.comId"
                  placeholder="请选择单位"
                  style="width: 100%"
                  clearable
                >
                  <el-option
                    v-for="item in groupList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  >
                  </el-option>
                </el-select>
             </el-form-item>
          </el-col>
          <el-col :span="8" style="height: 50px;">
              <el-form-item label="性别" prop="sex"
                  :rules="[
                   ]">
                 <el-select
                  v-model="inputForm.sex"
                  placeholder="请选择"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in $dictUtils.getDictList('DICT_SEX')"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                  <el-option value="NR" label="不限"></el-option>
                </el-select>
             </el-form-item>
          </el-col>
          <!-- <el-col :span="8">
              <el-form-item label="拼音简码" prop="packageCode"
                  :rules="[
                   ]">
                <el-input v-model="inputForm.packageCode" placeholder="请填写拼音简码"     ></el-input>
             </el-form-item>
          </el-col> -->
          <el-col :span="8" style="height: 50px;">
              <el-form-item label="原价" prop="amountReceivable"
                  :rules="[
                      { validator: validator.isMoney, trigger: 'change' }
                   ]">
                <div style="display: flex;">
                  <el-input disabled v-model="inputForm.amountReceivable" placeholder="请填写原价"     >
                    <template slot="append">元</template>
                  </el-input>
                  <el-button  v-show="method == 'edit'" size="small"
                    plain
                    type="primary" @click="conputeAmountReceivable">计算</el-button>
                </div>
             </el-form-item>
          </el-col>
          <el-col :span="8" style="height: 50px;">
              <el-form-item label="折扣" prop="discount"
                  :rules="[
                   ]">
                <!-- <el-input @input="countchange" v-model="inputForm.discount" placeholder="请填写折扣"     >
                  <template slot="append">折</template>
                </el-input> -->
                <el-input-number style="width: 100%;"
                                 @change="changeAmountPaid"
                                 controls-position="right" v-model="inputForm.discount" :precision="2"
                                 :step="0.10" :min="0" :max="10"></el-input-number>
             </el-form-item>
          </el-col>
          <el-col :span="8">
              <el-form-item label="现价" prop="amountPaid"
                  :rules="[
                   { validator: validator.isMoney, trigger: 'change' }
                   ]">
                <el-input v-model="inputForm.amountPaid" @change="changePrice" placeholder="请填写现价"     >
                  <template slot="append">元</template>
                </el-input>
             </el-form-item>
          </el-col>
          <el-col :span="8">
              <el-form-item label="类型" prop="type"
                  :rules="[
                  ]">
                <el-select
                  v-model="inputForm.type"
                  placeholder="请选择"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in $dictUtils.getDictList('DICT_TYPE')"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
              <el-form-item label="显示排序" prop="dispOrder"
                  :rules="[
                   ]">
                <el-input-number style="width: 100%;" v-model="inputForm.dispOrder" :min="1" :max="10000" label="排序"></el-input-number>
             </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-form-item label="描述" prop="description"
            :rules="[
              ]">
            <el-input type="textarea" :rows="2" v-model="inputForm.description" label="描述"/>
          </el-form-item>
        </el-row>
        <el-divider content-position="left">已选组合项目 
          <el-button
              type="primary"
              size="small"
              icon="el-icon-plus"
              style="margin: 0 0 10px 8px"
              @click="selectItemGroup()"
              >选择</el-button
            >
        </el-divider>
          <!-- 选择组合项目 -->
        <GridSelectnomal
          :value="itemGroupIds"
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
                dataList: deptList,
                label: 'deptName',
                value: 'id'
              }
            }
          ]"
          :dataListUrl="`/item/itemGroup/list?isEnable=1&sex=${inputForm.sex}`"
          queryEntityUrl="/item/itemGroup/findByIds"
          queryEntityMethod="post"
          @getValue="choiceItemGroup"
          ref="gridSelectnomal"
        ></GridSelectnomal>
        <el-row :gutter="15">
          <!-- 组合项目列表 -->
            <el-table
              :data="inputForm.itemGroups"
              border
              max-height="280px"
              style="width: 100%"
              size="small"
              header-row-class-name="tableHeader"
            >
              <el-table-column
                header-align="center"
                align="center"
                prop="groupName"
                label="组合项目名称"
              >
              </el-table-column>
              <el-table-column
                header-align="center"
                align="center"
                prop="sex"
                label="性别"
              >
                <template slot-scope="scope">
                  {{
                    $dictUtils.getDictLabel(
                      'DICT_SEX',
                      scope.row.sex,
                      '不限'
                    )
                  }}
                </template>
              </el-table-column>
              <el-table-column
                header-align="center"
                align="center"
                prop="price"
                label="单价"
              >
              </el-table-column>
               <el-table-column
                header-align="center"
                align="center"
                prop="isDiscount"
                label="是否打折"
              >
                <template slot-scope="scope">
                  {{
                    $dictUtils.getDictLabel(
                      'yes_no',
                      scope.row.isDiscount,
                      '-'
                    )
                  }}
                </template>
              </el-table-column>
              <el-table-column
                header-align="center"
                align="center"
                prop="receive"
                label="操作"
                width="80px"
              >
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    icon="el-icon-delete"
                    size="mini"
                    circle
                    @click="delRow('itemGroups', scope.$index)"
                  ></el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button size="small" type="primary" v-if="method != 'view'" @click="doSubmit()" v-noMoreClick>确定</el-button>
      </span>
    </el-dialog>
  </div>
  </template>
  
  <script>
    import GridSelectnomal from '@/components/gridSelectDialog'
    import tjPackageService from '@/api/combo/tjPackageService'
    export default {
      data () {
        return {
          adjustPricesMsg: '',
          title: '',
          method: '',
          visible: false,
          loading: false,
          inputForm: {
            id: '',
            packageName: '',
            packageCode: '',
            amountReceivable: '0.00',
            discount: '10.0',
            amountPaid: '0.00',
            sex: 'NR',
            type: '',
            description: '',
            dispOrder: '1',
            comId: '',
            itemGroups: []
          },
          groupList: [],
          deptList: []
        }
      },
      components: {
        GridSelectnomal
      },
      computed: {
        itemGroupIds: {
          get () {
            return this.inputForm.itemGroups.map(item => item.id).join(',')
          }
        },
        userInfo: {
          get () {
            return JSON.parse(localStorage.getItem('user'))
          }
        }
      },
      methods: {
        init (method, id) {
          this.method = method
          this.inputForm.id = id
          if (method === 'add') {
            this.title = `新建套餐`
          } else if (method === 'edit') {
            this.title = '修改套餐'
          } else if (method === 'view') {
            this.title = '查看套餐'
          }
          this.getGroupList()
          this.visible = true
          this.loading = false
          this.$nextTick(() => {
            this.$refs.inputForm.resetFields()
            this.inputForm.itemGroups = []
            if (method === 'edit' || method === 'view') { // 修改或者查看
              this.loading = true
              tjPackageService.queryById(this.inputForm.id).then(({data}) => {
                this.inputForm = this.recover(this.inputForm, data)
                const setData = () => {
                  if (Number(data.newAmountReceivable) !== data.amountReceivable) {
                    this.$confirm(`改套餐组合项目价格发生变化，是否使用新价格`, '提示', {
                      confirmButtonText: '使用',
                      cancelButtonText: '不使用',
                      type: 'warning'
                    }).then(() => {
                      this.inputForm.amountReceivable = data.newAmountReceivable
                      this.$http({
                        url: '/cost/tjPersonalCost/calculateAmount',
                        method: 'get',
                        params: {
                          amounts: this.inputForm.amountReceivable + ',' + this.inputForm.discount + ',' + '0.1',
                          type: '2'
                        }
                      }).then(({data}) => {
                        this.inputForm.amountPaid = data
                      })
                    }).catch(() => {
                      this.inputForm.amountReceivable = data.amountReceivable
                    })
                  }
                  this.loading = false
                }
                if (data.isGroupEnable === '1') {
                  let isEnableList = data.itemGroups.filter(item => item.isEnable === '0').map((item) => {
                    return item.groupName
                  })
                  let alertText = isEnableList.length > 3 ? `${isEnableList.slice(0, 3).join(',')}等${isEnableList.length}项` : isEnableList.join(',')
                  this.$alert(`【${alertText}】已被禁用,本次无法使用`, '提示', {
                    confirmButtonText: '确定',
                    callback: action => {
                      this.inputForm.itemGroups = this.inputForm.itemGroups.filter(item => item.isEnable === '1')
                      setData()
                    }
                  })
                } else {
                  setData()
                }
              })
            }
          })
        },
        // 获取单位
        getGroupList () {
          this.$http({
            url: '/company/company/findList',
            method: 'get',
            params: {
              'size': '-1',
              'delFlag': '0'
            }
          }).then(({data}) => {
            this.groupList = data.records
          })
        },
        // 折扣校验
        countchange (e) {
          let value = e.replace(/[^\d.]/g, '') // 只能输入数字和.
          value = value.replace(/^\./g, '')  // 第一个字符不能是.
          value = value.replace(/\.{2,}/g, '.') // 不能连续输入.
          value = value.replace(/(\.\d+)\./g, '$1') // .后面不能再输入.
          value = value.replace(/^0+(\d)/, '$1') // 第一位0开头，0后面为数字，则过滤掉，取后面的数字
          value = value.replace(/(\d{2})\d*/, '$1') // 最多保留2位整数
          value = value.replace(/(\.\d{1})\d*/, '$1')// 最多保留1位小数
          if (value > 10) {
            value = 10
            this.$message({
              message: `警告！最小折扣是10折`,
              type: 'warning'
            })
          }
          this.inputForm.discount = value
        },
        // 折扣事件
        changeAmountPaid () {
          let tcMoney = this.userInfo.tcMoney || 10
          if (this.inputForm.discount < tcMoney) {
            this.adjustPricesMsg = '折扣权限不足，当前用户折扣上限为：' + tcMoney
            this.$message.error(this.adjustPricesMsg)
            return
          } else {
            this.adjustPricesMsg = ''
          }
          this.computeAmountPaid()
        },
        // 计算原价
        conputeAmountReceivable () {
          this.inputForm.amountReceivable = this.inputForm.itemGroups.reduce((prev, cur, index, arr) => {
            prev += cur.price
            return prev
          }, 0).toFixed(2)
        },
        // 计算价格
        computeAmountPaid () {
          this.inputForm.amountPaid = this.inputForm.itemGroups.reduce((prev, cur, index, arr) => {
            if (cur.isDiscount === '1') {
              prev += (cur.price * (this.inputForm.discount / 10))
            } else {
              prev += cur.price
            }
            return Math.round(prev * 100) / 100
          }, 0).toFixed(2)
        },
        // 修改现价
        changePrice () {
          let a = Number(this.inputForm.amountPaid)
          let b = Number(this.inputForm.amountReceivable)
          // 如果现价低于原价，计算折扣，如果高于原价，直接设置折扣为10.0
          if (a <= b) {
            this.inputForm.discount = (((a / b) * 100) / 10).toFixed(2)
              // this.inputForm.discount = (Math.round((a / b) * 100) / 10).toFixed(2)
          } else {
            this.inputForm.discount = 10.0
          }
        },
        // 选择组合项目
        async selectItemGroup () {
          const {data} = await this.$http({
            url: '/departmentmanagement/tjDept/list',
            method: 'get',
            params: {
              size: -1
            }
          })
          this.deptList = data.records
          this.$refs.gridSelectnomal.init()
        },
        // 选择组合项目回调
        choiceItemGroup (e) {
          this.inputForm.itemGroups = e
          // this.inputForm.amountReceivable = this.inputForm.itemGroups.reduce((prev, cur, index, arr) => {
          //   prev += cur.price
          //   return prev
          // }, 0).toFixed(2)
          this.conputeAmountReceivable()
          this.computeAmountPaid()
        },
        // 删除行事件
        delRow (listName, index) {
          this.$confirm(`确定删除当前组合项目吗?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.inputForm[listName].splice(index, 1)
            this.conputeAmountReceivable()
            // this.inputForm.amountReceivable = this.inputForm.itemGroups.reduce((prev, cur, index, arr) => {
            //   prev += cur.price
            //   return prev
            // }, 0).toFixed(2)
            this.computeAmountPaid()
          })
        },
        // 表单提交
        doSubmit () {
          if (this.adjustPricesMsg) {
            this.$message.error(this.adjustPricesMsg)
            return
          }
          this.$refs['inputForm'].validate((valid) => {
            if (valid) {
              if (this.inputForm.itemGroups.length === 0) {
                return this.$message.warning('组合项目不能为空!')
              }
              this.loading = true
              tjPackageService.save(this.inputForm).then(({data}) => {
                this.visible = false
                this.$message.success(data)
                this.$emit('refreshDataList')
                this.loading = false
              }).catch(() => {
                this.loading = false
              })
            }
          })
        }
      }
    }
  </script>  