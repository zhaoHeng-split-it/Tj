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
            <el-form-item label="票号起始号" prop="startNo"
                :rules="[
                  { required: true, message: '请填写起始号', trigger: 'blur' }
                 ]">
              <el-input v-model="inputForm.startNo" placeholder="请填写票号起始号"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="票号结束号" prop="endNo"
                :rules="[
                  { required: true, message: '请填写结束号', trigger: 'blur' }

                 ]">
              <el-input v-model="inputForm.endNo" placeholder="请填写票号结束号"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="递增值" prop="increasingValue"
                        :rules="[
                                            { required: true, message: '请填写递增值', trigger: 'blur' }

                 ]">
            <el-input v-model="inputForm.increasingValue" placeholder="请填写递增值"     ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="分配用户" prop="user.id"
                :rules="[
                          { required: true, message: '请选择分配用户', trigger: 'change' }
                    ]">
                <GridSelect
                        size="mini"
                        ref="customGridSelect"
                        title="选择用户"
                        placeholder="选择用户"
                        labelName = 'name'
                        labelValue = 'id'
                        :value = "inputForm.user.id"
                        :limit = '1'
                        @getValue='({id}) => {inputForm.user.id = id}'
                        :columns="[
                        {
                          prop: 'name',
                          label: '姓名'
                        }, {
                          prop: 'loginName',
                          label: '登录名'
                        }
                      ]"
                        :searchs="[
                        {
                          prop: 'name',
                          label: '姓名'
                        }, {
                          prop: 'loginName',
                          label: '登录名'
                        }
                      ]"
                        dataListUrl="/sys/user/list"
                        queryEntityUrl="/sys/user/queryById">
                </GridSelect>
           </el-form-item>
        </el-col>
<!--        <el-col :span="12">-->
<!--            <el-form-item label="当前发票号" prop="currentNum"-->
<!--                :rules="[-->
<!--                 ]">-->
<!--              <el-input v-model="inputForm.currentNum" placeholder="请填写当前发票号"     ></el-input>-->
<!--           </el-form-item>-->
<!--        </el-col>-->
<!--        <el-col :span="12">-->
<!--            <el-form-item label="是否可用(0不可/1可)" prop="iscanuse"-->
<!--                :rules="[-->
<!--                 ]">-->
<!--              <el-input v-model="inputForm.iscanuse" placeholder="请填写是否可用(0不可/1可)"     ></el-input>-->
<!--           </el-form-item>-->
<!--        </el-col>-->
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
  import tjInvoiceBiService from '@/api/invoice/tjInvoiceBiService'
  import GridSelect from '@/components/gridSelect/index.vue';
  export default {
    data () {
      return {
        title: '',
        method: '',
        visible: false,
        loading: false,
        inputForm: {
          id: '',
          startNo: '',
          endNo: '',
          user: {
            id: ''
          },
          increasingValue: '',
          currentNum: '',
          iscanuse: ''
        }
      }
    },
    components: {
      GridSelect
    },
    methods: {
      init (method, id) {
        this.method = method
        this.inputForm.id = id
        if (method === 'add') {
          this.title = `新建体检发票号段`
        } else if (method === 'edit') {
          this.title = '修改体检发票号段'
        } else if (method === 'view') {
          this.title = '查看体检发票号段'
        }
        this.visible = true
        this.loading = false
        this.$nextTick(() => {
          this.$refs.inputForm.resetFields()
          if (method === 'edit' || method === 'view') { // 修改或者查看
            this.loading = true
            tjInvoiceBiService.queryById(this.inputForm.id).then(({data}) => {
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
            tjInvoiceBiService.save(this.inputForm).then(({data}) => {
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

  
