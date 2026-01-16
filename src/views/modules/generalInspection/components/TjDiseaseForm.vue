<template>
  <div>
    <el-dialog
      :title="title"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
      width="1000px"
    >
      <el-form
        :model="inputForm"
        size="small"
        ref="inputForm"
        v-loading="loading"
        :class="method === 'view' ? 'readonly' : ''"
        :disabled="method === 'view'"
        label-width="110px"
        class="TjDiseaseForm"
      >
        <el-row :gutter="15">
          <el-col :span="12">
            <el-form-item
              label="疾病名称"
              prop="diseaseName"
              :rules="[
                { required: true, message: '疾病名称不能为空', trigger: 'blur' }
              ]"
            >
              <el-input
                v-model="inputForm.diseaseName"
                placeholder="请填写疾病名称"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="拼音"
              prop="singleCode"
              :rules="[]"
            >
              <el-input
                v-model="inputForm.singleCode"
                placeholder="请填写拼音"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="疾病标识" prop="diseaseIdent" :rules="[]">
              <el-input
                v-model="inputForm.diseaseIdent"
                placeholder="请填写疾病疾病标识"
              ></el-input>
<!--              <el-select-->
<!--                v-model="inputForm.diseaseIdent"-->
<!--                placeholder="请选择"-->
<!--                style="width: 100%"-->
<!--              >-->
<!--                <el-option-->
<!--                  v-for="item in $dictUtils.getDictList('sex')"-->
<!--                  :key="item.value"-->
<!--                  :label="item.label"-->
<!--                  :value="item.value"-->
<!--                >-->
<!--                </el-option>-->
<!--              </el-select>-->
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="重大疾病" prop="isMajorDisease" :rules="[]">
              <el-radio-group v-model="inputForm.isMajorDisease">
                <el-radio
                  v-for="item in $dictUtils.getDictList('yes_no')"
                  :label="item.value"
                  :key="item.value"
                  >{{ item.label }}</el-radio
                >
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="慢性病" prop="isSlowDisease" :rules="[]">
              <el-radio-group v-model="inputForm.isSlowDisease">
                <el-radio
                  v-for="item in $dictUtils.getDictList('yes_no')"
                  :label="item.value"
                  :key="item.value"
                  >{{ item.label }}</el-radio
                >
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="15">
          <el-col :span="8">
            <el-form-item label="疾病性别" prop="sex" :rules="[]">
              <el-select
                v-model="inputForm.sex"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList('disease_gender')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="疾病部位" prop="diseasePlace" :rules="[]">
              <el-select
                v-model="inputForm.diseasePlace"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in $dictUtils.getDictList('disease_location')"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="显示顺序"
              prop="dispOrder"
              :rules="[{ validator: validator.isNumber, trigger: 'change' }]"
            >
              <el-input
                v-model="inputForm.dispOrder"
                placeholder="请填写显示顺序"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="所属科室" prop="deptIds" :rules="[
                {
                  required: true,
                  message: '所属科室不能为空',
                  trigger: 'blur'
                }
            ]">
              <el-transfer
                filterable
                filter-placeholder="请输入科室名称"
                :titles="['科室名称', '已选择']"
                v-model="inputForm.deptIds"
                :data="setDepItemList"
              ></el-transfer>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="关键字" prop="diseaseKey" :rules="[]">
              <el-input
                type="textarea"
                v-model="inputForm.diseaseKey"
                placeholder="请填写关键字"
              ></el-input>
              <div class="help-block">多个关键字用英文叹号“!”隔开</div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="科普知识" prop="diseaseCyclopedia" :rules="[]">
              <el-input
                type="textarea"
                v-model="inputForm.diseaseCyclopedia"
                placeholder="请填写科普知识"
              ></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="建议内容" prop="suggestContent" :rules="[]">
              <el-input
                type="textarea"
                v-model="inputForm.suggestContent"
                placeholder="请填写建议内容"
              ></el-input>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="8">
            <el-form-item label="拼音简码" prop="singleCode.id"
                :rules="[
                 ]">
          <GridSelect
            title="选择拼音简码"
            labelName = 'deptName'
            labelValue = 'id'
            :value = "inputForm.singleCode.id"
            :limit="1"
            @getValue='(value) => {inputForm.singleCode.id=value}'
            :columns="[
            {
              prop: 'id',
              label: '科室编号'
            }
            ]"
            :searchs="[
            {
              prop: 'deptName',
              label: '科室名称'
            }
            ]"
            dataListUrl="/departmentmanagement/tjDept/list"
            queryEntityUrl="/departmentmanagement/tjDept/queryById">
          </GridSelect>
           </el-form-item>
        </el-col> -->
        </el-row>
      </el-form>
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
import GridSelect from '@/components/gridSelect'
import tjDiseaseService from '@/api/diesease/tjDiseaseService'

export default {
  data () {
    return {
      title: '',
      method: '',
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        diseaseName: '',
        sex: 'NR',
        singleCode: '',
        diseaseCyclopedia: '',
        // singleCode: {
        //   id: ''
        // },
        dispOrder: '',
        suggestContent: '',
        diseaseKey: '',
        isMajorDisease: '0',
        isSlowDisease: '0',
        diseaseIdent: '',
        diseasePlace: '',
        deptIds: []
      },
      depItemList: []
    }
  },
  components: {
    GridSelect
  },
  computed: {
    setDepItemList () {
      var arr = []
      this.depItemList.forEach(item => {
        arr.push({
          label: item.deptName,
          key: item.id
        })
      })
      return arr
    }
  },
  methods: {
    async init (method, id) {
      this.method = method
      this.inputForm.id = id
      if (method === 'add') {
        this.title = `新建疾病管理`
      } else if (method === 'edit') {
        this.title = '修改疾病管理'
      } else if (method === 'view') {
        this.title = '查看疾病管理'
      }
      this.visible = true
      this.loading = false
      await this.getDepItemList()
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        if (method === 'edit' || method === 'view') { // 修改或者查看
          this.loading = true
          tjDiseaseService.queryById(this.inputForm.id).then(({ data }) => {
            let dataDept = []
            data.deptRelDiseaseDTOList.forEach(item => {
              dataDept.push(item.dept.id)
            })
            data.deptIds = dataDept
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
          let deptIds = []
          this.inputForm.deptIds.forEach(item => {
            deptIds.push({
              dept: {id: item}
            })
          })
          tjDiseaseService.save(this.inputForm).then(({ data }) => {
            this.visible = false
            this.$message.success(data)
            this.$emit('refreshDataList')
            this.loading = false
          }).catch(() => {
            this.loading = false
          })
        }
      })
    },
    // 请求科室列表
    async getDepItemList () {
      let { data } = await tjDiseaseService.deptList({
        'size': -1
      })
      this.depItemList = data.records
    }
  }
}
</script>
<style lang="scss">
.TjDiseaseForm {
  .el-transfer-panel .el-transfer-panel__header {
    padding-left: 0px;
  }
  .el-checkbox {
    margin-left: 10px !important;
  }
}
</style>


