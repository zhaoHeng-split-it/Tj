<template>
  <el-drawer
    :visible.sync="visible"
    size="60%"
    :withHeader="false"
    :modal="isModal"
    class="el-drawer-self"
    :before-close="handleBeforeClose"
    :destroy-on-close="true"
    append-to-body
  >
    <div class="height-100 width-100">
      <div class="question">
        <div class="question-title">体检问卷</div>
        <!-- <div class="question-info flex justify-around">
          <div>姓名：</div>
          <div>性别：</div>
          <div>年龄：</div>
          <div>体检编号：</div>
        </div> -->
        <div class="question-content">
          <table>
            <tr>
              <th width="10%">序号</th>
              <th width="20%">问题类别</th>
              <th width="20%">问题</th>
              <th width="50%">答案填写区或选项</th>
            </tr>
          </table>
          <div class="question-table readonly">
            <table style="border-top-width: 0">
              <template v-for="(item, index) in templateList">
                <tr v-for="(q1, i1) in item.content" :key="index + q1.code">
                  <td
                    width="10%"
                    class="text-center"
                    v-if="item.content.length > 0 && i1 == 0"
                    :rowspan="item.content.length"
                  >
                    {{ index + 1 }}
                  </td>
                  <td
                    width="20%"
                    v-if="item.content.length > 0 && i1 == 0"
                    :rowspan="item.content.length"
                  >
                    {{ item.name }}
                  </td>
                  <td width="20%">{{ i1 + 1 }}. {{ q1.name }}</td>
                  <td width="50%">
                    <div v-if="q1.type == 1">
                      <el-radio-group v-model="q1.value">
                        <el-radio
                          :disabled="method == 'view'"
                          v-for="(q2, i2) in q1.content"
                          :label="q2.code"
                          :key="q2.code + i2"
                          >{{ q2.name }}</el-radio
                        >
                      </el-radio-group>
                    </div>
                    <div v-else-if="q1.type == 2">
                      <el-checkbox-group v-model="q1.value">
                        <el-checkbox
                          :disabled="method == 'view'"
                          v-for="(q2, i2) in q1.content"
                          :label="q2.code"
                          :key="q2.code + i2"
                          >{{ q2.name }}</el-checkbox
                        >
                      </el-checkbox-group>
                    </div>
                  </td>
                </tr>
              </template>
            </table>
          </div>
        </div>
      </div>
      <div class="question-footer flex align-center justify-center">
        <el-button
          style="width: 100px; padding: 10px 0"
          class="text-center"
          plain
          size="small"
          @click="handleClose()"
          >关闭</el-button
        >
        <el-button
          v-if="method && method != 'view'"
          style="width: 100px; padding: 10px 0"
          class="text-center"
          type="primary"
          size="small"
          @click="handleAssociation()"
          >智能推荐</el-button
        >
        <el-button
          v-if="method && method != 'view'"
          style="width: 100px; padding: 10px 0"
          class="text-center"
          type="primary"
          size="small"
          @click="doSubmit()"
          >保存</el-button
        >
        <div v-show="step == 0">
          <el-button
            v-if="method && method == 'view'"
            style="width: 100px; padding: 10px 0"
            class="text-center"
            type="primary"
            size="small"
            @click="method = 'edit'"
            >修改</el-button
          >
        </div>
      </div>
    </div>
  </el-drawer>
</template>

<script>
import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'

