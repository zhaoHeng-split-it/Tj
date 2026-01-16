<!-- 团检单位弹窗 -->
<template>
  <div>
    <el-dialog :title="title" width="70%" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form :model="inputForm" ref="inputForm" v-loading="loading" :class="method === 'view' ? 'readonly' : ''" :disabled="method === 'view'" label-width="120px">
        <el-row :gutter="15">
          <el-col :span="12">
            <el-form-item label="单位名称" prop="name" :rules="[{ required: true, message: '单位名称不能为空', trigger: 'blur' }]">
              <el-input v-model="inputForm.name" placeholder="请填写单位名称"></el-input>
            </el-form-item>
          </el-col>
		  <el-col :span="12">
		    <el-form-item label="企业名称" prop="crptId" :rules="[{ required: true, message: '企业名称不能为空', trigger: 'blur' }]">
		      <el-select v-model="inputForm.crptId" placeholder="请选择企业" clearable>
		        <el-option
		          v-for="item in crpts"
		          :key="item.id"
		          :label="item.crptName"
		          :value="item.id">
		        </el-option>
		      </el-select>
		    </el-form-item>
		  </el-col>
		  <el-col :span="12">
		    <el-form-item prop="ifSubOrg" label-width="180px" label="用人单位是否分支机构" :rules="[
		      { required: true, message: '用人单位是否分支机构不能为空', trigger: 'blur' }
		    ]">
		      <el-select v-model="inputForm.ifSubOrg" placeholder="请选择" style="width: 100%">
		        <el-option v-for="item in $dictUtils.getDictList(
		          'yes_no'
		        )" :key="item.value" :label="item.label" :value="item.value"></el-option>
		      </el-select>
		    </el-form-item>
		  </el-col>
		  <el-col :span="12">
		    <el-form-item label="社会信用代码" prop="institutionCode" :rules="[{ required: true, message: '社会信用代码不能为空', trigger: 'blur' }]">
		      <el-input v-model="inputForm.institutionCode" placeholder="请填写社会信用代码"></el-input>
		    </el-form-item>
		  </el-col>
		  <el-col :span="12">
		    <el-form-item prop="ifSubOrgEmp" label="用工单位是否分支机构" label-width="180px" :rules="[
		      { required: true, message: '用工单位是否分支机构不能为空', trigger: 'blur' }
		    ]">
		      <el-select v-model="inputForm.ifSubOrgEmp" placeholder="请选择" style="width: 100%">
		        <el-option v-for="item in $dictUtils.getDictList(
		          'yes_no'
		        )" :key="item.value" :label="item.label" :value="item.value"></el-option>
		      </el-select>
		    </el-form-item>
		  </el-col>
		  <el-col :span="12">
		    <el-form-item label="用工单位上级单位社会信用代码" prop="upperCreditCodeEmp" :rules="[]">
		      <el-input v-model="inputForm.upperCreditCodeEmp" placeholder="请填写用工单位上级单位社会信用代码"></el-input>
		    </el-form-item>
		  </el-col>
		  <el-col :span="12">
		    <el-form-item label="用工单位社会信用代码" prop="creditCodeEmp" :rules="[]">
		      <el-input v-model="inputForm.creditCodeEmp" placeholder="请填写用工单位社会信用代码"></el-input>
		    </el-form-item>
		  </el-col>
		  <el-col :span="12">
		    <el-form-item label="用工单位社会信用代码" prop="creditCodeEmp" :rules="[]">
		      <el-input v-model="inputForm.creditCodeEmp" placeholder="请填写用工单位社会信用代码"></el-input>
		    </el-form-item>
		  </el-col>
		  <el-col :span="12">
			  <el-form-item label="用工单位行业类别编码" prop="indusTypeCodeEmp"
							:rules="[
							  {
								required: true,
								message: '请选择',
								trigger: 'change'
							  }
		                   ]">
	<!--                            <el-input v-model="inputForm.indusTypeCode" placeholder="请填写行业类别编码"></el-input>-->
				  <el-cascader style="width: 100%" v-model="inputForm.indusTypeCodeEmp"
							   :options="indusTreeData"
							   :placeholder="indusPlaceholder"
							   :props="{
								  value: 'id',
								  label: 'name'
							   }"></el-cascader>
			  </el-form-item>
		  </el-col>
		  <el-col :span="12">
			  <el-form-item label="用工单位经济类型编码" prop="economyCodeEmp"
							:rules="[
							  {
								required: true,
								message: '请选择',
								trigger: 'change'
							  }
		                   ]">
