<template>
  <div>
    <el-dialog
      title="复检登记"
      :close-on-click-modal="false"
      v-dialogDrag
      width="95%"
      style="height: 100%;overflow: hidden"
      class="FJDJ_class"
      :visible.sync="visible">
      <el-row v-loading="loading" style="height: 500px;">
        <el-col :span="6" style="height: 100%;overflow-y: auto">
          <el-form
            :model="inputForm"
            size="small"
            ref="inputForm"
            label-width="100px"
          >
            <el-row :gutter="15">
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  prop="id"
                  label="体检号："
                >
                 {{inputForm.recordDTO.id}}
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  prop="archiveDTO.tjCount"
                  label="体检次数："
                >
                  {{inputForm.archiveDTO.tjCount}}
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  style="height: 32.8px"
                  prop="recordDTO.tjDate"
                  label="体检日期："
                >
                  <div class="flex">
                    <el-date-picker
                      style="width:100%"
                      v-model="inputForm.recordDTO.tjDate"
                      type="date"
                      value-format="yyyy-MM-dd"
                      placeholder="选择日期"
                    >
                    </el-date-picker>
                  </div>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  prop="archiveDTO.realName"
                  label="姓名："
                >
                  <el-input
                    v-model="inputForm.archiveDTO.realName"
                    placeholder="请填写姓名"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  prop="archiveDTO.sex"
                  label="性别："
                >
                  <el-select v-model="inputForm.archiveDTO.sex">
                    <el-option
                      v-for="item in $dictUtils.getDictList('DICT_SEX')"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
<!--                  {{$dictUtils.getDictLable('DICT_SEX', inputForm.archive.sex, '-')}}-->
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  style="height: 32.8px"
                  prop="recordDTO.age"
                  label="年龄："
                >
                  <el-input
                    v-model="inputForm.recordDTO.age"
                    placeholder="请填写年龄"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  prop="archiveDTO.birthday"
                  label="出生年月："
                >
                  {{inputForm.archiveDTO.birthday}}
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  prop="archiveDTO.idCard"
                  label="身份证号："
                >
                 {{inputForm.archiveDTO.idCard}}
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  prop="archiveDTO.mobile"
                  label="联系电话："
                >
                  <el-input
                    v-model="inputForm.archiveDTO.mobile"
                    placeholder="请填写联系电话"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="24">
                <el-form-item
                  prop="archiveDTO.com.name"
                  label="单位："
                >
                  <el-input
                    v-model="inputForm.archiveDTO.com.name"
                    placeholder="请填写单位"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-col>
        <el-col :span="11">
          <span style="font-weight: 700;">上次体检异常项</span>
          <vxe-table
            style="overflow: auto;"
            :expand-config="{ accordion: true }"
            border="full"
            auto-resize resizable
            :loading="loading"
            size="small"
            show-header-overflow
            highlight-hover-row
            :menu-config="{}"
            :print-config="{}"
            :import-config="{}"
            :export-config="{}"
            :checkbox-config="{}"
            :sort-config="{remote:false}"
            header-align="center"
            align="center"
            :data="YANGList"
            ref="procedureTable"
            :scroll-y="{enabled: false}"
            :span-method="spanMethod"
          >
            <vxe-column type="seq"
                        field="seq"
                        width="50">
            </vxe-column>
            <vxe-column
              field="dept.deptName"
              width="100"
              title="科室名称">
            </vxe-column>
            <vxe-column
              field="itemGroup.groupName"
              width="110"
              title="组合项目">
            </vxe-column>
            <vxe-column
              field="itemName"
              title="项目名称"
              width="80">
            </vxe-column>
            <vxe-column
              field="tjValue"
              width="80"
              title="结果">
            </vxe-column>
            <vxe-column
              field="itemUnit"
              width="80"
              title="单位">
            </vxe-column>
            <vxe-column
              field="referenceRange"
              width="80"
              title="参考范围">
            </vxe-column>
            <vxe-column
              field="checkDate"
              title="检查日期">
            </vxe-column>
          </vxe-table>
        </el-col>
        <el-col :span="7" style="height: 100%">
          <div style="margin: 8px;display: flex;justify-content: space-between">

            <span style="font-weight: 700;">本次体检项目</span>
            <el-button type="primary" size="mini" @click="selectGroup">选择组合项目</el-button>

          </div>
          <div style="height: calc(100% - 40px);">
            <vxe-table
              style="overflow: auto;"
              :expand-config="{ accordion: true }"
              border="full"
              auto-resize resizable
              :loading="loading"
              size="small"
              show-header-overflow
              highlight-hover-row
              :menu-config="{}"
              :print-config="{}"
              :import-config="{}"
              :export-config="{}"
              :checkbox-config="{}"
              :sort-config="{remote:false}"
              header-align="center"
              align="center"
              :data="itemGroupList"
              ref="procedureTable"
              :scroll-y="{enabled: false}"
            >
              <vxe-column type="seq"
                          field="seq"
                          width="50">
              </vxe-column>
              <vxe-column
                field="dept.deptName"
                width="100"
                title="所属科室">
              </vxe-column>
              <vxe-column
                field="groupName"
                title="组合名称">
              </vxe-column>
              <vxe-column
                field="price"
                width="80"
                title="单价">
              </vxe-column>
              <vxe-column
                field="sex"
                title="性别"
                width="60">
              </vxe-column>
              <vxe-column header-align="center" align="center" fixed="right" width="80" title="操作">
                <template slot-scope="scope">
                  <el-button type="text" icon="el-icon-delete" size="small" @click="delItemGroup(scope.row)">删除</el-button>
                </template>
              </vxe-column>
            </vxe-table>
          </div>

        </el-col>

      </el-row>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">取消</el-button>
        <el-button size="small" type="primary"  v-noMoreClick @click="submit">保存</el-button>
      </span>
    </el-dialog>
    <gridSelectDialog
      ref="selectDisease"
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
            prop: 'dept.deptName',
            label: '所属科室'
          }
        ]"
      queryEntityMethod="post"
      :dataListUrl="`/item/itemGroup/list?isEnable=1&sex=${inputForm.sex}`"
      queryEntityUrl="/item/itemGroup/findByIds"
      @getValue="checkProjectList"
    >
    </gridSelectDialog>
  </div>
