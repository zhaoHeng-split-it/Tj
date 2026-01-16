<template>
  <div>
    <el-dialog
      title="更多信息"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
      append-to-body
    >
      <div>
        <el-form
          :model="inputForm"
          size="small"
          ref="inputForm1"
          v-loading="loading"
          :class="method === 'view' ? 'readonly' : ''"
          :disabled="method === 'view'"
          label-width="100px"
          :rules="dataRules"
        >
          <el-row :gutter="15">
            <el-col :span="12">
              <el-form-item
                label="日程内容"
                prop="title"
                :rules="[
                  {
                    required: true,
                    message: '日程内容不能为空',
                    trigger: 'blur'
                  }
                ]"
              >
                <el-input v-model="inputForm.title" placeholder=""></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                label="开始时间"
                prop="start"
                :rules="[
                  {
                    required: true,
                    message: '开始时间不能为空',
                    trigger: 'blur'
                  }
                ]"
              >
                <el-date-picker
                  style="width: 100%"
                  v-model="inputForm.start"
                  type="datetime"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  placeholder="选择日期时间"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                label="结束时间"
                prop="end"
                :rules="[
                  {
                    required: true,
                    message: '结束时间不能为空',
                    trigger: 'blur'
                  }
                ]"
              >
                <el-date-picker
                  style="width: 100%"
                  v-model="inputForm.end"
                  type="datetime"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  placeholder="选择日期时间"
                >
                </el-date-picker>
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
export default {
  data () {
    return {
      // 展示当前弹窗
      visible: false,
      loading: false,
      inputForm: {},
      dataRules: {},
      method: ''
    }
  },
  methods: {
    init () {
      this.$nextTick(() => {
        this.visible = true
      })
    },
    handleClose () {
      this.visible = false
    },
    doSubmit () {

    }
  }
}
</script>

<style>
</style>