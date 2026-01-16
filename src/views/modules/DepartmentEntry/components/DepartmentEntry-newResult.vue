// 科室录入-新建结果模版
<template>
  <div>
    <el-dialog
      :title="title"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
      append-to-body
    >
      <div>
        <el-form
          :model="inputForm"
          size="small"
          ref="inputForm"
          v-loading="loading"
          :class="method === 'view' ? 'readonly' : ''"
          :disabled="method === 'view'"
          label-width="100px"
          :rules="dataRules"
        >
          <el-row :gutter="15">
            <el-col :span="24">
              <el-form-item
                label="模板内容"
                prop="templateValue"
                :rules="[{ required: true, message: '模板内容不能为空', trigger: 'blur' }]"
              >
                <el-input
                  type="textarea"
                  :rows="2"
                  placeholder="请输入模板内容"
                  v-model="inputForm.templateValue">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item
                label="提示内容"
                prop="templateTsValue"
              >
                <el-input v-model="inputForm.templateTsValue" placeholder="请输入提示内容"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="15">
            <el-col :span="12">
              <el-form-item
                label="模板类型"
                prop="templateType"
              >
                <el-select
                  v-model="inputForm.templateType"
                  style="width: 100%;"
                  size="mini"
                  clearable
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in $dictUtils.getDictList('DICT_TEMPLATE_TYPE')"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                label="是否阳性"
                prop="isPositive"
              >
                <el-radio-group v-model="inputForm.isPositive">
                  <el-radio :label="1">是</el-radio>
                  <el-radio :label="0">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="15">
            <el-col :span="12">
              <el-form-item
                label="性别"
                prop="sex"
              >
                <el-select
                  v-model="inputForm.sex"
                  style="width: 100%;"
                  size="mini"
                  clearable
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in $dictUtils.getDictList('disease_gender')"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                label="显示顺序"
                prop="dispOrder"
              >
                <el-input-number style="width: 100%;" v-model="inputForm.dispOrder" :precision="0" :min="1"></el-input-number>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button
          size="small"
          type="primary"
          v-if="method != 'view'"
          @click="doSubmit()"
          v-noMoreClick
          >确定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
export default {
  data () {
    return {
      title: '',
      // 展示当前弹窗
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        itemId: '', // 项目id
        templateValue: '', // 模板内容
        templateTsValue: '', // 提示内容
        templateType: '', // 模板类型
        isPositive: 1, // 是否阳性(1是 0否)
        sex: '', // 性别
        dispOrder: 0
      },
      dataRules: {},
      method: ''
    }
  },
  methods: {
    init (method, id, itemId) {
      this.visible = true
      this.loading = false
      this.method = method
      if (method === 'add') {
        this.title = `新建结果模板`
      } else if (method === 'edit') {
        this.title = '修改结果模板'
      } else if (method === 'view') {
        this.title = '查看结果模板'
      }
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        this.inputForm.id = id
        this.inputForm.itemId = itemId
        if (method === 'edit' || method === 'view') { // 修改或查看
          this.loading = true
          departmentEntryService.queryResult({
            id: id
          }).then(({ data }) => {
            this.inputForm = this.recover(this.inputForm, data)
            this.inputForm.isPositive = this.inputForm.isPositive * 1
            console.log(this.inputForm)
            this.loading = false
          }).catch(() => {
            this.loading = false
          })
        }
      })
    },
    handleClose () {
      this.visible = false
    },
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          this.inputForm.isPositive = this.inputForm.isPositive + ''
          departmentEntryService.saveResult(this.inputForm).then(({ data }) => {
            this.$message({
              message: data,
              type: 'success'
            })
            this.$emit('refreshData')
            this.loading = false
            this.visible = false
          }).catch(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>

<style>
</style>