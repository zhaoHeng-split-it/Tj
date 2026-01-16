<template>
<div>
  <el-dialog
    title="重要异常回访"
    :close-on-click-modal="false"
    v-dialogDrag
    :visible.sync="visible">
    <el-form :model="inputForm" size="small" ref="inputForm"
             label-width="120px">
      <el-row :gutter="15">
        <el-col :span="12">
          <el-form-item prop="notify" label="被通知人">
            <el-select
              style="width: 100%;"
              clearable
              size="mini"
              v-model="inputForm.notify"
              placeholder="请选择"
            >
              <el-option
                label="本人"
                value="1"
              >
              </el-option>
              <el-option
                label="直系亲属"
                value="2"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="followUpDate" label="随访日期">
            <el-date-picker
              style="width: 100%;"
              v-model="inputForm.followUpDate"
              type="date"
              value-format="yyyy-MM-dd"
              placeholder="选择日期"
            >
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item prop="followUpText" label="随访内容">
            <el-input
              type="textarea"
              v-model="inputForm.followUpText"
              placeholder="请填写随访内容"
            ></el-input>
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
export default {
  data () {
    return {
      inputForm: {
        recordId: '',
        notify: '',
        followUpDate: '',
        followUpText: ''
      },
      visible: false,
      method: ''
    }
  },
  methods: {
    init ({record}) {
      this.visible = true
      this.inputForm.recordId = record.id
      this.$http({
        url: '/item/significant/significantAbnormalReturnVisit/getVisit',
        method: 'get',
        params: {
          recordId: this.inputForm.recordId
        }
      }).then(({data}) => {
        this.inputForm = this.recover(this.inputForm, data)
        this.inputForm.recordId = record.id
      })
    },
    doSubmit () {
      this.$refs.inputForm.validate(valid => {
        if (valid) {
          this.$http({
            url: '/item/significant/significantAbnormalReturnVisit/updateFollowInfo',
            method: 'post',
            data: {
              ...this.inputForm
            }
          }).then(({data}) => {
            console.log(data)
            this.$message.success(data)
            this.visible = false
            this.$emit('refreshDataList')
          })
        }
      })
    }
  }

}
</script>
<style scoped>

</style>