<template>
  <div>
    <el-dialog
      :title="title"
      width="60%"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible">
      <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading"
               label-width="100px">
        <el-row  :gutter="15">
          <el-col :span="8">
            <el-form-item label="年份" prop="nf"
                          :rules="[{ required: true, message: '请选择年份！', trigger: 'change' }]">
              <el-date-picker
                v-model="inputForm.nf"
								value-format = "yyyy"
                type="year"
                placeholder="选择年">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="单位" prop="comId"
                          :rules="[{ required: true, message: '请选择单位！', trigger: 'change' }]">
              <GridSelect
                ref="customGridSelect"
                title="选择单位"
                placeholder="选择单位"
                labelName = 'name'
                labelValue = 'id'
                :value = "inputForm.comId"
                size="small"
                :limit = '1'
                @getValue='getValue'
                :columns="[
                {
                  prop: 'name',
                  label: '单位名称'
                }, {
                  prop: 'code',
                  label: '单位编号'
                }
                ]"
                          :searchs="[
                  {
                    prop: 'name',
                    label: '单位名称'
                  }
                ]"
                dataListUrl="/company/company/list"
                queryEntityUrl="/company/company/queryById"
              ></GridSelect>
            </el-form-item>
          </el-col>
					<el-col :span="12">
					  <el-form-item label="体检类型" prop="tjType" :rules="[{ required: true, message: '体检类型不能为空', trigger: 'change' }]">
					    <el-select v-model="inputForm.tjType" placeholder="请选择" clearable>
					      <el-option v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')" :key="item.value" :label="item.label" :value="item.value"> </el-option>
					    </el-select>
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
import tjPackageService from '@/api/combo/tjPackageService'
import GridSelect from '@/components/gridSelect/index'
export default {
  data () {
    return {
      title: '',
      method: '',
      visible: false,
      loading: false,
      inputForm: {
        packageId: '',
        nf: '',
        comId: '',
				tjType: ''
      }
    }
  },
  components: {
    GridSelect
  },
  computed: {
  },
  methods: {
    getValue (value) {
      this.inputForm.comId = value.id
    },
    init (id) {
      this.inputForm.packageId = id
      this.title = `批量录入`
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
      })
    },
    // 表单提交
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          this.$http({
            url: '/educsdp/tjEduCsdp/batchSave',
            method: 'post',
            data: this.inputForm
          }).then(({data}) => {
            this.visible = false
            this.$message.success(data)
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