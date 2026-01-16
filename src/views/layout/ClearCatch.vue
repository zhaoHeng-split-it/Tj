<template>
  <el-dialog
    title="清除缓存"
    :visible.sync="visible"
    v-dialogDrag
    :append-to-body="true"
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="120px"
      @submit.native.prevent
    >
      <el-form-item label="缓存字段" prop="cacheName" :rules="[
        { required: true, message: '请选择被清除的缓存字段', trigger: 'blur'}
      ]">
        <el-checkbox-group v-model="dataForm.cacheName">
            <el-checkbox v-for="item in $dictUtils.getDictList('REDIS_CACHE_NAME_DICT')" :key="item.id" :label="item.value">{{ item.label }}</el-checkbox>
        </el-checkbox-group>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button
        size="small"
        @click="visible = false"
        icon="el-icon-circle-close"
        >关闭</el-button
      >
      <el-button size="small" type="primary" @click="dataFormSubmit()"
        >确定</el-button
      >
    </span>
  </el-dialog>
</template>

<script>
import { clearLoginInfo } from '@/utils'
export default {
  data () {
    return {
      visible: false,
      dataForm: {
        cacheName: []
      },
      dataRule: {
        cacheName: [
          { required: true, message: '原密码不能为空', trigger: 'blur' }
        ]
      }
    }
  },
  computed: {
  },
  methods: {
    // 初始化
    init () {
      this.visible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].resetFields()
      })
    },
    // 表单提交
    dataFormSubmit () {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.$http({
            url: '/common/common/cache/clean',
            method: 'post',
            params: {
              cacheName: this.dataForm.cacheName.join(',')
            }
          }).then(({ data }) => {
            this.$message({
              message: '缓存清除成功, 请重新登录!',
              type: 'success',
              duration: 1500
            })
            this.visible = false
            this.$nextTick(() => {
              this.mainTabs = []
              clearLoginInfo()
              this.$router.replace({ name: 'login' })
            })
          })
        }
      })
    }
  }
}
</script>

