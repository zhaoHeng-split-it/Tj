// 科室录入-新建小结模版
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
            <el-col :span="12">
              <el-form-item
                label="科室"
                prop="dept.deptName"
              >
                <el-input disabled v-model="inputForm.dept.deptName"></el-input>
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
            <el-col :span="24">
              <el-form-item
                label="内容"
                prop="content"
              >
                <el-input
                  type="textarea"
                  :rows="2"
                  placeholder="请输入内容"
                  v-model="inputForm.content">
                </el-input>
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
        dept: {
          id: '',
          deptName: ''
        },
        dispOrder: 0,
        content: ''
      },
      dataRules: {},
      method: ''
    }
  },
  methods: {
    init (method, id, obj) {
      this.visible = true
      this.loading = false
      this.method = method
      if (method === 'add') {
        this.title = `新建小结模板`
      } else if (method === 'edit') {
        this.title = '修改小结模板'
      } else if (method === 'view') {
        this.title = '查看小结模板'
      }
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        this.inputForm.id = id
        this.inputForm.dept.id = obj.id
        this.inputForm.dept.deptName = obj.name
        if (method === 'edit' || method === 'view') { // 修改或查看
          this.loading = true
          departmentEntryService.queryTemplate({
            id: id
          }).then(({ data }) => {
            this.inputForm = this.recover(this.inputForm, data)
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
      this.loading = true
      departmentEntryService.saveTemplate(this.inputForm).then(({ data }) => {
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
  }
}
</script>

<style>
</style>