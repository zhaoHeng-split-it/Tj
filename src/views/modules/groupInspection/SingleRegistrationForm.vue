<!-- 单个登记弹窗 -->
<template>
  <div>
    <el-dialog
      :title="title"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
    >
      <el-form
        :model="inputForm"
        ref="inputForm"
        v-loading="loading"
        :class="method === 'view' ? 'readonly' : ''"
        :disabled="method === 'view'"
        label-width="100px"
      >
        <el-row :gutter="15">
          <el-col :span="12">
            <el-form-item label="照片" prop="info.photo" :rules="[]">
              <div class="individual-form-img" @click="getUserPhoto">
                <img
                  v-if="!inputForm.info.photo"
                  class="width-100 height-100"
                  src="@/assets/img/portrait_default.png"
                  alt=""
                />
                <img
                  v-else
                  :src="inputForm.info.photo"
                  alt=""
                  class="width-100 height-100"
                />
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
              label="单位名称"
              prop="unitId"
              :rules="[
                { required: true, message: '单位名称不能为空', trigger: 'blur' }
              ]"
            >
              <el-select
                v-model="inputForm.unitId"
                placeholder=""
                @change="getBatchList()"
              >
                <el-option
                  v-for="item in unitList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
              label="批次名称"
              prop="batchId"
              :rules="[
                { required: true, message: '批次不能为空', trigger: 'blur' }
              ]"
            >
              <el-select
                :disabled="!inputForm.unitId"
                v-model="inputForm.batchId"
                placeholder="请选择批次"
                @change="getGroupList"
              >
                <el-option
                  v-for="item in batchList"
                  :key="item.id"
                  :label="item.batchName"
                  :value="item.id"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
              label="体检分组"
              prop="info.groupId"
              :rules="[
                { required: true, message: '分组不能为空', trigger: 'blur' }
              ]"
            >
              <el-select
                :disabled="!inputForm.batchId"
                v-model="inputForm.info.groupId"
                placeholder="请选择分组"
                @change="changeGroup()"
              >
                <el-option
                  v-for="item in groupList"
                  :key="item.id"
                  :label="item.groupName"
                  :value="item.id"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              prop="info.idType"
              label="证件类型"
              :rules="[
                    {
                      required: true,
                      message: '证件类型不能为空',
                      trigger: 'change'
                    }
                  ]"
            >
              <el-select
                v-model="inputForm.info.idType"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList('tj_id_type')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <!-- @change="getPersonInfo(inputForm.info.idCard)" -->
            <el-form-item style="height: 50px"
                          label="证件号"
                          prop="info.idCard"
                          :rules="[
                {
                  required: true,
                  message: '证件号不能为空',
                  trigger: 'blur'
                },
                inputForm.info.idType === '01' ?
										{ validator: validator.isCardId, trigger: 'blur' } : {}
              ]"
            >
              <el-input
                v-model="inputForm.info.idCard"
                @change="getPersonInfo(inputForm.info.idCard)"
                placeholder="请填写证件号"
              >
                <el-button v-if="inputForm.info.idType === '01'" slot="append" @click="handleRead">读取</el-button>
                <!-- <i slot="suffix" @click="getPersonInfo(inputForm.info.idCard)" class="el-input__icon el-icon-search search"></i> -->
              </el-input>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item style="height: 50px" label="档案号" prop="info.id" :rules="[]">
              <el-input v-model="inputForm.info.id" placeholder="请填写档案号"></el-input>
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item style="height: 50px"
              label="性别"
              prop="info.sex"
              :rules="[
                { required: true, message: '性别不能为空', trigger: 'blur' }
              ]"
            >
              <el-radio-group v-model="inputForm.info.sex">
                <el-radio
                  v-for="item in $dictUtils.getDictList('DICT_SEX')"
                  :label="item.value"
                  :key="item.id"
                  >{{ item.label }}</el-radio
                >
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
              label="真实姓名"
              prop="info.realName"
              :rules="[
                { required: true, message: '姓名不能为空', trigger: 'blur' }
              ]"
            >
              <el-input
                v-model="inputForm.info.realName"
                placeholder="请填写真实姓名"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
              label="出生年月日"
              prop="info.birthday"
              :rules="[
                {
                  required: true,
                  message: '出生年月日不能为空',
                  trigger: 'blur'
                }
              ]"
            >
              <el-date-picker
                v-model="inputForm.info.birthday"
                type="date"
                format="yyyy年MM月dd日"
                value-format="yyyy-MM-dd"
                placeholder="请选择出生年月日"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px" label="年龄" prop="info.age" :rules="[]">
              <el-input
                style="width: 100%"
                v-model="inputForm.info.age"
                placeholder="请输入年龄"
              >
                <!-- <template slot="append">岁</template> -->
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" >
            <el-form-item label="民族" prop="info.nation" :rules="[
                    {
                      required: true,
                      message: '民族不能为空',
                      trigger: 'change'
                    }
                  ]">
              <el-select
                v-model="inputForm.info.nation"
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
          <el-col :span="12">
            <el-form-item style="height: 50px" label="是否VIP" prop="info.isvip" :rules="[]">
              <el-radio-group v-model="inputForm.info.isvip">
                <el-radio
                  v-for="item in $dictUtils.getDictList('yes_no')"
                  :label="item.value"
                  :key="item.id"
                  >{{ item.label }}</el-radio
                >
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px" label="部门" prop="info.comDept.id" :rules="[]">
              <el-select
                :disabled="!inputForm.unitId"
                v-model="inputForm.info.comDept.id"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in deptList"
                  :key="item.id"
                  :label="item.deptName"
                  :value="item.id"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
              label="婚姻状况"
              prop="info.maritalStatus"
              :rules="[]"
            >
              <el-select
                v-model="inputForm.info.maritalStatus"
                placeholder="请选择"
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
          <el-col :span="12">
            <el-form-item style="height: 50px"
                          label="家长姓名"
                          prop="info.parentsName"
                          :rules="[]"
            >
              <el-input
                  v-model="inputForm.info.parentsName"
                  placeholder="请填写家长姓名"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
                          label="家长身份证号"
                          prop="info.parentsIdCard"
                          :rules="[{alidator: validator.parentsIdCard, trigger: 'blur' }]"
            >
              <el-input
                  v-model="inputForm.info.parentsIdCard"
                  placeholder="请填写家长身份证号"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
                          label="手机号码"
                          prop="info.mobile"
                          :rules="[{
                            required: true,
                            message: '手机号码不能为空',
                            trigger: 'change'
                             },
                             {
                              validator: validator.isMobile,
                              trigger: 'blur'
                             }]"
            >
              <el-input
                  v-model="inputForm.info.mobile"
                  placeholder="请填写手机号码"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
                          label="户籍所在地"
                          prop="info.homeAddress"
                          :rules="[]"
            >
              <el-input
                  v-model="inputForm.info.homeAddress"
                  placeholder="请填写户籍所在地"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item style="height: 50px"
              label="现住址"
              prop="info.currentAddress"
              :rules="[]"
            >
              <el-input
                v-model="inputForm.info.currentAddress"
                placeholder="请填写现住址"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关闭</el-button>
        <el-button
          type="primary"
          v-if="method !== 'view'"
          @click="doSubmit()"
          v-noMoreClick
          >确定</el-button
        >
      </span>
    </el-dialog>
    <openCamera ref="openCamera" @submit="cameraSubmit"></openCamera>
  </div>
