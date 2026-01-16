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
            <el-form-item label="体检编号" prop="recordId"
                :rules="[
                 ]">
              <el-input v-model="inputForm.recordId" placeholder="请填写体检编号"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="短信发送内容" prop="smsSendContent"
                :rules="[
                 ]">
              <el-input v-model="inputForm.smsSendContent" placeholder="请填写短信发送内容"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="手机号码" prop="mobile"
                :rules="[
                 ]">
              <el-input v-model="inputForm.mobile" placeholder="请填写手机号码"     ></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="发送状态(0失败  1成功)" prop="sendState"
                :rules="[
                 ]">
                <el-select v-model="inputForm.sendState" placeholder="请选择"  style="width: 100%;">
                          <el-option
                            v-for="item in $dictUtils.getDictList('sms_send_status')"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                          </el-option>
                      </el-select>
           </el-form-item>
        </el-col>
        <el-col :span="12" style="height: 50px">
          <el-form-item label="发送人" prop="sendMan.id" :rules="[]">
            <GridSelect
                title="选择发送人"
                labelName="workerName"
                labelValue="id"
                :value="inputForm.sendMan.id"
                :limit="1"
                @getValue="
              (value) => {
                inputForm.sendMan.id = value;
              }
            "
                :columns="[
              {
                prop: 'workerName',
                label: '职工姓名'
              },
              {
                prop: 'dept.deptName',
                label: '所属科室'
              },
              {
                prop: 'sex',
                label: '职工性别',
                dictName: 'sex'
              }
            ]"
                :searchs="[
              {
                prop: 'workerName',
                label: '职工姓名'
              }
            ]"
                dataListUrl="/staffmanagement/tjWorkers/list"
                queryEntityUrl="/staffmanagement/tjWorkers/queryById"
            >
            </GridSelect>
          </el-form-item>
        </el-col>
        <el-col :span="12">
            <el-form-item label="接收人" prop="receiveMan"
                :rules="[
                 ]">
              <el-input v-model="inputForm.receiveMan" placeholder="请填写接收人"     ></el-input>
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
  import GridSelect from '@/components/gridSelect'
  import smsSendService from '@/api/smssend/smsSendService'
  export default {
    data () {
      return {
        title: '',
        method: '',
        visible: false,
        loading: false,
        inputForm: {
          id: '',
          recordId: '',
          smsSendContent: '',
          mobile: '',
          sendState: '',
          sendMan: {
            id: ''
          },
          receiveMan: ''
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
          this.title = `新建体检短信发送记录`
        } else if (method === 'edit') {
          this.title = '修改体检短信发送记录'
        } else if (method === 'view') {
          this.title = '查看体检短信发送记录'
        }
        this.visible = true
        this.loading = false
        this.$nextTick(() => {
          this.$refs.inputForm.resetFields()
          if (method === 'edit' || method === 'view') { // 修改或者查看
            this.loading = true
            smsSendService.queryById(this.inputForm.id).then(({data}) => {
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
            smsSendService.save(this.inputForm).then(({data}) => {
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

  
