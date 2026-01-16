<!-- 单个登记弹窗 -->
<template>
  <div>
    <el-dialog :title="title" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form :model="inputForm" ref="inputForm" v-loading="loading" :class="method === 'view' ? 'readonly' : ''"
        :disabled="method === 'view'" label-width="120px">
        <el-row :gutter="15">
          <el-col :span="12">
            <el-form-item label="照片" prop="archive.photo" :rules="[]">
              <div class="individual-form-img" @click="getUserPhoto">
                <img v-if="!inputForm.archive.photo" class="width-100 height-100"
                  src="@/assets/img/portrait_default.png" alt="" />
                <img v-else :src="inputForm.archive.photo" alt="" class="width-100 height-100" />
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="档案号" prop="archive.id" :rules="[]">
              <el-input disabled v-model="inputForm.archive.id" placeholder="请填写档案号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位名称" prop="com.id"
              :rules="[{ required: true, message: '单位名称不能为空', trigger: 'blur' }]">
              <el-select style="width: 100%;" disabled v-model="inputForm.com.id" placeholder="">
                <el-option v-for="item in unitList" :key="item.id" :label="item.name" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="批次名称" prop="comBatch.id" :rules="[
              {required: true, message:'批次不能为空', trigger:'blur'}
            ]">
              <el-select style="width: 100%;" disabled v-model="inputForm.comBatch.id" placeholder="请选择批次">
                <el-option v-for="item in batchList" :key="item.id" :label="item.batchName" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="体检分组" prop="comGroup.id" :rules="[]">
              <el-select style="width: 100%;" v-model="inputForm.comGroup.id" placeholder="请选择分组">
                <el-option v-for="item in groupList" :key="item.id" :label="item.groupName" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="身份证号码" prop="archive.idCard" :rules="[
              {required: true, message:'身份证号不能为空', trigger:'blur'},
              {validator: validator.isCard, trigger: 'change'}
            ]">
              <el-input v-model="inputForm.archive.idCard" @change="getPersonInfo(inputForm.info.idCard)"
                placeholder="请填写身份证号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="真实姓名" prop="archive.realName" :rules="[
              {required: true, message:'姓名不能为空', trigger:'blur'}
            ]">
              <el-input v-model="inputForm.archive.realName" placeholder="请填写真实姓名"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="性别" prop="archive.sex" :rules="[]">
              <el-radio-group v-model="inputForm.archive.sex">
                <el-radio v-for="item in $dictUtils.getDictList('DICT_SEX')" :label="item.value"
                  :key="item.id">{{item.label}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="出生日期" prop="archive.birthday" :rules="[]">
              <el-date-picker style="width: 100%;" v-model="inputForm.archive.birthday" type="date"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="年龄" prop="archive.age" :rules="[]">
              <el-input v-model="inputForm.archive.age">
                <template slot="append">岁</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="部门" prop="comDept.id" :rules="[]">
              <el-select style="width: 100%;" v-model="inputForm.comDept.id" placeholder="请选择">
                <el-option v-for="item in deptList" :key="item.id" :label="item.deptName" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="婚姻状况" prop="archive.maritalStatus" :rules="[]">
              <el-select style="width: 100%;" v-model="inputForm.archive.maritalStatus" placeholder="请选择">
                <el-option v-for="item in $dictUtils.getDictList('DICT_MARITAL_STATUS')" :key="item.value"
                  :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="手机号码" prop="archive.mobile" :rules="[
              {validator:validator.isMobile, trigger:'change'}
            ]">
              <el-input v-model="inputForm.archive.mobile" placeholder="请填写手机号码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="是否VIP" prop="archive.isvip" :rules="[]">
              <el-radio-group v-model="inputForm.archive.isvip">
                <el-radio v-for="item in $dictUtils.getDictList('yes_no')" :label="item.value"
                  :key="item.id">{{item.label}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <!-- 申请人 -->
          <el-col :span="12" style="height: 50px;">
            <el-form-item label="申请人" prop="archive.regMan" :rules="[
              {validator:validator.isMobile, trigger:'change'}
            ]">
              <GridSelect ref="gridSelect" title="选择申请人" placeholder="选择申请人" labelName='workerName' labelValue='id'
                :value="inputForm.regMan" size="medium" :limit='1' @getValue='(val) => inputForm.regMan = val.id'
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
                    ]" :searchs="[
                      {
                        prop: 'workerName',
                        label: '职工姓名'
                      }
                    ]" dataListUrl="/staffmanagement/tjWorkers/list"
                queryEntityUrl="/staffmanagement/tjWorkers/queryById"></GridSelect>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
                          label="家长姓名"
                          prop="archive.parentsName"
                          :rules="[]"
            >
              <el-input
                  v-model="inputForm.archive.parentsName"
                  placeholder="请填写家长姓名"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
                          label="家长身份证号"
                          prop="archive.parentsIdCard"
                          :rules="[{alidator: validator.parentsIdCard, trigger: 'blur' }]"
            >
              <el-input
                  v-model="inputForm.archive.parentsIdCard"
                  placeholder="请填写家长身份证号"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
                          label="户籍所在地"
                          prop="archive.homeAddress"
                          :rules="[]"
            >
              <el-input
                  v-model="inputForm.archive.homeAddress"
                  placeholder="请填写户籍所在地"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
                          label="现住址"
                          prop="archive.currentAddress"
                          :rules="[]"
            >
              <el-input
                  v-model="inputForm.archive.currentAddress"
                  placeholder="请填写现住址"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关闭</el-button>
        <el-button type="primary" v-if="method !== 'view'" @click="doSubmit()" v-noMoreClick>确定</el-button>
      </span>
    </el-dialog>
    <openCamera ref="openCamera" @submit="cameraSubmit"></openCamera>
  </div>
