<!-- 团检单位弹窗 -->
<template>
  <div>
    <el-dialog :title="title" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form :model="inputForm" ref="inputForm" v-loading="loading" :class="method === 'view' ? 'readonly' : ''" :disabled="method === 'view'" label-width="120px">
        <el-row :gutter="15">
          <el-col :span="12">
            <el-form-item label="单位名称" prop="name" :rules="[{ required: true, message: '单位名称不能为空', trigger: 'blur' }]">
              <el-input v-model="inputForm.name" placeholder="请填写单位名称"></el-input>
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
            <el-form-item label="用人单位信用代码" prop="creditCodeEmp" :rules="[]">
              <el-input v-model="inputForm.creditCodeEmp" placeholder="请填写用人单位信用代码"></el-input>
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
        name: '',
        code: '',
        contact: '',
        contactTel: '',
        comTel: '',
        comInfo: '',
        industry: '',
        comNature: '',
        comAddress: '',
        creditCodeEmp: '',
        email: '',
        parentId: '',
        comNum: '',
        faksimile: ''
      },
      options: []
    }
  },
  components: {
  },
  methods: {
    init (method, id) {
      this.method = method
      this.inputForm.id = id
      this.getUnitList()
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
    // 表单提交
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          groupInspectionService.save(this.inputForm).then(({ data }) => {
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