</template>

<script>
import groupInspectionService from '@/api/groupInspection/groupInspectionService'
import teamInspectionPersonnelService from '@/api/groupInspection/teamInspectionPersonnelService'
import openCamera from '@/views/modules/IndividualRegistration/components/openCamera.vue'
import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'

export default {
  data () {
    return {
      title: '',
      method: '',
      visible: false,
      loading: false,
      photoImageArra: [],
      inputForm: {
        id: '',
        batchId: '',
        unitId: '',
        info: {
          id: '',
          realName: '',
          idCard: '',
          sex: '',
          maritalStatus: '',
          isvip: '',
          mobile: '',
          comDept: {
            id: ''
          },
          groupId: '',
          birthday: '',
          age: '',
          photo: '',
          homeAddress: '',
          parentsName: '',
          parentsIdCard: '',
          idType: '',
          nation: '',
          currentAddress: ''
        },
        archiveDTOList: []
      },
      batchList: [],
      groupList: [],
      unitList: [],
      deptList: [],
      selectGroupList: [],
      isPriceModify: '',
      isGroupEnable: ''
    }
  },
  components: {
    openCamera
  },
  methods: {
    cameraSubmit (img) {
      this.inputForm.info.photo = img
      this.$forceUpdate()
    },
    getUserPhoto () {
      this.$refs.openCamera.init()
    },
    init (unitId) {
      this.title = `新建人员信息`
      this.visible = true
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        this.inputForm.unitId = unitId
        this.getUnitList()
        this.getBatchList()
        this.getDeptList()
      })
    },
    // 获取批次列表
    getBatchList () {
      this.inputForm.batchId = ''
      this.inputForm.info.groupId = ''
      this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.inputForm.unitId,
          isTjEndDate: '1'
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
          comBatchId: this.inputForm.batchId
        }
      }).then(({ data }) => {
        this.groupList = data.records
      })
    },
    // 获取单位
    getUnitList () {
      this.inputForm.info.comDeptId = ''
      let zybComName = ''
      if (this.$route.query.type === 'zyb') { // 从职业病进入
        zybComName = '1'
      }
      groupInspectionService.list({
        'size': '-1',
        'delFlag': '0',
        zybComName: zybComName
      }).then(({ data }) => {
        this.unitList = data.records
      })
    },
    // 获取部门列表
    getDeptList () {
      this.$http({
        url: `/company/companyDept/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.inputForm.unitId
        }
      }).then(({ data }) => {
        this.deptList = data.records
      })
    },
    changeGroup () {
      let selectGroupList = this.groupList.filter((item) => {
        return item.id === this.inputForm.info.groupId
      })
      this.selectGroupList = selectGroupList
      this.$http({
        url: '/company/companyGroup/queryById',
        method: 'get',
        params: {id: this.inputForm.info.groupId}
      }).then(({data}) => {
        const isGroupEnableAlert = () => {
          if (data.isGroupEnable === '1') {
            let disableNamesList = data.disableNames.split(',')
            let alertText = disableNamesList.length > 3 ? `${disableNamesList.slice(0, 3).join(',')}等${disableNamesList.length}项` : disableNamesList.join(',')
            this.$alert(`【${alertText}】已被禁用,无法使用`, '提示', {
              confirmButtonText: '确定',
              callback: action => {
                this.isGroupEnable = alertText
              }
            })
          }
        }
        if (data.isPriceModify === '1') {
          let editList = data.modifyNames.split(',')
          let text = editList.length > 3 ? `${editList.slice(0, 3).join(',')}等${editList.length}项` : editList.join(',')
          this.$alert(`【${text}】价格有变化。可前往分组修改`, '提示', {
            confirmButtonText: '确定',
            callback: action => {
              this.isPriceModify = text
              isGroupEnableAlert()
            }
          })
        } else {
          isGroupEnableAlert()
        }
      })
    },
    getPersonInfo (value) {
      if (value.length !== 18) { return }
      this.getRecordId(value)
      this.inputForm.info.sex = this.$utils.getGender(value)
      this.inputForm.info.birthday = this.$utils.getBirthDate(value)
      this.inputForm.info.age = this.$utils.getAge(value, 'idCard')
    },
    // 获取档案号
    getRecordId (card) {
      this.$http({
        url: '/common/registration/findArchiveByCard',
        method: 'get',
        params: {
          card: card
        }
      }).then(({ data }) => {
        if (data.length > 0) {
          this.inputForm.info.id = data[0].id
          this.inputForm.info.realName = data[0].realName
        }
      })
    },
    // 表单提交
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          const submit = () => {
            if (this.selectGroupList[0] && this.selectGroupList[0].sex !== 'NR') {
              if (this.selectGroupList[0].sex !== this.inputForm.info.sex) {
                return this.$message.warning(`该团检人员性别:${this.$dictUtils.getDictLabel('DICT_SEX', this.inputForm.info.sex)}与所选分组性别:${this.$dictUtils.getDictLabel('DICT_SEX', this.selectGroupList[0].sex, '不限制')}不匹配`)
              }
            }
            this.loading = true
            this.inputForm.archiveDTOList.push(this.inputForm.info)
            let inputForm = this.lodash.omit(this.inputForm, 'info')
            teamInspectionPersonnelService.save(inputForm).then(({ data }) => {
              this.loading = false
              this.visible = false
              Object.assign(this._data, this.$options.data())
              this.$message.success(data)
              this.$emit('refreshDataList')
            })
          }
          const isGroupEnableAlert = () => {
            if (this.isGroupEnable) {
              this.$confirm(`【${this.isGroupEnable}】已被禁用无法继续使用,是否继续保存`, '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
              }).then(() =>{
                submit()
              })
            } else {
              submit()
            }
          }
          if (this.isPriceModify) {
            this.$confirm(`【${this.isPriceModify}】价格有变化，是否继续保存`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              isGroupEnableAlert()
            })
          } else {
            isGroupEnableAlert()
          }
        }
      })
    },
    // 读取身份证事件
    handleRead () {
      const ws = new WebSocket('ws://127.0.0.1:8081')
      ws.onopen = () => {
        ws.send('DK_T10|')
      }
      ws.onmessage = async (event) => {
        let data = JSON.parse(event.data)
        if (data.messageType === '2') {
          this.inputForm.info.realName = data.idCardName
          this.inputForm.info.idCard = data.idCardNumber
          this.inputForm.info.photo = 'data:image/png;base64,' + data.picture
          this.getPersonInfo(data.idCardNumber)
          this.inputForm.info.nation = data.idNation
        }
      }
      ws.onclose = () => { }
    },
    queryTheLatest () {
      this.loadingForm = true
      this.loadingTable = true
      let num = 1
      let timer = setInterval(async () => {
        if (num > 5) {
          this.$message.error('读取失败，请再次读取')
          clearInterval(timer)
          this.loadingForm = false
          this.loadingTable = false
        } else {
          let { data } = await IndividualRegistrationService.queryTheLatest()
          if (data) {
            if (data.state === '1') {
              this.inputForm.info.realName = data.idCardName
              this.inputForm.info.idCard = data.idCardNumber
              this.inputForm.info.photo = 'data:image/png;base64,' + data.picture
              this.getPersonInfo(data.idCardNumber)
              this.$message.success('读取成功!')
            } else if (data.state === '0') {
              this.$message.error(data.errorMsg)
            }
            clearInterval(timer)
            this.loadingForm = false
            this.loadingTable = false
          } else {
            num++
          }
        }
      }, 1000)
    }
  }
}
</script>
<style lang="less" scoped>
.search {
  cursor: pointer;
}
.individual-form-img {
  width: 160px;
  height: 160px;
  -ms-flex-negative: 0;
  flex-shrink: 0;
  background-color: #fafafa;
  border-radius: 8px;
  cursor: pointer;
}
</style>