</template>

<script>
import groupInspectionService from '@/api/groupInspection/groupInspectionService'
import teamInspectionPersonnelService from '@/api/groupInspection/teamInspectionPersonnelService'
import GridSelect from '@/components/gridSelect'
import openCamera from '@/views/modules/IndividualRegistration/components/openCamera.vue'
export default {
  data () {
    return {
      title: '',
      method: '',
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        com: {
          id: ''
        },
        comBatch: {
          id: ''
        },
        comDept: {
          id: ''
        },
        comGroup: {
          id: ''
        },
        archive: {
          id: '',
          realName: '',
          idCard: '',
          sex: '',
          maritalStatus: '',
          isvip: '',
          mobile: '',
          birthday: '',
          age: '',
          photo: '',
          homeAddress: '',
          currentAddress: '',
          parentsName: '',
          parentsIdCard: ''
        },
        regMan: ''
      },
      batchList: [],
      groupList: [],
      unitList: [],
      deptList: []
    }
  },
  components: {
    openCamera,
    GridSelect
  },
  methods: {
    cameraSubmit (img) {
      this.inputForm.archive.photo = img
      this.$forceUpdate()
    },
    getUserPhoto () {
      this.$refs.openCamera.init()
    },
    init (method, id) {
      this.method = method
      this.inputForm.id = id
      if (method === 'edit') {
        this.title = '修改人员信息'
      } else if (method === 'view') {
        this.title = '查看人员信息'
      }
      this.getBatchList()
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        // 修改或者查看
        this.loading = true
        teamInspectionPersonnelService.queryById(id)
        .then(({ data }) => {
          Object.assign(this.inputForm, data)
          // this.inputForm = this.recover(this.inputForm, data)
          this.getGroupList()
          this.getUnitList()
          this.getDeptList()
          this.loading = false
          this.getPersonInfo(data.archive.idCard || '')
        })
      })
    },
      // 获取批次列表
    getBatchList () {
      this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.inputForm.com.id
        }
      }).then(({ data }) => {
        this.batchList = data.records
      })
    },
    // 获取分组列表
    getGroupList () {
      this.$http({
        url: `/company/companyGroup/list`,
        method: 'get',
        params: {
          size: -1,
          comBatchId: this.inputForm.comBatch.id
        }
      }).then(({ data }) => {
        this.groupList = data.records
      })
    },
    // 获取部门列表
    getDeptList () {
      this.$http({
        url: `/company/companyDept/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.inputForm.com.id
        }
      }).then(({ data }) => {
        this.deptList = data.records
      })
    },
    // 获取单位
    getUnitList () {
      groupInspectionService.list({
        'size': '-1',
        'delFlag': '0'
      }).then(({ data }) => {
        this.unitList = data.records
      })
    },
    getPersonInfo (value) {
      // if (value.length !== 18) { return }
      // let patientBrithdayList = value.slice(6, 14).split('')
      // patientBrithdayList.splice(4, 0, '-')
      // patientBrithdayList.splice(-2, 0, '-')
      // let patientBrithday = patientBrithdayList.join('')
      // let myDate = new Date()
      // let ageNumber = myDate.getFullYear() - value.slice(6, 10)
      // let genderCode = value.charAt(16)
      // if (genderCode % 2 !== 0) {
      //   this.inputForm.archive.sex = '1'
      // } else {
      //   this.inputForm.archive.sex = '0'
      // }
      // this.inputForm.archive.birthday = patientBrithday
      // this.inputForm.archive.age = ageNumber

      this.inputForm.archive.age = this.$utils.getAge(value, 'idCard')
      this.inputForm.archive.birthday = this.$utils.getBirthDate(value)
      this.inputForm.archive.sex = this.$utils.getGender(value)
    },
    // 表单提交
    doSubmit () {
      console.log(1)
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          teamInspectionPersonnelService.savePerson(this.inputForm).then(({ data }) => {
            this.loading = false
            this.visible = false
            this.$message.success(data)
            this.$emit('refreshDataList')
          })
        }
      })
    }
  }
}
</script>
<style scoped="scoped">
.individual-form-img {
  width: 160px;
  height: 160px;
  flex-shrink: 0;
  background-color: #fafafa;
  border-radius: 8px;
  cursor: pointer;
}
.individual-form-form {
  width: calc(100% - 160px);
  flex-shrink: 0;
}
</style>