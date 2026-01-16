<!-- 批量登记弹窗 -->
<template>
  <div>
    <el-dialog width="30%" title="批量添加选择批次" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form :model="inputForm" ref="inputForm" label-width="120px">
        <el-row :gutter="15">
          <el-col :span="24">
            <el-form-item label="批次" prop="batchId" :rules="[{ required: true, message: '请选择批次', trigger: 'blur' }]">
              <el-select v-model="inputForm.batchId" placeholder="请选择" @change="getGroupList">
                <el-option v-for="item in batchOptions" :key="item.id" :label="item.batchName" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关闭</el-button>
        <el-button type="primary" @click="next()" v-noMoreClick>确定</el-button>
      </span>
      <el-dialog title="批量登记" :close-on-click-modal="false" :visible.sync="dialogVisible" :append-to-body="true"
        width="80%">
        <el-tabs element-loading-text="等待接口解析" v-loading.lock="loading3" v-model="activeName" @tab-click="handleClick">
          <el-tab-pane label="导入EXCEL" name="first">
            <el-form v-if="data.length === 0" ref="form" label-width="120px">
              <el-row :gutter="15">
                <el-col :span="10" :offset="6">
                  <el-form-item label="EXCEL文件">
                    <el-upload ref="excel" class="excel_upload"
                      :action="`${this.$http.BASE_URL}/common/registration/Import?uploadPath=/equipment/content&batchId=${inputForm.batchId}`"
                      :headers="{ token: $cookie.get('token') }" :multiple="false" :on-preview="
                        (file, fileList) => {
                          $window.location.href = (file.response && file.response.url) || file.url
                        }
                      " :on-progress="onProgress" :on-success="onSuccess" :on-remove="
                        (file, fileList) => {
                        }
                      " :before-remove="
                        (file, fileList) => {
                          return $confirm(`确定移除 ${file.name}？`)
                        }
                      " :file-list="excelArra">
                      <el-button size="small" type="primary">点击上传</el-button>
                      <span style="margin-left: 10px" slot="tip" class="el-upload__tip">上传EXCEL文档</span>
                    </el-upload>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item>
                    <span class="download-tip" @click="downloadTpl">点击下载模板</span>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
            <div v-else>
              <div style="margin-bottom: 10px">
                <el-button :disabled="multipleSelection.length == 0" size="mini" @click="() => {
                    outerVisible = true,
                    batchForm.groupId = ''
                }" type="primary">批量分组</el-button>
              </div>
              <el-table ref="table1" :data="data" border v-loading="loading2" size="mini" max-height="500"
                @selection-change="handleSelectionChange" class="table1">
                <el-table-column type="selection" width="40">
                </el-table-column>
                <el-table-column type="index" align="center" label="序号" width="60">
                </el-table-column>
                <el-table-column prop="realName" class="name" label="真实姓名" align="center" width="120">
                  <template #header>
                    <th style="padding-left: 24px;background-color:transparent; color: red; text-align: center">真实姓名
                    </th>
                  </template>
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.realName"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="idCard" label="身份证号码" align="center" width="180">
                  <template #header>
                    <th style="padding-left: 44px;background-color:transparent; color: red; text-align: center">身份证号码
                    </th>
                  </template>
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.idCard"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="sex" label="性别" align="center" width="80">
                  <template #header>
                    <th style="padding-left: 18px;background-color:transparent; color: red; text-align: center">性别</th>
                  </template>
                  <template slot-scope="scope">
                    <el-select disabled size="mini" v-model="scope.row.sex">
                      <el-option v-for="item in $dictUtils.getDictList('DICT_SEX')" :key="item.value"
                        :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column prop="birthday" label="出生日期" align="center" width="150">
                  <template #header>
                    <th style="padding-left: 40px;background-color:transparent; color: red; text-align: center">出生日期
                    </th>
                  </template>
                  <template slot-scope="scope">
                    <el-date-picker disabled size="mini" class="selectdate" v-model="scope.row.birthday"
                      value-format="yyyy-MM-dd" format="yyyy-MM-dd" type="date">
                    </el-date-picker>
                  </template>
                </el-table-column>
                <el-table-column prop="age" label="年龄" align="center">
                  <template slot-scope="scope">
                    <el-input disabled size="mini" v-model="scope.row.age"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="id" label="档案编号" align="center">
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.id"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="comDept.id" label="部门" align="center" width="120">
                  <template slot-scope="scope">
                    <el-select size="mini" v-model="scope.row.comDept.id" placeholder="请选择">
                      <el-option v-for="item in deptList" :key="item.id" :label="item.deptName" :value="item.id">
                      </el-option>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column prop="groupId" label="分组" align="center" width="120">
                  <template #header>
                    <th style="padding-left: 40px;background-color:transparent; color: red; text-align: center">分组</th>
                  </template>
                  <template slot-scope="scope">
                    <el-select size="mini" v-model="scope.row.groupId" placeholder="请选择">
                      <el-option v-for="item in groupList" :key="item.id" :label="item.groupName" :value="item.id">
                      </el-option>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column prop="mobile" label="手机号" align="center">
                  <template slot-scope="scope">
                    <el-input size="mini" type="tel" v-model="scope.row.mobile"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="maritalStatus" label="婚姻状况" align="center" width="100">
                  <template slot-scope="scope">
                    <el-select size="mini" v-model="scope.row.maritalStatus" placeholder="">
                      <el-option v-for="item in $dictUtils.getDictList('DICT_MARITAL_STATUS')" :key="item.value"
                        :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column prop="isvip" label="是否VIP" align="center" width="105">
                  <template slot-scope="scope">
                    <el-select size="mini" v-model="scope.row.isvip">
                      <el-option v-for="item in $dictUtils.getDictList('yes_no')" :key="item.value" :label="item.label"
                        :value="item.value">
                      </el-option>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column prop="costcontrol" label="控费编号" align="center">
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.costcontrol"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="medicalNationalId" label="医保编号" align="center">
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.medicalNationalId"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="category" label="类别" align="center">
                  <template slot-scope="scope">
                    <el-select size="mini" v-model="scope.row.category" placeholder="">
                      <el-option v-for="item in $dictUtils.getDictList('DICT_TJ_ONGUARD')" :key="item.value"
                        :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column prop="zWorkingYears" label="总工龄（年）" align="center">
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.zWorkingYears"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="wrklntmonth" label="总工龄（月）" align="center">
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.wrklntmonth"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="jhWorkingYears" label="接害工龄（年）" align="center">
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.jhWorkingYears"></el-input>
                  </template>
                </el-table-column>
                <el-table-column prop="tchbadrsnmonth" label="接害工龄（月）" align="center">
                  <template slot-scope="scope">
                    <el-input size="mini" v-model="scope.row.tchbadrsnmonth"></el-input>
                  </template>
                </el-table-column>
                <el-table-column header-align="center" align="center" fixed="right" width="60" label="操作">
                  <template slot-scope="scope">
                    <el-button type="text" size="mini" @click="del1(scope.$index)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <div v-if="data.length > 0" style="width: 100%; text-align: center; margin-top: 10px">
              <el-button size="mini" type="primary" :disabled="loading2" @click="register2">登记</el-button>
            </div>
          </el-tab-pane>
          <el-tab-pane label="从档案中选择" name="second">
            <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm"
              @keyup.enter.native="refreshList()" @submit.native.prevent>
              <!-- 搜索框-->
              <el-form-item label="档案编号:" prop="id">
                <el-input v-model="searchForm.id" clearable></el-input>
              </el-form-item>
              <el-form-item label="真实姓名:" prop="realName">
                <el-input v-model="searchForm.realName" clearable></el-input>
              </el-form-item>
              <el-form-item label="性别" prop="sex">
                <el-select v-model="searchForm.sex" placeholder="无限制" clearable>
                  <el-option v-for="item in $dictUtils.getDictList('DICT_SEX')" :key="item.value" :label="item.label"
                    :value="item.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button class="custom-button" @click="refreshList()" size="mini">查询</el-button>
                <el-button @click="resetSearch()" size="mini">重置</el-button>
              </el-form-item>
            </el-form>
            <el-table :data="dataList" border size="mini" height="400px" @selection-change="selectionChangeHandle"
              v-loading="loading" class="table">
              <el-table-column type="selection" header-align="center" align="center" width="50"> </el-table-column>
              <el-table-column type="index" label="序号" width="50"></el-table-column>
              <el-table-column prop="id" label="档案号" align="center"> </el-table-column>
              <el-table-column prop="realName" label="真实姓名" align="center"> </el-table-column>
              <el-table-column prop="sex" label="性别" align="center">
                <template slot-scope="scope">
                  {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '-') }}
                </template>
              </el-table-column>
              <el-table-column prop="birthday" label="出生日期" align="center"> </el-table-column>
              <el-table-column prop="comDept.id" label="部门" align="center" show-overflow-tooltip> </el-table-column>
              <el-table-column prop="mobile" label="手机号" align="center"> </el-table-column>
              <el-table-column prop="maritalStatus" label="婚姻状况" align="center">
                <template slot-scope="scope">
                  {{ $dictUtils.getDictLabel('DICT_MARITAL_STATUS',scope.row.maritalStatus,'-')}}
                </template>
              </el-table-column>
              <el-table-column prop="idCard" label="身份证号码" align="center" show-overflow-tooltip> </el-table-column>
              <el-table-column prop="createDate" label="创建时间" align="center" show-overflow-tooltip> </el-table-column>
            </el-table>
            <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle" :current-page="pageNo"
              :page-sizes="[10, 20, 50, 100]" :page-size="pageSize" :total="total" background
              layout="->, total, prev, pager, next, sizes, jumper"> </el-pagination>
            <div style="width: 100%; text-align: center">
              <el-button size="mini" type="primary" @click="register">登记</el-button>
            </div>
          </el-tab-pane>
          <el-tab-pane label="批量填写" name="third">
            <el-table :data="inputForm.archiveDTOList" border v-loading="loading1" size="mini" max-height="500"
              class="table1">
              <el-table-column prop="realName" class="name" label="真实姓名" align="center" width="120">
                <template #header>
                  <th style="padding-left: 24px;background-color:transparent; color: red; text-align: center">真实姓名</th>
                </template>
                <template slot-scope="scope">
                  <el-input size="mini" v-model="scope.row.realName"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="idCard" label="身份证号码" align="center" width="180">
                <template #header>
                  <th style="padding-left: 44px;background-color:transparent; color: red; text-align: center">身份证号码</th>
                </template>
                <template slot-scope="scope">
                  <el-input @change="idCardHandel(scope.$index)" size="mini" v-model="scope.row.idCard"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="sex" label="性别" align="center" width="80">
                <template #header>
                  <th style="padding-left: 18px;background-color:transparent; color: red; text-align: center">性别</th>
                </template>
                <template slot-scope="scope">
                  <el-select size="mini" v-model="scope.row.sex">
                    <el-option v-for="item in $dictUtils.getDictList('DICT_SEX')" :key="item.value" :label="item.label"
                      :value="item.value">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="birthday" label="出生日期" align="center" width="150">
                <template #header>
                  <th style="padding-left: 40px;background-color:transparent; color: red; text-align: center">出生日期</th>
                </template>
                <template slot-scope="scope">
                  <el-date-picker size="mini" class="selectdate" v-model="scope.row.birthday" value-format="yyyy-MM-dd"
                    format="yyyy-MM-dd" type="date" @change="selectBirth(scope.$index)">
                  </el-date-picker>
                </template>
              </el-table-column>
              <el-table-column prop="age" label="年龄" align="center">
                <template slot-scope="scope">
                  <el-input size="mini" v-model="scope.row.age"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="id" label="档案编号" align="center">
                <template slot-scope="scope">
                  <el-input size="mini" v-model="scope.row.id"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="comDept.id" label="部门" align="center" width="120">
                <template slot-scope="scope">
                  <el-select size="mini" v-model="scope.row.comDept.id" placeholder="请选择">
                    <el-option v-for="item in deptList" :key="item.id" :label="item.deptName" :value="item.id">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="groupId" label="分组" align="center" width="120">
                <template slot-scope="scope">
                  <el-select size="mini" v-model="scope.row.groupId" placeholder="请选择">
                    <el-option v-for="item in groupList" :key="item.id" :label="item.groupName" :value="item.id">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="mobile" label="手机号" align="center">
                <template slot-scope="scope">
                  <el-input size="mini" type="tel" v-model="scope.row.mobile"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="maritalStatus" label="婚姻状况" align="center" width="100">
                <template slot-scope="scope">
                  <el-select size="mini" v-model="scope.row.maritalStatus" placeholder="">
                    <el-option v-for="item in $dictUtils.getDictList('DICT_MARITAL_STATUS')" :key="item.value"
                      :label="item.label" :value="item.value">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="isvip" label="是否VIP" align="center" width="105">
                <template slot-scope="scope">
                  <el-select size="mini" v-model="scope.row.isvip">
                    <el-option v-for="item in $dictUtils.getDictList('yes_no')" :key="item.value" :label="item.label"
                      :value="item.value">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="costcontrol" label="控费编号" align="center">
                <template slot-scope="scope">
                  <el-input size="mini" v-model="scope.row.costcontrol"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="medicalNationalId" label="医保编号" align="center">
                <template slot-scope="scope">
                  <el-input size="mini" v-model="scope.row.medicalNationalId"></el-input>
                </template>
              </el-table-column>
              <el-table-column header-align="center" align="center" fixed="right" width="60" label="操作">
                <template slot-scope="scope">
                  <el-button type="text" size="mini" @click="del(scope.$index)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
            <div style="width: 100%; text-align: center; margin-top: 10px">
              <el-button size="mini" type="primary" @click="register1">新增一条</el-button>
              <el-button size="mini" type="primary" @click="doSubmit">登记</el-button>
            </div>
          </el-tab-pane>
          <el-tab-pane disabled :label="batchInfo" name="fourth"></el-tab-pane>
        </el-tabs>
      </el-dialog>
      <el-dialog width="20%" append-to-body title="批量分配分组" :visible.sync="outerVisible">
        <el-form ref="batchForm" :model="batchForm" label-width="60px">
          <el-row :gutter="10">
            <el-col :span="24">
              <el-form-item label="分组" :rules="[{
                required: true, messge: '分组不能为空', trigger: 'change'
              }]">
                <el-select style="width: 100%;" size="mini" v-model="batchForm.groupId" placeholder="请选择分组">
                  <el-option v-for="item in groupList" :key="item.id" :label="item.groupName" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button size="mini" @click="outerVisible = false">取 消</el-button>
          <el-button size="mini" type="primary" @click="batchHandel">确定</el-button>
        </div>
      </el-dialog>
    </el-dialog>
  </div>