<!--                            <el-input v-model="inputForm.economyCode" placeholder="请填写经济类型编码"></el-input>-->
				  <el-cascader style="width: 100%" v-model="inputForm.economyCodeEmp"
							   :options="economyTreeData"
							   :placeholder="economyPlaceholder"
							   :props="{
								  value: 'id',
								  label: 'name'
							   }"></el-cascader>
			  </el-form-item>
		  </el-col>
		  <el-col :span="12">
			  <el-form-item label="用工单位企业规模编码" prop="crptSizeCodeEmp"
							:rules="[{
								required: true,
								message: '请选择',
								trigger: 'change'
							  }
		                   ]">
				  <el-select v-model="inputForm.crptSizeCodeEmp" placeholder="请选择" style="width: 100%">
				    <el-option v-for="item in $dictUtils.getDictList(
				      'CRPT_SIZE_CODE_EMP'
				    )" :key="item.value" :label="item.label" :value="item.value"></el-option>
				  </el-select>
			  </el-form-item>
		  </el-col>
		  <el-col :span="12">
			  <el-form-item label="用工单位所属地区编码" prop="zoneCodeEmp"
							:rules="[
							  {
								required: true,
								message: '请选择',
								trigger: 'change'
							  }
						  ]">
	<!--                            <el-input v-model="inputForm.zoneCode" hidden></el-input>-->
				  <el-cascader style="width: 100%" v-model="inputForm.zoneCodeEmp"
							   :options="addressTreeData"
							   :placeholder="addressPlaceholder"
							   :props="addressSelectProps"
							   ></el-cascader>
			  </el-form-item>
		  </el-col>
							  
          <el-col :span="12">
            <el-form-item label="单位编码" prop="code" :rules="[]">
              <el-input v-model="inputForm.code" placeholder="请填写单位编码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="团体编号" prop="comNum" :rules="[]">
              <el-input v-model="inputForm.comNum" placeholder="请填写团体编号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="父级单位" prop="parentId" :rules="[]">
              <el-select v-model="inputForm.parent" placeholder="请选择父级单位" clearable>
                <el-option
                  v-for="item in options"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系人" prop="contact" :rules="[]">
              <el-input v-model="inputForm.contact" placeholder="请填写联系人"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机号" prop="contactTel" :rules="[
                {validator:validator.isMobile, trigger:'change'}
            ]">
              <el-input v-model="inputForm.contactTel" placeholder="请填写手机号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位电话" prop="comTel" :rules="[
              {validator:validator.isPhone, trigger:'change'}
            ]">
              <el-input v-model="inputForm.comTel" placeholder="请填写单位电话"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="传真" prop="faksimile" :rules="[
            ]">
              <el-input v-model="inputForm.faksimile" placeholder="请填写传真"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属行业" prop="industry" :rules="[]">
              <el-select v-model="inputForm.industry" placeholder="请选择所属行业">
                <el-option
                  v-for="item in $dictUtils.getDictList('DICT_INDUSTRY')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位性质" prop="comNature" :rules="[]">
              <el-select v-model="inputForm.comNature" placeholder="请选择单位性质">
                <el-option
                  v-for="item in $dictUtils.getDictList('DICT_COM_NATURE')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位地址" prop="comAddress" :rules="[]">
              <el-input v-model="inputForm.comAddress" placeholder="请填写单位地址"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="电子邮件" prop="email" :rules="[
              {validator:validator.isEmail, trigger:'change'}
            ]">
              <el-input v-model="inputForm.email" placeholder="请填写电子邮件"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="单位简介" prop="comInfo" :rules="[]">
              <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 6 }" placeholder="请填写单位简介" v-model="inputForm.comInfo"> </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关闭</el-button>
        <el-button type="primary" v-if="method !== 'view'" @click="doSubmit()" v-noMoreClick>确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import groupInspectionService from '@/api/groupInspection/groupInspectionService'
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
      title: '',
      method: '',
      visible: false,
      loading: false,
      photoImageArra: [],
      inputForm: {
        id: '',
        name: '',
        code: '',
        contact: '',
        contactTel: '',
        comTel: '',
        comInfo: '',
        industry: '',
        comNature: '',
        comAddress: '',
        email: '',
        parentId: '',
		crptId:'',
        comNum: '',
        faksimile: '',
		zybComName: '1',
		ifSubOrg: '',
		institutionCode: '',
		ifSubOrgEmp: '',
		upperCreditCodeEmp: '',
		creditCodeEmp: '',
		indusTypeCodeEmp: '',
		economyCodeEmp: '',
		crptSizeCodeEmp: '',
		zoneCodeEmp: ''
      },
      options: [],
	  crpts: [],
      addressSelectProps: {
        value: 'id',
        label: 'name',
        lazy: true,
        lazyLoad: this.getAddressLazyLoad
      }
    }
  },
  components: {
  },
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
      this.getUnitList()
	  this.getCrptList()
      if (method === 'add') {
        this.title = `新建单位`
      } else if (method === 'edit') {
        this.title = '修改单位'
      } else if (method === 'view') {
        this.title = '查看单位'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        if (method === 'edit' || method === 'view') {
          // 修改或者查看
          this.loading = true
          groupInspectionService.queryById(id).then(({ data }) => {
            Object.assign(this.inputForm, data)
            if (data.economyCodeEmp) {
              this.inputForm.economyCodeEmp = data.economyCodeEmp.split(',')
            }
            if (data.indusTypeCodeEmp) {
              this.inputForm.indusTypeCodeEmp = data.indusTypeCodeEmp.split(',')
            }
            if (data.zoneCodeEmp) {
              this.inputForm.zoneCodeEmp = data.zoneCodeEmp.split(',')
            }
            this.loading = false
          })
        }
      })
    },
    // 获取单位
    getUnitList () {
      groupInspectionService.list({
        'size': '-1',
        'delFlag': '0'
      }).then(({ data }) => {
        // if (data && data.success) {
        this.options = data.records
        // }
      })
    },
	// 获取企业
	getCrptList () {
	  tjCrptService.list({
	    'size': '-1',
	    'delFlag': '0'
	  }).then(({ data }) => {
	    // if (data && data.success) {
	    this.crpts = data.records
	    // }
	  })
	},
    // 表单提交
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
        groupInspectionService.save({
          ...this.lodash.omit(this.inputForm, ['economyCodeEmp', 'indusTypeCodeEmp', 'zoneCodeEmp']),
          'economyCodeEmp': this.inputForm.economyCodeEmp.join(','),
          'indusTypeCodeEmp': this.inputForm.indusTypeCodeEmp.join(','),
          'zoneCodeEmp': this.inputForm.zoneCodeEmp.join(',')
        }).then(({ data }) => {
            this.loading = false
            // if (data && data.success) {
            this.visible = false
            this.$message.success('修改成功')
            this.$emit('refreshDataList')
            // }
          })
        }
      })
    }
  }
}
</script>
