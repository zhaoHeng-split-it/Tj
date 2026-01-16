<template>
  <div>
    <el-dialog
      :title="title"
      :close-on-click-modal="false"
      v-dialogDrag
      width="1200px"
      :visible.sync="visible">
      <el-form style="position: relative;" :model="inputForm" size="small" ref="inputForm" v-loading="loading" :class="method==='view'?'readonly':''"  :disabled="method==='view'"
               label-width="200px">
        <el-row :gutter="15" v-for="(item, index) in inputForm.tagList" :key="item.id">
          <!-- 分割线 -->
          <el-divider style="color: #1890FF;" v-if="item.tagType === '0'" content-position="left">
            <el-button :id="'anchor' + index" type="primary" size="medium">{{item.tagValue}}</el-button>
          </el-divider>
          <el-col :span="val.tagType === '3' || val.tagType === '4' ? 24 : 10" v-for="(val, is) in item.tjZybTagDTOS" :key="val.id">
            <!-- 输入框 -->
            <el-form-item v-if="val.tagType === '1'" :label="val.tagValue" :prop="'tagList.' + index + '.tjZybTagDTOS.' + is + '.valName'"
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
          </el-col>
        </el-row>
        <!-- 导航栏 -->
        <div class="navigation_bar">
          <!-- <div class="barItem" v-if="method != 'view'" @click="doSubmit()" v-noMoreClick style="background: #1ED49D;">提交</div> -->
          <div class="barItem" @click="goAnchor('#anchor' + index, index)" :style="curIndex === index ? 'background: #909399' : 'background: #409EFF'" v-for="(item, index) in inputForm.tagList" :key="index">{{item.tagValue}}</div>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button size="small" type="primary" v-if="method != 'view'" @click="doSubmit()" v-noMoreClick>确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import chineseMedicineConstitutionService from '@/api/chineseMedicineConstitution/chineseMedicineConstitutionService'
  export default {
    data () {
      return {
        title: '',
        method: '',
        visible: false,
        loading: false,
        null: null,
        curIndex: -1,
        inputForm: {
          id: '',
          tagList: [],
          zybRecordDTOS: [] // 传给后端的参数
        }
      }
    },
    components: {
    },
    methods: {
      init (method, id) {
        this.method = method
        this.inputForm.id = id
        if (method === 'add') {
          this.title = `新建中医体质辨识`
        } else if (method === 'edit') {
          this.title = '修改中医体质辨识'
        } else if (method === 'view') {
          this.title = '查看中医体质辨识'
        }
        this.visible = true
        this.loading = false
        this.$nextTick(() => {
          this.$refs.inputForm.resetFields()
          if (method === 'edit' || method === 'view') { // 修改或者查看
            this.loading = true
            chineseMedicineConstitutionService.getRecord({
              recordId: this.inputForm.id,
              tagPartition: 2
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
          } else if (method === 'add') {
            this.loading = true
            chineseMedicineConstitutionService.getTagList({
              tagPartition: 2
            }).then(({data}) => {
              this.inputForm.tagList = data
              this.inputForm.tagList.map(item => {
                item.tjZybTagDTOS.map((val) => {
                  // 添加valName，作为各组件绑定的值
                  // this.$set(对象，'添加新的响应式属性', '新属性的属性值')
                  if (val.tagType === '4') {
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
          }
        })
      },
      // 表单提交
      doSubmit () {
        this.$refs['inputForm'].validate((valid) => {
          if (valid) {
            this.loading = true
            // 保存传参数据处理
            this.inputForm.zybRecordDTOS = []
            this.inputForm.tagList.map((item) => {
              item.tjZybTagDTOS.map((vm) => {
                // tagValue只能接收字符串，多选框为数组  数组转字符串
                if (vm.valName instanceof Array) {
                  vm.valName = vm.valName.join(',')
                }
                this.inputForm.zybRecordDTOS.push({
                  tagId: vm.tagId,
                  tagValue: vm.valName
                })
              })
            })
            chineseMedicineConstitutionService.save({
              ...this.lodash.omit(this.inputForm, 'tagList')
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
      },
      // 滚动到点击的相应位置（锚点）
      goAnchor (selector, index) {
        this.curIndex = index
        document.querySelector(selector).scrollIntoView({
          behavior: 'smooth'
        })
      }
    }
  }
</script>
<style lang="scss" scoped>
  ::v-deep .el-form-item__label {
    font-weight: 600;
  }
  .navigation_bar {
    position: fixed;
    bottom: 60px;
    right: 30px;
    .barItem {
      font-size: 12px;
      text-align: center;
      padding: 6px 12px;
      color: #ffffff;
      margin-bottom: 6px;
      cursor: pointer;
    }
  }
</style>

  
