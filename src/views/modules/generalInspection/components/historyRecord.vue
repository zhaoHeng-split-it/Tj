<template>
  <el-dialog
    title="历史记录"
    :close-on-click-modal="false"
    :append-to-body="true"
    v-dialogDrag
    width="900px"
    class="gridDialog"
    :visible.sync="visible"
  >
    <div>
      <el-form
        size="small"
        ref="inputForm"
        v-loading="loadingForm"
        label-width="100px"
        :inline="true"
      >
        <el-row>
          <el-col style="height: 50px" :span="12">
            <el-form-item
              label="保存时间:"
              style="width: 100%;"
            >
              <el-select
                v-model="modifyDate"
                placeholder="请选择"
                @change="handleChange"
              >
                <el-option
                  v-for="(item, index) in historyList"
                  :key="index"
                  :label="item.modifyDate"
                  :value="item.modifyDate"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div style="height: 400px" class="flex justify-between">
        <div class="card card-left-bottom" style="height: 100%;width:48%;">
          <div class="flex justify-between">
            <div class="card-left-top-title">
              <img
                src="../../DepartmentEntry/components/img/summary.png"
                style="width: 24px;height: 24px;"
                alt=""
              >
              <span>总检建议:</span>
            </div>
          </div>
          <div
            style="height: calc(100% - 42px);margin-top: 10px"
            class="textarea-style"
          >
            <el-input
              type="textarea"
              placeholder="请输入内容"
              resize="none"
              v-model="curHistory.summarySuggest"
            >
            </el-input>
          </div>
        </div>
        <div
          class="card-right card"
          style="width: 51%;height: 100%;"
        >
          <div class="flex justify-between">
            <div class="card-left-top-title">
              <img
                src="../../DepartmentEntry/components/img/summary.png"
                style="width: 24px;height: 24px;"
                alt=""
              >
              <span>疾病诊断:</span>
            </div>
          </div>
          <div
            class="mytable-style"
            style="height: calc(100% - 42px);margin-top: 10px"
          >
            <vxe-table
              border="full"
              auto-resize
              resizable
              height="auto"
              max-height="100%"
              size="small"
              ref="customerTable"
              show-header-overflow
              show-overflow
              highlight-hover-row
              :menu-config="{}"
              :print-config="{}"
              :import-config="{}"
              :export-config="{}"
              :sort-config="{ remote: true }"
              :data="curHistory.diseaseDTOList"
              :checkbox-config="{}"
              header-align="center"
              align="center"
              header-cell-class-name="headerCellClassName"
            >
              <vxe-column
                type="seq"
                width="60"
                title="序号"
              >
              </vxe-column>
              <vxe-column
                field="diseaseName"
                title="疾病"
                min-width="180"
              >
              </vxe-column>
              <vxe-column
                field="deptName"
                width="120"
                title="所属门诊"
              >
              </vxe-column>
            </vxe-table>
          </div>
        </div>
      </div>
    </div>
    <span
      slot="footer"
      class="dialog-footer"
    >
      <el-button
        size="small"
        @click="visible = false"
        icon="el-icon-circle-close"
      >
          取消
        </el-button>
        <el-button
          size="small"
          type="primary"
          @click="use"
        >
          使用
        </el-button>
      </span>
  </el-dialog>
</template>

<script>

export default {
  data () {
    return {
      visible: false,
      modifyDate: '',
      historyList: [],
      loadingForm: false,
      curHistory: {
        summarySuggest: '',
        diseaseDTOList: []
      }
    }
  },
  methods: {
    use () {
      if (this.modifyDate) {
        this.visible = false
        this.$emit('useHistory', this.curHistory)
      }
    },
    handleChange () {
      let row = this.historyList.find(item => item.modifyDate === this.modifyDate)
      this.curHistory = this.recover(this.curHistory, row)
    },
    init (id) {
      this.visible = true
      this.loadingForm = true
      this.$http({
        url: '/common/tjZjLog/queryList',
        methods: 'get',
        params: {
          recordId: id
        }
      }).then(({data}) => {
        this.historyList = data
        this.loadingForm = false
        if (data && data.length) {
          let defaultData = data[0]
          this.modifyDate = defaultData.modifyDate
          this.curHistory = this.recover(this.curHistory, defaultData)
        }
      })
    }
  }
}
</script>

<style scoped>
.card {
  background: #eef3ff;
  border: 1px solid #548aff;
  border-radius: 6px;
  padding: 16px;
}
.flex{
  display: flex;
}
.justify-between {
  justify-content: space-between;
}
.card-left-top-title {
  background-color: #ffffff;
  color: #548aff;
  border-radius: 6px;
  font-size: 14px;
  display: flex;
  align-items: center;
  padding: 4px 6px;
}
</style>