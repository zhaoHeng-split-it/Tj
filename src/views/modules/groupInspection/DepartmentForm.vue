<!-- 部门弹窗 -->
<template>
  <div>
    <el-dialog :title="title" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form :model="inputForm" ref="inputForm" v-loading="loading" :class="method === 'view' ? 'readonly' : ''" :disabled="method === 'view'" label-width="120px">
        <el-row :gutter="15">
          <el-col :span="12">
            <el-form-item label="部门名称" prop="deptName" :rules="[{ required: true, message: '部门名称不能为空', trigger: 'blur' }]">
              <el-input v-model="inputForm.deptName" placeholder="请填写部门名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="显示顺序" prop="dispOrder" :rules="[]">
              <el-input-number controls-position="right" v-model="inputForm.dispOrder" :min="1" :max="999"></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" v-if="method !== 'view'" @click="doSubmit()" v-noMoreClick>确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import departmentService from '@/api/groupInspection/departmentService'
export default {
  data () {
    return {
      title: '',
      method: '',
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        deptName: '',
        comId: '',
        dispOrder: ''
      }
    }
  },
  components: {
  },
  methods: {
    init (method, id, comId) {
      this.method = method
      this.inputForm.id = id
      this.inputForm.comId = comId
      if (method === 'add') {
        this.title = `新建部门`
      } else if (method === 'edit') {
        this.title = '修改部门'
      } else if (method === 'view') {
        this.title = '查看部门'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        if (method === 'edit' || method === 'view') {
          // 修改或者查看
          this.loading = true
          departmentService.queryById(id).then(({ data }) => {
            this.inputForm = this.recover(this.inputForm, data)
            this.loading = false
          })
        }
      })
    },
    // 表单提交
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          departmentService.save(this.inputForm).then(({ data }) => {
            this.loading = false
            // if (data && data.success) {
            this.visible = false
            this.$message.success(data)
            this.$emit('refreshDataList')
            // }
          })
        }
      })
    }
  }
}
</script>
