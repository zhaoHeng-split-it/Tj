<template>
  <div>
    <el-dialog
      :title="title"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
      append-to-body
      width="1000px"
    >
      <el-form
        :model="inputForm"
        size="small"
        ref="inputForm"
        v-loading="loading"
        :class="method === 'view' ? 'readonly' : ''"
        :disabled="method === 'view'"
        label-width="100px"
      >
        <el-row :gutter="15">
          <el-col :span="8">
            <el-form-item
              label="真实姓名"
              prop="realName"
              :rules="[
                { required: true, message: '真实姓名不能为空', trigger: 'blur' }
              ]"
            >
              <el-input
                v-model="inputForm.realName"
                placeholder="请填写真实姓名"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" class="readonly">
            <el-form-item
              label="身份证号"
              prop="idCard"
              :rules="[
                { required: true, message: '身份证号不能为空', trigger: 'blur' },
                { validator: validator.isCardId, trigger: 'change' }
              ]"
            >
              <el-input
                :disabled="method!='add'"
                v-model="inputForm.idCard"
                placeholder="请填写身份证号"
              ></el-input>
            </el-form-item>
          </el-col>
          <!-- 该用户已有体检信息，您不能修改性别 -->
          <el-col :span="8">
            <el-form-item
              label="性别"
              prop="sex"
              :rules="[
                { required: true, message: '性别不能为空', trigger: 'blur' }
              ]"
            >
              <el-select
                :disabled="method!='add'"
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
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="出生日期"
              prop="birthday"
              :rules="[
                { required: true, message: '出生日期不能为空', trigger: 'blur' }
              ]"
            >
              <el-date-picker
                style="width: 100%"
                v-model="inputForm.birthday"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="选择日期"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="婚姻状况" prop="maritalStatus">
              <el-select
                v-model="inputForm.maritalStatus"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList('DICT_MARITAL_STATUS')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="国家" prop="country">
              <el-select
                v-model="inputForm.country"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList('DICT_COUNTRY')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="民族" prop="nation">
              <el-select
                v-model="inputForm.nation"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList('tj_jkz_nation')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="籍贯" prop="nativePlace">
<!--              <el-select-->
<!--                v-model="inputForm.nativePlace"-->
<!--                placeholder="请选择"-->
<!--                style="width: 100%"-->
<!--              >-->
                <cityPicker
                        :showAll="false"
                :value="inputForm.nativePlace"
                        placeholder="请选择籍贯"
                        :clearable="true"
                        size="small"
                        :accordion="true"
                        @getValue="getNativePlace"
                ></cityPicker>
