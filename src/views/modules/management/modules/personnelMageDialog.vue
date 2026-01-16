<!-- 体检人员管理 -->
<template>
  <div>
    <el-dialog width="80%" title="体检人员管理" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form size="mini" disabled class="query-form readonly" ref="searchForm" :model="inputForm" label-width="100px">
        <el-row :gutter="15">
          <el-col :span="8">
            <img v-if="!inputForm.archiveDTO.photo" class="user-img" src="@/assets/img/portrait_default1.png" alt="" />
            <img v-else :src="inputForm.archiveDTO.photo" alt="" class="user-img" />
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.realName" label="姓名">
              <el-input v-model="inputForm.archiveDTO.realName"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.sex" label="性别">
              <el-radio-group v-model="inputForm.archiveDTO.sex">
                <el-radio v-for="item in $dictUtils.getDictList('DICT_SEX')" :label="item.value"
                  :key="item.value">{{ item.label }}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.idCard" label="身份证号">
              <el-input v-model="inputForm.archiveDTO.idCard"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.maritalStatus" label="婚姻">
              <el-select style="width: 100%" size="mini" v-model="inputForm.archiveDTO.maritalStatus" placeholder="">
                <el-option v-for="item in $dictUtils.getDictList('DICT_MARITAL_STATUS')" :key="item.value"
                  :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.birthday" label="出生日期">
              <el-date-picker style="width: 100%" v-model="inputForm.archiveDTO.birthday" type="date"
                placeholder="出生日期"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.age" label="年龄">
              <el-input v-model="inputForm.recordDTO.age"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.nation" label="民族">
              <el-select style="width: 100%" size="mini" v-model="inputForm.archiveDTO.nation" placeholder="">
                <el-option v-for="item in $dictUtils.getDictList('DICT_NATION')" :key="item.value" :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.id" label="体检号">
              <el-input v-model="inputForm.recordDTO.id" placeholder="姓名"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.mobile" label="电话1">
              <el-input v-model="inputForm.archiveDTO.mobile"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.mobile" label="电话2">
              <el-input v-model="inputForm.archiveDTO.contactTel"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.regManName" label="申请人">
              <el-input v-model="inputForm.recordDTO.regManName" placeholder="申请人"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.isvip" label="VIP">
              <el-select style="width: 100%" size="mini" v-model="inputForm.archiveDTO.isvip" placeholder="">
                <el-option v-for="item in $dictUtils.getDictList('yes_no')" :key="item.value" :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.regDate" label="登记日期">
              <el-date-picker style="width: 100%" v-model="inputForm.recordDTO.regDate" type="date"
                placeholder="正式登记日期"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.tjDate" label="体检日期">
              <el-date-picker style="width: 100%" v-model="inputForm.recordDTO.tjDate" type="date"
                placeholder="体检日期"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.getReportDate" label="取本日期">
              <el-date-picker style="width: 100%" v-model="inputForm.recordDTO.getReportDate" type="date"
                placeholder="取本登记日期"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.tjType" label="类型">
              <el-select style="width: 100%" v-model="inputForm.recordDTO.tjType" placeholder="请选择" clearable>
                <el-option v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')" :key="item.value" :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.isCom" label="分类">
              <el-select style="width: 100%" v-model="inputForm.recordDTO.isCom" placeholder="">
                <el-option label="个人" value="0"></el-option>
                <el-option label="单位" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.amountReceivable" label="原价">
              <el-input v-model="inputForm.recordDTO.amountReceivable">
                <template slot="append">元</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.discount" label="折扣">
              <el-input v-model="inputForm.recordDTO.discount">
                <template slot="append">折</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.amountPaid" label="现价">
              <el-input v-model="inputForm.recordDTO.amountPaid">
                <template slot="append">元</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.id" label="档案号">
              <el-input v-model="inputForm.archiveDTO.id"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.isFirst" label="优先出报告">
              <el-radio-group v-model="inputForm.recordDTO.isFirst">
                <el-radio v-for="item in $dictUtils.getDictList('yes_no')" :label="item.value" :key="item.id">{{
                  item.label }}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.remarks" label="备注">
              <el-input v-model="inputForm.recordDTO.remarks"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.sickhistory" label="既往史">
              <el-input v-model="inputForm.archiveDTO.sickhistory"></el-input>
            </el-form-item>
          </el-col>
          <!-- <el-col
            style="height: 50px"
            :span="8"
          >
            <el-form-item
              prop="recordDTO.modifyUserId"
              label="修改人"
            >
              <GridSelect
                ref="gridSelect"
                title="选择修改人"
                placeholder="选择修改人"
                labelName='workerName'
                labelValue='id'
                :value="inputForm.recordDTO.modifyUserId"
                size="small"
                :limit='1'
                @getValue='(val) => inputForm.recordDTO.modifyUserId = val.id'
                :columns="[
                      {
                        prop: 'workerName',
                        label: '职工姓名'
                      }, {
                        prop: 'dept.deptName',
                        label: '所属科室'
                      },{
                        prop: 'sex',
                        label: '性别',
                        dictName: 'DICT_SEX'
                      }
                    ]"
                :searchs="[
                      {
                        prop: 'workerName',
                        label: '职工姓名'
                      }
                    ]"
                dataListUrl="/staffmanagement/tjWorkers/list"
                queryEntityUrl="/staffmanagement/tjWorkers/queryById"
              >
              </GridSelect>
            </el-form-item>
          </el-col> -->
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.modifyDate" label="修改时间">
              <el-input v-model="inputForm.recordDTO.modifyDate"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="recordDTO.authentication" label="验证码">
              <el-input v-model="inputForm.recordDTO.authentication"></el-input>
            </el-form-item>
          </el-col>
          <el-col style="height: 50px" :span="8">
            <el-form-item prop="archiveDTO.homeAddress" label="地址">
              <el-input v-model="inputForm.archiveDTO.homeAddress"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <el-row :gutter="10">
        <el-col style="height: 50px" :span="8">
          <el-divider content-position="center">已选套餐</el-divider>
          <el-table :data="dataList1" v-loading="loading" border size="mini">
            <el-table-column type="index" width="60" align="center" label="序号"></el-table-column>
            <el-table-column prop="packageName" label="套餐名称" show-overflow-tooltip align="center"></el-table-column>
            <el-table-column prop="discount" align="center" width="80" label="折扣"></el-table-column>
          </el-table>
        </el-col>
        <el-col style="height: 50px" :span="16">
          <el-divider content-position="center">已选组合项目</el-divider>
          <el-table style="padding-bottom: 16px" :data="dataList" v-loading="loading" border size="mini">
            <el-table-column type="index" width="60" align="center" label="序号"></el-table-column>
            <el-table-column prop="packageName" label="所属套餐" show-overflow-tooltip align="center"></el-table-column>
            <el-table-column prop="groupName" align="center" show-overflow-tooltip label="组合名称">
            </el-table-column>
            <!-- <el-table-column
              prop="amountReceivable"
              align="center"
              label="单价"></el-table-column> -->
            <el-table-column prop="discount" align="center" width="80" label="折扣"></el-table-column>
            <el-table-column prop="amountPaid" align="center" label="现价"></el-table-column>
            <el-table-column prop="updateDate" align="center" label="时间"></el-table-column>
          </el-table>
        </el-col>
      </el-row>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="primary" :disabled="printSate" @click="print(1)">打印条码</el-button>
        <el-button size="mini" type="primary" :disabled="printSate" @click="print(2)">打印标签条码</el-button>
        <el-button size="mini" type="primary" :disabled="printSate" @click="print(3)">打印早餐券</el-button>
        <el-button size="mini" type="primary" :disabled="printSate" @click="print(4)">打印导检单</el-button>
        <el-button size="mini" type="primary" :disabled="printSate" @click="print(5)">打印收费单</el-button>
        <el-button size="mini" type="primary" @click="copyRegist()">复制登记</el-button>
        <el-button size="mini" type="primary" @click="add()">继续登记</el-button>
        <el-button size="mini" type="primary" @click="edit()">返回编辑</el-button>
        <el-button size="mini" type="primary" @click="upData()">条码更新</el-button>
        <el-button size="mini" @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>
    <reportComponent ref="reportComponent">
    </reportComponent>
  </div>
