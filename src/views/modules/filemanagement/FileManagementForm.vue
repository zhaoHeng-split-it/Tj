<template>
<div>
  <el-dialog
    :title="title"
    :close-on-click-modal="false"
     v-dialogDrag
    :visible.sync="visible">
    <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading" :class="method==='view'?'readonly':''"  :disabled="method==='view'"
             label-width="120px">
      <el-row  :gutter="15">
        <el-col :span="12">
            <el-form-item label="表名" prop="tableName"
                :rules="[
                 ]">
              <el-input v-model="inputForm.tableName" placeholder="请填写表名"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="24">
            <el-form-item label="文件路径" prop="filePath"
                :rules="[
                  {required: true, message:'文件路径不能为空', trigger:'blur'}
                 ]">
          <file-upload v-model="inputForm.filePath" :limit="3" tip="最多上传3个文件,单个文件不要超过10M"></file-upload>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="上传次数" prop="number"
                :rules="[
                 ]">
              <el-input v-model="inputForm.number" placeholder="请填写上传次数"     ></el-input>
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
  import fileManagementService from '@/api/filemanagement/fileManagementService'
  export default {
    data () {
      return {
        title: '',
        method: '',
        visible: false,
        loading: false,
        inputForm: {
          id: '',
          tableName: '',
          filePath: '',
          number: ''
        }
      }
    },
    components: {
    },
    methods: {
      init (method, id) {
        this.method = method
        this.inputForm.id = id
        if (method === 'add') {
          this.title = `新建文件管理`
        } else if (method === 'edit') {
          this.title = '修改文件管理'
        } else if (method === 'view') {
          this.title = '查看文件管理'
        }
        this.visible = true
        this.loading = false
        this.$nextTick(() => {
          this.$refs.inputForm.resetFields()
          if (method === 'edit' || method === 'view') { // 修改或者查看
            this.loading = true
            fileManagementService.queryById(this.inputForm.id).then(({data}) => {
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
            fileManagementService.save(this.inputForm).then(({data}) => {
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

  