</template>

<script>
import gridSelectDialog from '@/components/gridSelectDialog/index.vue'
import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'

export default {
  data () {
    return {
      groupIds: '',
      itemGroupList: [],
      YANGList: [],
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        recordDTO: {
          age: '',
          isRepeatCheck: '',
          id: '',
          tjDate: '', // 体检日期
          tjType: '', // 体检类型
          archiveId: '', // 人员档案ID
          isCom: '0', // 体检分类
          isreexamine: '0', // 复查
          tjCardId: '', // 体检卡
          isFirst: '0', // 优先出报告
          remarks: '', // 备注
          discount: 10, // 折扣
          amountReceivable: 0, // 现价
          amountPaid: 0, // 原价
          tjState: '',
          contentOfConcern: '0'
        },
        archiveDTO: {
          companyName: '',
          id: '',
          idCard: '',
          realName: '',
          sex: '',
          birthday: '',
          medicalNationalId: '', // 医保代号
          maritalStatus: '', // 婚姻状况
          isvip: '0', // vip
          introducer: '', // 介绍人
          sickhistory: '', // 既往病史
          mobile: '', // 手机号码
          email: '', // 电子邮箱
          term: '', // 期间
          homeAddress: '', // 地址
          photo: '',     // 图像
          tjCount: '',
          com: {
            id: '',
            name: ''
          }
        },
        tjZybRelatedRecordDTO: {
          onguardState: '',
          workTypeCode: ''
        }
      }
    }
  },
  components: {
    gridSelectDialog
  },
  methods: {
    submit () {
      if (this.itemGroupList.length === 0) {
        this.$message.warning('请选择本次体检项目！')
        return
      }
      // eslint-disable-next-line no-unreachable
      this.loadingForm = true
      this.loadingTable = true
      let dataList = []
      for (let index = 0; index < this.itemGroupList.length; index++) {
        const element = this.itemGroupList[index]
        dataList.push({
          amountReceivable: element.amountReceivable, // 应收金额 必需
          discount: '10', // 折扣 必需
          amountPaid: element.amountReceivable, // 实收金额 必需
          packageId: element.packageId, // 套餐ID 必需
          id: element.id, // 组合项目ID 必需
          payType: '0', // 支付类型,
          dept: {id: element.deptId || element.dept.id},
          payState: '0'
        })
      }
      console.log(this.inputForm)
      let inputForm = JSON.parse(JSON.stringify(this.inputForm))
      inputForm.recordDTO.id = ''
      IndividualRegistrationService.individualRegistration({
        ...inputForm,
        groupExDTOList: dataList
      }).then(({data}) => {
        this.$message.success(data)
        this.$emit('refreshDataList')
        this.visible = false
      }).catch(() => {
      })
    },
    delItemGroup (row) {
      this.itemGroupList = this.itemGroupList.filter(item => item.id !== row.id)
      this.groupIds = this.itemGroupList.map(item => item.id).join(',')
    },
    selectGroup () {
      this.$refs.selectDisease.init()
    },
    checkProjectList (data) {
      this.itemGroupList = data
      this.itemGroupList.forEach((item) => {
        item.discount = this.inputForm.discount // 折扣 必需
        item.amountPaid = this.setRadix(item.price * this.inputForm.discount / 10, 2) // 现价（实收金额） 必需
        item.amountReceivable = this.setRadix(item.price, 2) // 原价（应收金额） 必需
        item.packageId = '' // 套餐ID 必需
        item.packageName = '' // 套餐名称
        item.payType = '0' // 支付类型
        item.typeOther = true
        item.deptId = item.dept.id
        item.isYjItem = false
      })
      this.groupIds = data.map(item => item.id).join(',')
    },
    /**
     * 将给定的数值转换为特定格式的字符串
     * 此函数的目的是将输入的数字（或数字字符串）转换为带有两位小数的字符串格式
     * 如果输入值为字符串，则直接进行处理；如果为数字，则先转换为字符串
     * 对于带有小数点的输入，根据小数部分的长度和指定的精度进行格式化
     * 对于没有小数点的输入，直接添加".00"作为小数部分
     * @param {number|string} e - 需要格式化的数字或数字字符串
     * @param {number} i - 用于确定小数点后保留几位的精度参数
     * @returns {string} 格式化后的字符串
     */
    setRadix (e, i) {
      return (Math.round(e * 100) / 100).toFixed(2)
      // 将数字类型的e转换为字符串类型，以便进行后续处理
      e = (typeof e) === 'number' ? e.toString() : e
      // 检查e中是否包含小数点，以确定后续的格式化路径
      if (e.indexOf('.') >= 0) {
        // 如果小数部分只有一位，则创建一个长度为0的字符串，否则创建空字符串
        let roundedValue = parseFloat(e).toFixed(i)
        e = roundedValue
      } else {
        // 如果e中没有小数点，直接添加".00"作为小数部分
        e = e + '.00'
      }
      // 返回格式化后的字符串
      return e
    },
    spanMethod ({
                  row,
                  items,
                  seq,
                  rowIndex,
                  $rowIndex,
                  _rowIndex,
                  column,
                  visibleData,
                  data
                }) {
      if (column.property === 'dept.deptName' || column.property === 'itemGroup.groupName') {
        // 合并参考字段,根据此字段进行合并行
        const referenceField = 'dept.deptName'
        if (rowIndex > 0) {
          if (row[referenceField] === items[rowIndex - 1][referenceField]) {
            row.seq = items[rowIndex - 1].seq
          } else {
            row.seq = items[rowIndex - 1].seq + 1
          }
        } else if (rowIndex === 0) {
          row.seq = seq
        }
        let prevRow = data[$rowIndex - 1]
        let nextRow = data[$rowIndex + 1]
        if (prevRow && prevRow[referenceField] === row[referenceField]) {
          return { rowspan: 0, colspan: 0 }
        } else {
          let countRowspan = 1
          while (nextRow && nextRow[referenceField] === row[referenceField]) {
            nextRow = data[++countRowspan + $rowIndex]
          }
          if (countRowspan > 1) {
            return { rowspan: countRowspan, colspan: 1 }
          }
        }
      }
    },
    init (id) {
      this.inputForm.id = id
      this.groupIds = ''
      this.itemGroupList = []
      this.YANGList = []
      this.visible = true
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        this.$http({
          url: '/common/registration/getRecordById',
          method: 'get',
          params: {
            id: id
          }
        }).then(({ data }) => {
          // this.inputForm.archiveDTO = this.$utils.recoverNotNull(this.inputForm.archiveDTO, this.lodash.omit(data[0], 'photo'))
          //
          this.inputForm = this.recover(this.inputForm, data)
          console.log(this.inputForm)
        })
        this.$http({
          url: '/item/itemResult/findIsYangItem',
          method: 'get',
          params: {
            recordId: id
          }
        }).then(({ data }) => {
          this.YANGList = data
        })
      })
    }
  }
}
</script>
<style scoped lang="scss">
.FJDJ_class{
  ::v-deep{
    .el-form-item{
      margin-bottom: 6px;
    }
  }
}
</style>