<template>
    <div>
        <el-dialog
                :title="title"
                :close-on-click-modal="false"
                v-dialogDrag
                :visible.sync="visible">
            <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading"
                     :class="method==='view'?'readonly':''" :disabled="method==='view'"
                     label-width="120px">
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-form-item label="企业名称" prop="crptName"
                                      :rules="[
					{
					  required: true,
					  message: '企业名称不能为空',
					  trigger: 'change'
					}
                 ]">
                            <el-input v-model="inputForm.crptName" placeholder="请填写企业名称"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="是否分支机构" prop="ifSubOrg"
                                      :rules="[{ required: true, message: '是否分支机构不能为空', trigger: 'blur' }
                 ]">
                            <el-select v-model="inputForm.ifSubOrg" placeholder="请选择" style="width: 100%">
														  <el-option v-for="item in $dictUtils.getDictList(
														    'yes_no'
														  )" :key="item.value" :label="item.label" :value="item.value"></el-option>
														</el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="上级单位社会信用代码" label-width="200px" prop="upperInstitutionCode"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.upperInstitutionCode"
                                      placeholder="是否分支机构为“是”时,不能为空"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="社会信用代码" prop="institutionCode"
                                      :rules="[
					{
					  required: true,
					  message: '社会信用代码不能为空',
					  trigger: 'change'
					}
                 ]">
                            <el-input v-model="inputForm.institutionCode" placeholder="请填写社会信用代码"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="所属地区" prop="zoneCode"
                                      :rules="[
										  {
										    required: true,
										    message: '请选择所属地区',
										    trigger: 'change'
										  }
									  ]">
<!--                            <el-input v-model="inputForm.zoneCode" hidden></el-input>-->
                            <el-cascader v-model="inputForm.zoneCode" style="width: 100%"
                                         :options="addressTreeData"
                                         :placeholder="addressPlaceholder"
                                         :props="addressSelectProps"
                                         ></el-cascader>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="行业类别编码" prop="indusTypeCode"
                                      :rules="[
										  {
										    required: true,
										    message: '请选择所属地区',
										    trigger: 'change'
										  }
                 ]">
<!--                            <el-input v-model="inputForm.indusTypeCode" placeholder="请填写行业类别编码"></el-input>-->
                            <el-cascader v-model="inputForm.indusTypeCode" style="width: 100%"
                                         :options="indusTreeData"
                                         :placeholder="indusPlaceholder"
                                         :props="{
                                            value: 'id',
                                            label: 'name'
                                         }"></el-cascader>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="经济类型编码" prop="economyCode"
                                      :rules="[
										  {
										    required: true,
										    message: '请选择经济类型',
										    trigger: 'change'
										  }
                 ]">