</template>

<script>
import reportComponent from '@/components/reportComponent'
import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'
import tjPackageService from '@/api/combo/tjPackageService'
import GridSelect from '@/components/gridSelect'
export default {
  data () {
    return {
      id: '',
      inputForm: {
        recordDTO: {
          id: '',
          age: '',
          tjDate: '', // 体检日期
          tjType: '', // 体检类型
          archiveId: '', // 人员档案ID
          isCom: '1', // 体检分类
          isreexamine: '0', // 复查
          tjCardId: '', // 体检卡
          isFirst: '', // 优先出报告
          remarks: '', // 备注
          discount: 0, // 折扣
          amountReceivable: 0, // 原价
          amountPaid: 0, // 现价
          modifyUserId: '',
          modifyDate: '',
          authentication: '', // 验证码
          regMan: '',
          regDate: '',
          getReportDate: '',
          regManName: ''
        },
        archiveDTO: {
          id: '',
          idCard: '',
          realName: '',
          sex: '',
          nation: '',
          birthday: '',
          medicalNationalId: '', // 医保代号
          maritalStatus: '', // 婚姻状况
          isvip: '0', // vip
          introducer: '', // 介绍人
          sickhistory: '', // 既往病史
          mobile: '', // 手机号码
          contactTel: '', // 联系电话
          email: '', // 电子邮箱
          term: '', // 期间
          homeAddress: '', // 地址
          photo: ''
        },
        // 地址 分组 批次 客户类型 优先出报告
        groupExDTOList: [],
        questionnaire: ''
      },
      visible: false,
      loading: false,
      dataList: [],
      dataList1: [],
      packageIds: '',
      dataListSelections: [],
      state: ''
    }
  },
  components: {
    reportComponent,
    GridSelect
  },
  computed: {
    printSate () {
      let list = ['0', '5']
      return list.includes(this.state)
    }
  },
  methods: {
    init (id, state) {
      this.id = id
      this.state = state
      this.visible = true
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      IndividualRegistrationService.queryById({ id: this.id }).then(({ data }) => {
        this.dataList = JSON.parse(JSON.stringify(data.groupExDTOList))
        this.packageIds = data.groupExDTOList.map(item => item.packageId)
        this.inputForm = this.recover(this.inputForm, data)
        this.inputForm.recordDTO.isFirst = this.inputForm.recordDTO.isFirst.toString()
        this.getPacket()
        this.loading = false
      })
    },
    // 获取套餐
    getPacket () {
      this.dataList1 = []
      let ids = [...new Set(this.packageIds)]
      ids.forEach((item) => {
        tjPackageService.queryById(item).then(({ data }) => {
          this.dataList1.push(data)
        }).catch(() => {
        })
      })
    },
    // 操作
    print (flag) {
      // let ids = this.dataListSelections.map((item) => { return item.id }).join(',')
      switch (flag) {
        case 1:
          console.log('打印条码')
          break
        case 2:
          console.log('打印标签条码')
          break
        case 3:
          console.log('打印早餐券')
          break
        case 4:
          this.$nextTick(() => {
            this.$refs.reportComponent.init({
              type: '1',
              recordId: this.inputForm.recordDTO.id,
              title: '打印导检单'
            })
          })
          break
        default:
          console.log('打印收费单')
      }
    },
    upData () {

    },
    // 返回编辑
    edit () {
      this.visible = false
      this.$emit('editPerson', this.id)
    },
    // 继续登记
    add () {
      this.visible = false
      this.$emit('editPerson', '')
    },
    copyRegist () {
      this.visible = false
      this.$emit('copy', this.inputForm)
      // this.$nextTick(() => {
      //   this.$bus.$emit('COPYREGIST', this.inputForm)
      // })
    }
  }
}
</script>
<style scoped="scoped">
.user-img {
  width: 160px;
  height: 160px;
  margin: 0 auto;
  display: block;
}
</style>