<!--                <el-option-->
<!--                  v-for="item in $dictUtils.getDictList('DICT_NATIVE_PLACE')"-->
<!--                  :key="item.value"-->
<!--                  :label="item.label"-->
<!--                  :value="item.value"-->
<!--                >-->
<!--                </el-option>-->
<!--              </el-select>-->
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="政治面貌" prop="politicalAffiliation">
              <el-select
                v-model="inputForm.politicalAffiliation"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList(
                    'DICT_POLITICAL_AFFILIATION'
                  )"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="16">
            <el-form-item label="家庭地址" prop="homeAddress">
              <el-input
                v-model="inputForm.homeAddress"
                placeholder="请填写家庭地址"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="介绍人" prop="introducer">
              <el-input
                  v-model="inputForm.introducer"
                  placeholder="请填写介绍人"
              ></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="学历" prop="culture">
              <el-select
                v-model="inputForm.culture"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList('DICT_CULTURE')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="职业" prop="occupation">
              <el-select
                v-model="inputForm.occupation"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList('DICT_OCCUPATION')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="职务" prop="post">
              <el-select
                v-model="inputForm.post"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList('DICT_POST')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="单位" prop="com.id">
              <el-select
                v-model="inputForm.com.id"
                @change="getDepList"
                clearable
                placeholder="单位名称"
              >
                <el-option
                  v-for="item in comList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                >
                </el-option>
              </el-select>
              <!-- <GridSelect
                :limit="1"
                title="选择单位项目"
                labelName="name"
                labelValue="id"
                :value="inputForm.com.id"
                @getValue="(e) => {
                  inputForm.com.id = e.id
                }"
                placeholder="请选择"
                :columns="[
                  {
                    prop: 'name',
                    label: '单位名称'
                  },
                  {
                    prop: 'comBm',
                    label: '单位编号'
                  },
                  {
                    prop: 'comTel',
                    label: '单位电话'
                  }
                ]"
                :searchs="[
                  {
                    prop: 'name',
                    label: '单位名称'
                  }
                ]"
                dataListUrl="/company/company/list"
                queryEntityUrl="/company/company/queryById"
              ></GridSelect> -->
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="单位部门" prop="comDept.id">
              <el-select
                v-model="inputForm.comDept.id"
                clearable
                placeholder="部门名称"
              >
                <el-option
                  v-for="item in depList"
                  :key="item.id"
                  :label="item.deptName"
                  :value="item.id"
                >
                </el-option>
              </el-select>
              <!-- <GridSelect
                :limit="1"
                title="选择部门"
                labelName="deptName"
                labelValue="id"
                :value="inputForm.comDept.id"
                @getValue="
                  (e) => {
                    inputForm.comDept.id = e.id;
                  }
                "
                placeholder="请选择部门名称"
                :columns="[
                  {
                    prop: 'deptName',
                    label: '部门名称'
                  },
                  {
                    prop: 'createDate',
                    label: '创建时间'
                  }
                ]"
                :searchs="[
                  {
                    prop: 'deptName',
                    label: '类型名称'
                  }
                ]"
                :dataListUrl="`/company/companyDept/list?comId=${inputForm.com.id}`"
                queryEntityUrl="/company/companyDept/queryById"
              ></GridSelect> -->
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="员工编号" prop="workerCode">
              <el-input
                v-model="inputForm.workerCode"
                placeholder="请填写员工编号"
              ></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="联系电话" prop="contactTel">
              <el-input
                v-model="inputForm.contactTel"
                placeholder="请填写联系电话"
              ></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item
              label="手机号码"
              prop="mobile"
              :rules="[{ validator: validator.isMobile, trigger: 'blur' }]"
            >
              <el-input
                v-model="inputForm.mobile"
                placeholder="请填写手机号码"
              ></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item
              label="电子邮箱"
              prop="email"
              :rules="[
                {
                  type: 'email',
                  message: '请输入正确的邮箱地址',
                  trigger: 'blur'
                }
              ]"
            >
              <el-input
                v-model="inputForm.email"
                placeholder="请填写电子邮箱"
              ></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="医保代号" prop="medicalNationalId">
              <el-input
                v-model="inputForm.medicalNationalId"
                placeholder="请填写医保代号"
              ></el-input>
            </el-form-item>
          </el-col>
          <div v-if="method != 'add'" class="readonly">
            <el-col :span="8">
              <el-form-item label="档案编号" prop="id">
                <el-input
                  disabled
                  v-model="inputForm.id"
                  placeholder="请填写档案编号"
                ></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="建档人员" prop="createMan">
                <el-input
                  disabled
                  v-model="inputForm.createMan"
                  placeholder="请填写建档人员"
                ></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="建档时间" prop="createDate">
                <el-input
                  disabled
                  v-model="inputForm.createDate"
                  placeholder="请填写建档时间"
                ></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="修改时间" prop="modifyDate">
                <el-input
                  disabled
                  v-model="inputForm.modifyDate"
                  placeholder="请填写修改时间"
                ></el-input>
              </el-form-item>
            </el-col>
          </div>
          <!-- 密码框 -->
          <el-col :span="8">
            <el-form-item label="自助打印" prop="print">
              <el-input
                v-model="inputForm.print"
                placeholder="请填写自助打印"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button
          size="small"
          type="primary"
          v-if="method != 'view'"
          @click="doSubmit()"
          v-noMoreClick
          >提交</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>
        
