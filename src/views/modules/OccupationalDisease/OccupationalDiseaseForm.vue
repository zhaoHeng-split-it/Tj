<template>
<div>
  <el-dialog
    :title="title"
    :close-on-click-modal="false"
    v-dialogDrag
    width="1200px"
    :visible.sync="visible">
    <el-form :model="baseInfo" size="small" ref="baseInfo" v-loading="loading" :class="method==='view'?'readonly':''"  disabled
             label-width="120px">
      <el-divider style="color: #1890FF;" content-position="left">
        <el-button type="primary" size="medium">基本信息</el-button>
      </el-divider>
      <el-row  :gutter="15">
        <el-col :span="8">
            <el-form-item label="姓名" prop="archive.realName"
                :rules="[
                 ]">
              <el-input v-model="baseInfo.archive.realName" placeholder=""></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="8">
            <el-form-item label="性别" prop="archive.sex"
                :rules="[
                 ]">
              <el-input v-model="baseInfo.archive.sex" placeholder=""></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="8">
            <el-form-item label="年龄" prop="age"
                :rules="[
                 ]">
              <el-input v-model="baseInfo.age" placeholder=""></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="8">
            <el-form-item label="出生日期" prop="archive.birthDay"
                :rules="[
                 ]">
              <el-input v-model="baseInfo.archive.birthDay" placeholder=""></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="8">
            <el-form-item label="联系电话" prop="archive.contactTel"
                :rules="[
                 ]">
              <el-input v-model="baseInfo.archive.contactTel" placeholder=""></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="8">
            <el-form-item label="联系地址" prop="archive.contactAddress"
                :rules="[
                 ]">
              <el-input v-model="baseInfo.archive.contactAddress" placeholder=""></el-input>
           </el-form-item>
        </el-col>
        <el-col :span="8">
            <el-form-item label="体检号" prop="id"
                :rules="[
                 ]">
              <el-input v-model="baseInfo.id" placeholder=""></el-input>
           </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading" :class="method==='view'?'readonly':''" :disabled="method==='view'"
             label-width="120px">
      <el-row :gutter="15" v-for="(item, index) in inputForm.tagList" :key="item.id">
        <!-- 分割线 -->
        <el-divider style="color: #1890FF;" v-if="item.tagType === '0'" content-position="left">
          <el-button type="primary" size="medium">{{item.tagValue}}</el-button>
        </el-divider>
        <el-col :span="val.tagType === '3' || val.tagType === '4' ? 24 : 8" v-for="(val, is) in item.tjZybTagDTOS" :key="val.id">
          <!-- 输入框 -->
          <el-form-item v-if="val.tagType === '1' || val.tagType === '8'" :label="val.tagValue" :prop="'tagList.' + index + '.tjZybTagDTOS.' + is + '.valName'"
            :rules="val.tagCheck === 3 ? [{ required: true, message: '字段不能为空', trigger: 'change' }] : []">
            <el-input v-model="val.valName" :placeholder="'请填写' + val.tagValue"></el-input>
          </el-form-item>
          <!-- 日期 -->
          <el-form-item v-else-if="val.tagType === '6'" :label="val.tagValue" :prop="'tagList.' + index + '.tjZybTagDTOS.' + is + '.valName'"
              :rules="val.tagCheck === 3 ? [{ required: true, message: '字段不能为空', trigger: 'change' }] : []">
               <el-date-picker
                  style="width: 100%;"
                  v-model="val.valName"
                  type="date"
                  value-format="yyyy-MM-dd"
                  placeholder="选择日期">
               </el-date-picker>
          </el-form-item>
          <!-- 单选 -->
          <el-form-item v-else-if="val.tagType === '3'" :label="val.tagValue" :prop="'tagList.' + index + '.tjZybTagDTOS.' + is + '.valName'"
              :rules="val.tagCheck === 3 ? [{ required: true, message: '字段不能为空', trigger: 'change' }] : []">
              <el-radio-group v-model="val.valName">
                <el-radio
                  v-for="vm in val.tagHtml"
                  :label="vm.value"
                  :key="vm.value"
                  >{{ vm.label }}</el-radio
                >
              </el-radio-group>
          </el-form-item>
          <!-- 多选框 -->
          <el-form-item v-else-if="val.tagType === '4'" :label="val.tagValue" :prop="'tagList.' + index + '.tjZybTagDTOS.' + is + '.valName'"
            :rules="val.tagCheck === 3 ? [{ required: true, message: '字段不能为空', trigger: 'change' }] : []">
            <el-checkbox-group v-model="val.valName">
              <el-checkbox
                v-for="vm in val.tagHtml"
                :label="vm.label"
                :key="vm.value"
                >{{ vm.label }}</el-checkbox
              >
            </el-checkbox-group>
          </el-form-item>
          <!-- 下拉框 -->
          <el-form-item v-else-if="val.tagType === '5'" :label="val.tagValue" :prop="'tagList.' + index + '.tjZybTagDTOS.' + is + '.valName'"
            :rules="val.tagCheck === 3 ? [{ required: true, message: '字段不能为空', trigger: 'change' }] : []">
            <el-select v-model="val.valName" placeholder="请选择" style="width: 100%;">
              <el-option
                v-for="vm in val.tagHtml"
                :key="vm.value"
                :label="vm.label"
                :value="vm.value">
              </el-option>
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
  import occupationalDiseaseService from '@/api/occupationalDisease/occupationalDiseaseService'
  export default {
    data () {
      return {
        title: '',
        method: '',
        visible: false,
        loading: false,
        null: null,
        baseInfo: {
          id: '',
          archive: {
            realName: '',
            sex: '',
            birthday: '',
            idCard: '',
            contactTel: '',
            contactAddress: ''
          },
          age: ''
        },
        inputForm: {
          id: '',
          tagList: [],
          recordDTOS: [] // 传给后端的参数
        }
      }
    },
    components: {
    },
    methods: {
      init (method, id, status) {
        this.method = method
        this.inputForm.id = id
        if (method === 'add') {
          this.title = `新建职业病管理`
        } else if (method === 'edit') {
          this.title = '修改职业病管理'
        } else if (method === 'view') {
          this.title = '查看职业病管理'
        }
        this.visible = true
        this.loading = false
        this.$nextTick(() => {
          this.$refs.inputForm.resetFields()
          this.$refs.baseInfo.resetFields()
          if (method === 'edit' || method === 'view') { // 修改或者查看
            this.loading = true
            // 获取基本信息
            occupationalDiseaseService.queryInfo({
              id: id
            }).then(({data}) => {
              this.baseInfo = this.recover(this.baseInfo, data)
              this.loading = false
            })
            if (status === '0') { // 新增
              this.loading = true
              // 获取动态信息
              occupationalDiseaseService.getTagList({
                tagPartition: 1
              }).then(({data}) => {
                this.inputForm.tagList = data
                this.inputForm.tagList.map(item => {
                  item.tjZybTagDTOS.map((val) => {
                    // 添加valName，作为各组件绑定的值
                    // this.$set(对象，'添加新的响应式属性', '新属性的属性值')
                    if (val.tagType === '4') { // 多选
                      this.$set(val, 'valName', [])
                    } else {
                      this.$set(val, 'valName', '')
                    }
                    // 字典列数据处理 --- 字符串转数组，再变为{value: arr2[0], label: arr2[1]}
                    if (val.tagHtml !== '') {
                      var arr1 = val.tagHtml.split(',')
                      var result = []
                      arr1.map((val) => {
                        var arr2 = val.split('|')
                        var obj = {value: arr2[0], label: arr2[1]}
                        result.push(obj)
                      })
                      val.tagHtml = result
                    }
                    // 处理有标记的题目选项对应的值 12345---54321
                    if (val.tagValue.substr(-1) === '*') {
                      val.tagHtml.map((km) => {
                        km.value = 6 - km.value + ''
                      })
                    }
                  })
                })
                this.loading = false
              })
            } else if (status === '1') { // 查看
              this.loading = true
              occupationalDiseaseService.getRecord({
                recordId: this.inputForm.id,
                tagPartition: 1
              }).then(({data}) => {
                this.inputForm.tagList = data
                this.inputForm.tagList.map(item => {
                  item.tjZybTagDTOS.map((val) => {
                    // 字典列数据处理 --- 字符串转数组，再变为{value: arr2[0], label: arr2[1]}
                    if (val.tagHtml !== '') {
                      var arr1 = val.tagHtml.split(',')
                      var result = []
                      arr1.map((val) => {
                        var arr2 = val.split('|')
                        var obj = {value: arr2[0], label: arr2[1]}
                        result.push(obj)
                      })
                      val.tagHtml = result
                    }
                    // 处理有标记的题目选项对应的值 12345---54321
                    if (val.tagValue.substr(-1) === '*') {
                      val.tagHtml.map((km) => {
                        km.value = 6 - km.value + ''
                      })
                    }
                    // 字符串转数组
                    if (val.tagType === '4') {
                      val.valName = val.valName.split(',')
                    }
                  })
                })
                this.loading = false
              })
            }
          }
        })
      },
      // 表单提交
      doSubmit () {
        this.$refs['inputForm'].validate((valid) => {
          if (valid) {
            this.loading = true
            // 保存传参数据处理
            this.inputForm.recordDTOS = []
            this.inputForm.tagList.map((item) => {
              item.tjZybTagDTOS.map((vm) => {
                // tagValue只能接收字符串，多选框为数组  数组转字符串
                if (vm.valName instanceof Array) {
                  vm.valName = vm.valName.join(',')
                }
                this.inputForm.recordDTOS.push({
                  tagId: vm.tagId,
                  tagValue: vm.valName
                })
              })
            })
            occupationalDiseaseService.saveRecord({
              recordId: this.inputForm.id,
              recordDTOS: this.inputForm.recordDTOS
              // ...this.lodash.omit(this.inputForm, 'tagList')
            }).then(({data}) => {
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

  