<!--                            <el-input v-model="inputForm.economyCode" placeholder="请填写经济类型编码"></el-input>-->
                            <el-cascader v-model="inputForm.economyCode" style="width: 100%"
                                         :options="economyTreeData"
                                         :placeholder="economyPlaceholder"
                                         :props="{
                                            value: 'id',
                                            label: 'name'
                                         }"></el-cascader>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="企业规模编码" prop="crptSizeCode"
                                      :rules="[{
										    required: true,
										    message: '请选择企业规模',
										    trigger: 'change'
										  }
                 ]">
                            <el-select v-model="inputForm.crptSizeCode" placeholder="请选择" style="width: 100%">
							  <el-option v-for="item in $dictUtils.getDictList(
							    'CRPT_SIZE_CODE_EMP'
							  )" :key="item.value" :label="item.label" :value="item.value"></el-option>
							</el-select>
						</el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="职工人数" prop="workForce"
                         :rules="[
							 { required: true, message: '职工人数不能为空', trigger: 'change'  }
                 ]">
                            <el-input v-model="inputForm.workForce" placeholder="请填写职工人数"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="接触职业病危害因素人数" prop="holdCardMan"
                                      :rules="[
										  { required: true, message: '接触职业病危害因素人数不能为空', trigger: 'change'  }
                 ]">
                            <el-input v-model="inputForm.holdCardMan"
                                      placeholder="请填写接触职业病危害因素人数"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="单位注册地址" prop="address"
                                      :rules="[
										  { required: true, message: '单位注册地址不能为空', trigger: 'change'  }
                 ]">
                            <el-input v-model="inputForm.address" placeholder="请填写单位注册地址"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="法人联系电话" prop="phone"
                                      :rules="[
										  {validator: validator.isMobile, trigger: 'blur' }
                 ]">
                            <el-input v-model="inputForm.phone" placeholder="请填写法人联系电话"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="法人代表" prop="corporateDeputy"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.corporateDeputy" placeholder="请填写法人代表"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="生产工人数" prop="workmanNum"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.workmanNum" placeholder="请填写生产工人数"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="接触职业病危害因素女工人数" prop="workmistressNum"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.workmistressNum"
                                      placeholder="请填写接触职业病危害因素女工人数"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="单位注册邮编" prop="postalcode"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.postalcode" placeholder="请填写单位注册邮编"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="经营面积" prop="workArea"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.workArea" placeholder="请填写经营面积"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="注册资金" prop="registerFund"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.registerFund" placeholder="请填写注册资金"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="职业卫生安全负责人" prop="safetyPrincipal"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.safetyPrincipal"
                                      placeholder="请填写职业卫生安全负责人"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="建档日期" prop="filingDate"
                                      :rules="[
                 ]">
                          <el-date-picker
                              style="width: 100%"
                              v-model="inputForm.filingDate"
                              type="date"
                              value-format="yyyy-MM-dd"
                              placeholder="选择建档日期"
                          >
                          </el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="建厂日期" prop="buildDate"
                                      :rules="[
                 ]">
                          <el-date-picker
                              style="width: 100%"
                              v-model="inputForm.buildDate"
                              type="date"
                              value-format="yyyy-MM-dd"
                              placeholder="选择建厂日期"
                          >
                          </el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="检测联系人" prop="linkman1"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.linkman1" placeholder="请填写检测联系人"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="检测联系人职务" prop="position1"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.position1" placeholder="请填写检测联系人职务"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="检测联系人电话" prop="linkphone1"
                                      :rules="[
										  {validator: validator.isMobile, trigger: 'blur' }
                 ]">
                            <el-input v-model="inputForm.linkphone1" placeholder="请填写检测联系人电话"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="体检联系人" prop="linkman2"
                                      :rules="[
										  { required: true, message: '体检联系人不能为空', trigger: 'change'  }
                 ]">
                            <el-input v-model="inputForm.linkman2" placeholder="请填写体检联系人"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="体检联系人职务" prop="position2"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.position2" placeholder="请填写体检联系人职务"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="体检联系人电话" prop="linkphone2"
                                      :rules="[
										  { required: true,validator: validator.isMobile, trigger: 'blur' } 
                 ]">
                            <el-input v-model="inputForm.linkphone2" placeholder="请填写体检联系人电话"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="安全联系人职务" prop="safeposition"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.safeposition" placeholder="请填写安全联系人职务"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="职业卫生安全联系人电话" prop="safephone"
                                      :rules="[
										  {validator: validator.isMobile, trigger: 'blur' }
                 ]">
                            <el-input v-model="inputForm.safephone"
                                      placeholder="请填写职业卫生安全联系人电话"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="隶属关系" prop="subjeConn"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.subjeConn" placeholder="请填写隶属关系"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="作业场所地址" prop="enrolAddress"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.enrolAddress" placeholder="请填写作业场所地址"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="作业场所邮政编码" prop="enrolPostalcode"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.enrolPostalcode"
                                      placeholder="请填写作业场所邮政编码"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="职业卫生管理机构" prop="occManaOffice"
                                      :rules="[
                 ]">
                            <el-input v-model="inputForm.occManaOffice" placeholder="请填写职业卫生管理机构"></el-input>
                        </el-form-item>
                    </el-col>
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
import tjCrptService from '@/api/crpt/tjCrptService'