<script>
import validate from '@/utils/validate'
import GridSelect from '@/components/gridSelect/index'
import departmentService from '@/api/groupInspection/departmentService'
import personnelRecordService from '@/api/personnelRecord/personnelRecordService'
import cityPicker from '@/components/cityPicker'
export default {
  data () {
    return {
      title: '',
      method: '',
      visible: false,
      loading: false,
      comList: [],
      depList: [],
      inputForm: {
        id: '',
        idCard: '', // 身份证号码
        realName: '', // 真实姓名
        sex: '', // 性别
        birthday: '', // 出生日期
        contactTel: '', // 联系电话
        mobile: '', // 手机号码
        medicalNationalId: '', // 医保代号
        email: '', // 电子邮箱
        occupation: '', // 职业
        post: '', // 职务
        culture: '', // 学历
        maritalStatus: '', // 婚姻状况
        politicalAffiliation: '', // 政治面貌
        nation: '', // 民族
        country: '1', // 国家
        nativePlace: '', // 籍贯
        homeAddress: '', // 家庭地址
        createMan: '', // 建档人员
        print: '', // 自助打印
        com: { id: '' }, // 单位ID
        comDept: { id: '' }, // 单位部门ID
        modifyDate: '', // 修改时间
        workerCode: '', // 员工编号
        introducer: '' // 介绍人
        /* idCardName: '', // 身份证名称
        singleCode: '', // 拼音简码
        term: '', // 期间
        hostName: '', // 建档主机
        photo: '', // 照片
        tjCount: '', // 体检次数
        hisPatientId: '', // HIS系统病案ID
        hisPatientNo: '', // HIS系统个人门诊号
        selPassword: '', // 门户网查询密码
        isvip: '', // 是否VIP(0否，1是)
        contactAddress: '', // 联系地址
        introducer: '', // 介绍人
        sickhistory: '', // 既往病史
        isBlack: '', // 黑名单
        bmId: '', // 业务经理ID
        stuClass: '', // 班级,体检类型为学生时使用
        stuCollege: '', // 学院,体检类型为学生时使用
        studentId: '' // 学号,体检类型为学生时使用 */
      }
    }
  },
  watch: {
    'inputForm.idCard': {
      /* eslint-disable eqeqeq */
      handler (newName, oldName) {
        if (validate.isCardId(newName)) {
          //
          var birthday, sex
          // 出生日期
          birthday =
            newName.substring(6, 10) +
            '-' +
            newName.substring(10, 12) +
            '-' +
            newName.substring(12, 14)
          // 获取性别
          if (parseInt(newName.substr(16, 1)) % 2 == 1) {
            // 男
            sex = '1'
          } else {
            // 女
            sex = '0'
          }
          this.inputForm.birthday = birthday
          this.inputForm.sex = sex
        } else {
          this.inputForm.birthday = ''
          this.inputForm.sex = ''
        }
      },
      deep: true,
      immediate: true
    }
  },
  components: {
    GridSelect,
    cityPicker
  },
  created () {
  },
  methods: {
    getNativePlace (data) {
      this.inputForm.nativePlace = data
    },
    init (method, id) {
      this.method = method
      this.inputForm.id = id
      this.getComList()
      this.getDepList()
      if (method === 'add') {
        this.title = `新建档案`
      } else if (method === 'edit') {
        this.title = '修改档案'
      } else if (method === 'view') {
        this.title = '查看档案'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        if (method === 'edit' || method === 'view') { // 修改或者查看
          this.loading = true
          personnelRecordService.queryById({
            id: id
          }).then(({ data }) => {
            console.log(data)
            this.inputForm = this.recover(this.inputForm, data)
            this.loading = false
          }).catch(() => {

          })
        }
      })
    },
    // 单位
    getValueComId (e) {
      console.log(e)
    },
    // 部门
    getValueComDeptId (e) {
      console.log(e)
    },
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          personnelRecordService.save(this.inputForm).then(({ data }) => {
            console.log(data)
            this.visible = false
            this.$message.success(data)
            this.$emit('refreshDataList')
            this.loading = false
          }).catch(() => {

          })
        }
      })
    },
    // 获取单位
    getComList () {
      personnelRecordService.comList({
        'size': '-1'
      }).then(({ data }) => {
        this.comList = data.records
      })
    },
    // 获取部门
    getDepList () {
      departmentService.list({
        'size': '-1',
        comId: this.inputForm.com.id
      }).then(({ data }) => {
        this.depList = data.records
      })
    }
  }
}
</script>
        
<style lang="scss" scoped>
</style>