</template>

<script>
import teamInspectionPersonnelService from '@/api/groupInspection/teamInspectionPersonnelService'
import _validate from '@/utils/validate'

export default {
  data () {
    return {
      visible: false,
      dialogVisible: false,
      outerVisible: false,
      data: [],
      inputForm: {
        id: '',
        name: '',
        batchId: '',
        unitId: '',
        archiveDTOList: [
          {
            id: '',
            realName: '',
            idCard: '',
            sex: '',
            maritalStatus: '',
            isvip: '',
            mobile: '',
            age: '',
            birthday: '',
            comDept: {
              id: ''
            },
            groupId: '',
            medicalNationalId: '',
            costcontrol: ''
          }
        ]
      },
      searchForm: {
        id: '',
        sex: '',
        realName: ''
      },
      batchForm: {
        groupId: ''
      },
      excelArra: [],
      activeName: 'first',
      // 批次信息
      batchOptions: [],
      // 档案信息
      dataList: [],
      loading: false,
      loading1: false,
      loading2: false,
      loading3: false,
      pageNo: 1,
      pageSize: 10,
      total: 0,
      dataListSelections: [],
      // 部门列表
      deptList: [],
      // 分组列表
      groupList: [],
      options: [],
      multipleSelection: []
    }
  },
  components: {
  },
  computed: {
    batchInfo: function () {
      const obj = this.batchOptions.find(obj => obj.id === this.inputForm.batchId)
      const batchInfo = '批次：' + (obj && obj.batchName)
      return batchInfo
    }
  },
  methods: {
    // 入口函数
    init (unitId) {
      this.visible = true
      this.inputForm.unitId = unitId
      this.activeName = 'first'
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        this.$http({
          url: `/company/companyBatch/list`,
          method: 'get',
          params: {
            size: -1,
            comId: unitId,
            isTjEndDate: '1'
          }
        }).then(({ data }) => {
          this.batchOptions = data.records
        })
        this.getDeptList()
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
    // 选择批次后下一步
    next () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.visible = false
          this.dialogVisible = true
          this.data = []
          // this.$refs.form.resetFields()
        }
      })
    },
    // tabber切换
    handleClick (e) {
      if (e.name === 'second') {
        this.refreshList()
      } else if (e.name === 'third') {
        this.inputForm.archiveDTOList = [{
          realName: '',
          idCard: '',
          sex: '',
          age: '',
          maritalStatus: '',
          isvip: '',
          mobile: '',
          birthday: '',
          comDept: {
            id: ''
          },
          groupId: '',
          no: ''
        }]
      }
    },
    // 选择生日回调
    selectBirth (index) {
      let now = new Date().getFullYear()
      let birthYear = this.inputForm.archiveDTOList[index].birthday.split('-')[0]
      this.inputForm.archiveDTOList[index].age = now - birthYear
    },
    // 根据身份证计算年纪、性别、出生日期
    idCardHandel (index) {
      let value = this.inputForm.archiveDTOList[index].idCard
      if (value.length !== 18) { return }
      let patientBrithdayList = value.slice(6, 14).split('')
      patientBrithdayList.splice(4, 0, '-')
      patientBrithdayList.splice(-2, 0, '-')
      let patientBrithday = patientBrithdayList.join('')
      let myDate = new Date()
      let ageNumber = myDate.getFullYear() - value.slice(6, 10)
      let genderCode = value.charAt(16)
      if (genderCode % 2 !== 0) {
        this.inputForm.archiveDTOList[index].sex = '1'
      } else {
        this.inputForm.archiveDTOList[index].sex = '0'
      }
      this.inputForm.archiveDTOList[index].age = ageNumber
      this.inputForm.archiveDTOList[index].birthday = patientBrithday
    },
    onProgress (event, file, fileList) {
      this.loading3 = true
      console.log(event, file, fileList)
    },
    // 导入
    onSuccess (response, file, fileList) {
      this.loading3 = false
      if (response.data && response.data.length > 0) {
        response.data.forEach((item) => {
          item.comDept = item.comDept || {id: ''},
          item.groupId = item.groupId,
          item.costcontrol = ''
          item.sex = this.$dictUtils.getDictValue('DICT_SEX', item.sex, '')
          item.isvip = this.$dictUtils.getDictValue('yes_no', item.isvip, '')
          item.maritalStatus = this.$dictUtils.getDictValue('DICT_MARITAL_STATUS', item.maritalStatus, '')
        })
        this.data = response.data
        if (response.cardList.length > 0) {
          let tipsContent = response.cardList.map(item => item.realName).join('、')
          this.$alert(`${tipsContent}，身份证信息错误，请确认信息后添加！`, 'Tips', {
            confirmButtonText: '关闭',
            type: 'error',
            callback: action => {
              
            }
          });
        }
      } else {
        this.$message.error('解析文件失败！请使用下载模板录入数据')
      }
    },
    // table操作
    handleSelectionChange (val) {
      this.multipleSelection = val;
    },
    batchHandel () {
      this.$refs['batchForm'].validate((valid) => {
        if (valid) {
          let ids = this.multipleSelection.map(item => item.idCard)
          this.data.forEach((item) => {
            if (ids.includes(item.idCard)) {
              item.groupId = this.batchForm.groupId
            }
          })
          this.outerVisible = false
        }
      })
    },
    // 人员档案
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.$http({
        url: '/archive/tjArchive/list',
        method: 'get',
        params: {
          'current': this.pageNo,
          'size': this.pageSize,
          'comId': this.inputForm.unitId,
          ...this.searchForm
        }
      }).then(({ data }) => {
        this.dataList = data.records
        this.total = data.total
        this.loading = false
      })
    },
    // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageNo = 1
      this.refreshList()
    },
    // 当前页
    currentChangeHandle (val) {
      this.pageNo = val
      this.refreshList()
    },
    // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val
    },
    // 下载模板
    downloadTpl () {
      this.$http({
        url: `/common/registration/download`,
        method: 'get',
        responseType: 'blob'
      }).then(({ data }) => {
        if (data) {
          this.$utils.downloadExcel(data, '团检登记导入模板')
        } else {
          this.$message.error('导出模板失败')
        }
      })
    },
    del (index) {
      this.inputForm.archiveDTOList.splice(index, 1)
    },
    del1 (index) {
      this.data.splice(index, 1)
    },
    register2 () {
      let status = this.data.every((item, index) => {
        if (item.realName === '') {
          this.$message.error(`第${index + 1}行的姓名不能为空`)
          return false
        } else if (item.sex === '') {
          this.$message.error(`请选择第${index + 1}条数据的性别`)
          return false
        } else if (item.birthday === '') {
          this.$message.error(`请选择第${index + 1}条数据的出生日期`)
          return false
        } else if (!_validate.isCardId(item.idCard)) {
          this.$message.error(`第${index + 1}行的身份证号格式不正确`)
          return false
        } else if (item.groupId === '') {
          this.$message.error(`第${index + 1}行的分组信息不能为空`)
          return false
        }
        else {
          return true
        }
      })
      if (status) {
        let inputForm = {
          batchId: this.inputForm.batchId,
          unitId: this.inputForm.unitId,
          archiveDTOList: []
        }
        inputForm.archiveDTOList = this.data
        this.loading2 = true
        teamInspectionPersonnelService.save(inputForm).then(({ data }) => {
          this.refreshList()
          this.loading2 = false
          this.$message.success(data)
          this.$emit('refreshDataList')
          this.dialogVisible = false
        })
      }
    },
    // 人员档案登记
    register () {
      let inputForm = {
        batchId: this.inputForm.batchId,
        unitId: this.inputForm.unitId,
        archiveDTOList: this.dataListSelections
      }
      teamInspectionPersonnelService.save(inputForm).then(({ data }) => {
        this.$message.success(data)
        this.$emit('refreshDataList')
      })
    },
    register1 () {
      this.inputForm.archiveDTOList.push({
        realName: '',
        idCard: '',
        sex: '',
        age: '',
        maritalStatus: '',
        isvip: '',
        mobile: '',
        birthday: '',
        comDept: {
          id: ''
        },
        groupId: '',
        no: ''
      })
    },
    // 表单提交
    doSubmit () {
      let status = this.inputForm.archiveDTOList.every((item, index) => {
        if (item.realName === '') {
          this.$message.error(`表格第${index + 1}行的姓名不能为空`)
          return false
        } else if (item.sex === '') {
          this.$message.error(`请选择第${index + 1}条数据的性别`)
          return false
        } else if (item.birthday === '') {
          this.$message.error(`请选择第${index + 1}条数据的出生日期`)
          return false
        } else if (!_validate.isCardId(item.idCard)) {
          this.$message.error(`表格第${index + 1}行的身份证号格式不正确`)
          return false
        } else {
          return true
        }
      })
      if (status) {
        this.loading1 = true
        teamInspectionPersonnelService.save(this.inputForm).then(({ data }) => {
          this.loading1 = false
          this.inputForm.archiveDTOList = [{
            realName: '',
            idCard: '',
            sex: '',
            age: '',
            maritalStatus: '',
            isvip: '',
            mobile: '',
            birthday: '',
            comDept: {
              id: ''
            },
            groupId: '',
            no: ''
          }]
          this.$message.success(data)
          this.$emit('refreshDataList')
        })
      }
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    }
  }
}
</script>
<style lang="less" scoped>
.selectdate {
  width: 125px !important;
}
.download-tip {
  color: rgba(95, 95, 224, 0.99);
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
}
.custom-button {
  background-color: #548aff !important;
  color: #fff !important;
}
</style>