export default {
  data () {
    return {
      // 问卷相关
      visible: false,
      isModal: false,
      templateList: [],
      sex: '',
      age: '',
      saveConent: '', // 之前保存的数据
      method: ''
    }
  },
  props: {
    step: {
      type: String,
      default: '0'
    }
  },
  methods: {
    init (inputForm, method, val = '') {
      this.sex = inputForm.sex
      this.age = inputForm.age
      this.method = method
      this.$nextTick(() => {
        this.visible = true
        this.saveConent = val
        this.getData()
      })
    },
    getData () {
      IndividualRegistrationService.getQuestTemplate().then(({ data }) => {
        let saveConent = this.saveConent ? JSON.parse(this.saveConent) : []
        for (let index = 0; index < data.length; index++) {
          const element = data[index]
          for (let i = 0; i < element.content.length; i++) {
            const q1 = element.content[i]
            if (q1.type === '1') {
              q1.value = saveConent.length > 0 ? saveConent[index].content[i].content : ''
            } else if (q1.type === '2') {
              q1.value = saveConent.length > 0 ? saveConent[index].content[i].content.split(',') : []
            }
          }
        }
        this.templateList = data
      }).catch(() => {

      })
    },
    // 点击遮罩层是否关闭当前弹窗
    handleBeforeClose (done) {
      done()
    },
    // 关闭
    handleClose (val = '') {
      this.visible = false
      this.$emit('questionProject', val)
    },
    // 关联项目
    handleAssociation () {
      let queryConent = []
      for (let index = 0; index < this.templateList.length; index++) {
        const element = this.templateList[index]
        queryConent.push({ code: element.code, content: this.getCodeList(element.content, true) })
      }
      IndividualRegistrationService.findItemGroupByQuestNew({
        gender: this.sex,
        age: this.age,
        type: '1',
        content: JSON.stringify(queryConent)
      }).then(({ data }) => {
        console.log(data)
        this.handleClose(data)
      })
    },
    // 传递列表，需要选中数据还是全部数据
    getCodeList (list, check) {
      let result = []
      for (let index = 0; index < list.length; index++) {
        const element = list[index]
        let content = []
        if (check) {
          content = element.value.toString()
        } else {
          content = element.content.map(item => ({ code: item.code }))
        }
        result.push({
          code: element.code,
          content: content
        })
      }
      return result
    },
    // 提交
    doSubmit () {
      let saveConent = []
      for (let index = 0; index < this.templateList.length; index++) {
        const element = this.templateList[index]
        saveConent.push({ code: element.code, content: this.getCodeList(element.content, true) })
      }
      this.visible = false
      this.$emit('questionSave', JSON.stringify(saveConent))
    }
  }
}
</script>
<style lang="scss" scoped>
.question {
  width: 100%;
  height: calc(100% - 60px);
  overflow: auto;
  margin: 0 auto;
  padding: 0 16px;
  .question-title {
    font-size: 20px;
    color: #242424;
    font-weight: 600;
    text-align: center;
    height: 60px;
    padding: 16px 0 0;
  }
  .question-info {
    color: #868686;
    height: 35px;
  }
  .question-content {
    // height: calc(100% - 61px - 35px);
    height: calc(100% - 61px);
    box-sizing: border-box;
    padding-bottom: 16px;
    table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0px;
      border-color: #548aff;
      border-width: 1px 0 0 1px;
      border-style: solid;
      box-sizing: border-box;
    }
    th,
    td {
      border-color: #548aff;
      border-width: 0 1px 1px 0;
      border-style: solid;
      padding: 8px 16px;
      color: #868686;
      box-sizing: border-box;
    }
    th {
      height: 50px;
      color: #333;
      background-color: #eef3ff;
    }
    .question-table {
      height: calc(100% - 50px);
      overflow: auto;
      scrollbar-color: #c7d1da;
      scrollbar-width: none;
      /* 更改chrom当前模块滚动条样式 */
      &::-webkit-scrollbar {
        /*滚动条整体样式*/
        width: 6px; /*高宽分别对应横竖滚动条的尺寸*/
        height: 3px;
      }
      &::-webkit-scrollbar-thumb {
        /*滚动条里面小方块*/
        border-radius: 10px;
        -webkit-box-shadow: inset 0 0 4px #7dabd2;
        /* background: #535353; */
      }
      &::-webkit-scrollbar-track {
        /*滚动条里面轨道*/
        /* -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2); */
        border-radius: 4px;
        /* background: #EDEDED; */
      }
    }
  }
}
.question-footer {
  height: 60px;
  text-align: center;
  border-top: 1px solid #f0f0f0;
}
</style>