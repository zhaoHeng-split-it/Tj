<template>
  <el-dialog width="60%" title="体检人员管理" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
    <el-form v-loading="loading" size="mini" class="query-form" ref="inputForm" :model="inputForm" label-width="100px">
      <el-row :gutter="15">
        <el-col :span="8" style="height: 47px">
          <el-form-item label="单位" prop="com.id"
                        :rules="[{ required: inputForm.isPrintGuideZj !== '1', message: '单位不能为空', trigger: 'change' }]">
            <GridSelect
              :disabled="inputForm.isPrintGuideZj === '1'"
              size="mini"
              ref="customGridSelect"
              title="选择单位"
              placeholder="选择单位"
              labelName = 'name'
              labelValue = 'id'
              :value = "inputForm.com.id"
              :limit = '1'
              @getValue='conIdChange'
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
              queryEntityUrl="/company/company/queryById">
            </GridSelect>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="批次" prop="comBatch.id" :rules="[{ required: inputForm.isPrintGuideZj !== '1', message: '批次不能为空', trigger: 'change' }]">
            <el-select
              :disabled="inputForm.isPrintGuideZj === '1'"
              style="width: 100%"
              clearable
              size="mini"
              v-model="inputForm.comBatch.id"
              placeholder="请选择"
              @change="getGroupList"
            >
              <el-option
                v-for="item in batchList"
                :key="item.id"
                :label="item.batchName"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="分组" prop="comGroup.id" :rules="[{ required: inputForm.isPrintGuideZj !== '1', message: '分组不能为空', trigger: 'change' }]">
            <el-select
              :disabled="inputForm.isPrintGuideZj === '1'"
              style="width: 100%"
              clearable
              size="mini"
              v-model="inputForm.comGroup.id"
              placeholder="请选择"
            >
              <el-option
                v-for="item in groupList"
                :key="item.id"
                :label="item.groupName"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <!-- <el-col :span="8">
          <el-form-item label="是否刷新项目" prop="isPrint">
            <el-checkbox true-label="1" false-label="2" v-model="inputForm.isPrint"></el-checkbox>
            <span style="color: #909399">仅刷新未打印导检单体检项目</span>
          </el-form-item>
        </el-col> -->
        <el-col :span="8">
          <el-form-item label="转个检" prop="isPrintGuideZj">
            <el-checkbox @change="valChange" true-label="1" false-label="2" v-model="inputForm.isPrintGuideZj"></el-checkbox>
            <span style="color: #909399">将团队体检转为个人体检</span>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="visible = false">关闭</el-button>
        <el-button size="small" type="primary"  @click="doSubmit()" v-noMoreClick>确定</el-button>
      </span>
  </el-dialog>
</template>

<script>
import GridSelect from '@/components/gridSelect'
export default {
  data () {
    return {
      loading: false,
      visible: false,
      batchList: [],
      groupList: [],
      inputForm: {
        ids: '',
        com: {
          id: ''
        },
        comBatch: {
          id: ''
        },
        comGroup: {
          id: ''
        },
        isPrint: '',
        isPrintGuideZj: ''
      }
    }
  },
  components: {
    GridSelect
  },
  methods: {
    valChange (val) {
      if (val === '1') {
        this.inputForm.com.id = ''
        this.inputForm.comBatch.id = ''
        this.inputForm.comGroup.id = ''
      }
    },
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          this.$http({
            url: '/common/registration/changeCom',
            method: 'put',
            data: {
              ids: this.inputForm.ids,
              unitId: this.inputForm.com.id,
              batchId: this.inputForm.comBatch.id,
              groupId: this.inputForm.comGroup.id,
              isPrint: this.inputForm.isPrint,
              isPrintGuideZj: this.inputForm.isPrintGuideZj
            }
          }).then(({data}) => {
            this.loading = false
            this.visible = false
            this.$message.success(data)
            this.$emit('refreshDataList')
          })
        }
      })
    },
    init (ids) {
      this.inputForm.ids = ids
      this.visible = true
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
      })
    },
    conIdChange ({id}) {
      this.inputForm.com.id = id
      this.getBatchList()
    },
    getBatchList () {
      this.batchList = []
      this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.inputForm.com.id
        }
      }).then(({ data }) => {
        this.batchList = data.records
      })
    },
    getGroupList () {
      this.groupList = []
      this.inputForm.groupId = ''
      this.$http({
        url: `/company/companyGroup/list`,
        method: 'get',
        params: {
          size: -1,
          comBatchId: this.inputForm.comBatch.id
        }
      }).then(({ data }) => {
        this.groupList = data.records
      })
    }
  }
}
</script>

<style scoped>

</style>