export default {
  data () {
    return {
      addressPlaceholder: '正在加载中',
      addressTreeData: [],
      indusPlaceholder: '正在加载中',
      indusTreeData: [],
      economyPlaceholder: '正在加载中',
      economyTreeData: [],
      sectorListLevel0: [],
      title: '',
      method: '',
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        crptName: '',
        ifSubOrg: '0',
        upperInstitutionCode: '',
        institutionCode: '',
        zoneCode: '',
        indusTypeCode: '',
        economyCode: '',
        crptSizeCode: '',
        workForce: '',
        holdCardMan: '',
        address: '',
        phone: '',
        corporateDeputy: '',
        workmanNum: '',
        workmistressNum: '',
        postalcode: '',
        workArea: '',
        registerFund: '',
        safetyPrincipal: '',
        filingDate: '',
        buildDate: '',
        linkman1: '',
        position1: '',
        linkphone1: '',
        linkman2: '',
        position2: '',
        linkphone2: '',
        safeposition: '',
        safephone: '',
        subjeConn: '',
        enrolAddress: '',
        enrolPostalcode: '',
        occManaOffice: '',
        isUploadBhk: ''
      },
      addressSelectProps: {
        value: 'id',
        label: 'name',
        lazy: true,
        lazyLoad: this.getAddressLazyLoad
      }
    }
  },
  components: {},
  methods: {
    getAddressLazyLoad (node, resolve) {
      const {level} = node
      if (level === 0) {
        this.$http({
          url: '/crpt/tjRegion/provinceList',
          method: 'get'
        }).then(({data}) => {
          this.addressPlaceholder = '请选择'
          resolve(data)
        })
      } else if (level === 1) {
        this.$http({
          url: '/crpt/tjRegion/cityList',
          method: 'get',
          params: {
            province: node.data.id
          }
        }).then(({data}) => {
          resolve(data)
        })
      } else if (level === 2) {
        this.$http({
          url: '/crpt/tjRegion/areaList',
          method: 'get',
          params: {
            province: node.parent.data.id,
            city: node.data.id
          }
        }).then(({data}) => {
          resolve(data)
        })
      } else if (level === 3) {
        this.$http({
          url: '/crpt/tjRegion/streetList',
          method: 'get',
          params: {
            province: node.parent.parent.data.id,
            city: node.parent.data.id,
            area: node.data.id
          }
        }).then(({data}) => {
          resolve(data.map((item) => {
            return {
              ...item,
              leaf: true
            }
          }))
        })
      }
    },
    // async getAddressTree (code) {
    //   let zoneCode = code.split(',')
    //   let provinceRequest = await this.$http({
    //     url: '/crpt/tjRegion/provinceList',
    //     method: 'get'
    //   })
    //   let provinceList = provinceRequest.data
    //   let cityRequest = await this.$http({
    //     url: '/crpt/tjRegion/cityList',
    //     method: 'get',
    //     params: {
    //       province: zoneCode[0]
    //     }
    //   })
    //   let cityList = cityRequest.data
    //   let areaRequest = await this.$http({
    //     url: '/crpt/tjRegion/areaList',
    //     method: 'get',
    //     params: {
    //       province: zoneCode[0],
    //       city: zoneCode[1]
    //     }
    //   })
    //   let areaList = areaRequest.data
    //   let streetRequest = await this.$http({
    //     url: '/crpt/tjRegion/streetList',
    //     method: 'get',
    //     params: {
    //       province: zoneCode[0],
    //       city: zoneCode[1],
    //       area: zoneCode[2]
    //     }
    //   })
    //   let streetList = streetRequest.data
    //   let provinceIndex = provinceList.findIndex(item => item.id === zoneCode[0])
    //   let cityIndex = cityList.findIndex(item => item.id === zoneCode[1])
    //   let areaIndex = areaList.findIndex(item => item.id === zoneCode[2])
    //   areaList[areaIndex].children = streetList
    //   cityList[cityIndex].children = areaList
    //   provinceList[provinceIndex].children = cityList
    //   // this.addressTreeData = provinceList
    //   this.addressPlaceholder = '请选择'
    // },
    getIndusTree () {
      this.$http({
        url: '/crpt/tjZybEconomicType/treeData',
        method: 'get'
      }).then(({data}) => {
        this.economyPlaceholder = '请选择'
        this.economyTreeData = data
        console.log(data)
      })
    },
    getEconomyTree () {
      this.$http({
        url: '/crpt/tjZybSector/treeData',
        method: 'get'
      }).then(({data}) => {
        this.indusPlaceholder = '请选择'
        this.indusTreeData = data
        console.log(data)
      })
    },
    init (method, id) {
      this.method = method
      this.inputForm.id = id
      this.getIndusTree()
      this.getEconomyTree()
      if (method === 'add') {
        this.title = `新建企业信息`
      } else if (method === 'edit') {
        this.title = '修改企业信息'
      } else if (method === 'view') {
        this.title = '查看企业信息'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(async () => {
        this.$refs.inputForm.resetFields()
        // this.inputForm.sectorName = ['200102', '200110', '200114', '200115']
        if (method === 'edit' || method === 'view') { // 修改或者查看
          this.loading = true
          tjCrptService.queryById(this.inputForm.id).then(({data}) => {
            this.inputForm = this.recover(this.inputForm, data)
            this.inputForm.zoneCode = data.zoneCode.split(',')
            this.inputForm.indusTypeCode = data.indusTypeCode.split(',')
            this.inputForm.economyCode =  data.economyCode && data.economyCode.split(',')
            // this.getAddressTree(data.zoneCode)
            this.loading = false
          })
        }
      })
    },
// 表单提交
    doSubmit () {
      let inputForm = JSON.parse(JSON.stringify(this.inputForm))
      inputForm.zoneCode = inputForm.zoneCode.join(',')
      inputForm.indusTypeCode = inputForm.indusTypeCode.join(',')
      inputForm.economyCode = inputForm.economyCode.join(',')
      console.log(inputForm)
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          tjCrptService.save(inputForm).then(({data}) => {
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

  
