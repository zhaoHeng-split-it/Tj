<!-- 批次登记弹窗 -->
<template>
  <div>
    <el-dialog :title="title" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form :model="inputForm" ref="inputForm" v-loading="loading" :class="method === 'view' ? 'readonly' : ''" :disabled="method === 'view'" label-width="120px">
        <el-row :gutter="15">
          <el-col :span="12">
            <el-form-item label="批次名称" prop="batchName" :rules="[{ required: true, message: '批次名称不能为空', trigger: 'blur' }]">
              <el-input v-model="inputForm.batchName" placeholder="请填写批次名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位名称" prop="comId" :rules="[{ required: true, message: '单位不能为空', trigger: 'blur' }]">
              <el-select v-model="inputForm.comId" placeholder="">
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
            <el-form-item label="第几次体检" prop="numOfTimes" :rules="[{ required: true, message: '体检次数不能为空', trigger: 'blur' }]">
              <el-input v-model="inputForm.numOfTimes" placeholder="请填写体检次数"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="健康顾问" prop="recommender" :rules="[]">
              <el-input v-model="inputForm.recommender" placeholder="请填写联系人"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="体检日期" prop="date" :rules="[]">
              <el-date-picker
                v-model="inputForm.date"
                type="datetimerange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd HH:mm:ss"
                :default-time="['07:00:00', '17:00:00']">
              </el-date-picker>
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
import _ from 'lodash'
import batchRegistrationService from '@/api/groupInspection/batchRegistrationService'
import groupInspectionService from '@/api/groupInspection/groupInspectionService'
export default {
  data () {
    return {
      title: '',
      method: '',
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        batchName: '',
        comId: '',
        numOfTimes: '',
        recommender: '',
        date: []
      },
      options: []
    }
  },
  components: {
  },
  methods: {
    init (method, id, comId) {
      this.method = method
      this.inputForm.id = id
      this.inputForm.comId = comId
      this.getUnitList()
      if (method === 'add') {
        this.title = `新建批次`
      } else if (method === 'edit') {
        this.title = '修改批次'
      } else if (method === 'view') {
        this.title = '查看批次'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        if (method === 'edit' || method === 'view') {
          // 修改或者查看
          this.loading = true
          batchRegistrationService.queryById(id).then(({ data }) => {
            this.inputForm = this.recover(this.inputForm, data)
            this.inputForm.date = [data.checkBeginDate || '', data.checkEndDate || '']
            this.loading = false
          })
        }
      })
    },
    // 获取单位
    getUnitList () {
      groupInspectionService.list({
        'size': '-1',
        'delFlag': '0',
        'zybComName': '1'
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
          batchRegistrationService.save({
            'checkBeginDate': this.inputForm.date[0] || '',
            'checkEndDate': this.inputForm.date[1] || '',
            ...(_.omit(this.inputForm, 'date'))
          }).then(({ data }) => {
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
