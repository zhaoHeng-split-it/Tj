<template>
  <el-drawer
    :visible.sync="visible"
    size="60%"
    :withHeader="false"
    :modal="isModal"
    class="individualIndex-drawer individualIndex-package"
    :before-close="handleBeforeClose"
    :destroy-on-close="true"
    append-to-body
    direction="rtl"
  >
    <div class="height-100 width-100">
      <div class="drawer-header flex justify-between">
        <div class="drawer-header-title">选择危害因素
		</div>
        <div class="drawer-header-close" @click="handleClose">
          <i class="el-icon-close"></i>
        </div>
      </div>
      <div class="drawer-content">
        <div class="drawer-content-search">
          <el-input
            placeholder="请输入疾病名"
            v-model="searchForm.hazardName"
            size="small"
            @keyup.enter.native="getData"
            @input="handleInput"
          >
            <el-button
              slot="append"
              style="
                width: 40px;
                height: 100%;
                padding: 0;
                color: #fff;
                display: block;
              "
              icon="el-icon-search"
              @click="getData"
            ></el-button>
          </el-input>
        </div>
        <div class="drawer-content-prompt prompt-self flex">
          <div class="drawer-prompt-text">
            已选择 <span>{{ recordList.length }}</span> 项
          </div>
          <div class="drawer-prompt-btn color-red" @click="handleClearAll()">
            清空
          </div>
        </div>
        <div class="drawer-content-table">
          <vxe-table
            border="full"
            auto-resize
            resizable
            height="auto"
            :loading="loading"
            size="small"
            ref="table"
            show-header-overflow
            show-overflow
            highlight-hover-row
            :menu-config="{}"
            :print-config="{}"
            :import-config="{}"
            :export-config="{}"
            :sort-config="{ remote: true }"
            :data="dataList"
            :checkbox-config="{
              reserve: true // 是否保留勾选状态
            }"
            row-id="id"
            header-align="center"
            align="center"
            @checkbox-all="selectAllChangeEvent"
            @checkbox-change="selectChangeEvent"
          >
            <vxe-column type="checkbox" width="60px"></vxe-column>
            <vxe-column field="hazardName" min-width="180" title="危害因素">
              <template slot-scope="scope">
                <span style="font-weight: 700">{{scope.row.hazardName}}</span>
              </template>
            </vxe-column>
            <vxe-column field="singleCode" min-width="80" title="拼音简码">
              <template slot-scope="scope">
                <span style="font-weight: 700">{{scope.row.singleCode}}</span>
              </template>
            </vxe-column>
            <vxe-column field="hazardCode" min-width="80" title="危害编码">
              <template slot-scope="scope">
                <span style="font-weight: 700">{{scope.row.hazardCode}}</span>
              </template>
            </vxe-column>
          </vxe-table>
        </div>
      </div>
      <div class="drawer-footer flex justify-end align-center">
        <div class="drawer-footer-btns">
          <el-button class="btn-style" plain size="small" @click="handleClose()"
            >关闭</el-button
          >
          <el-button
            class="btn-style"
            type="primary"
            size="small"
            @click="doSubmit()"
            >确认</el-button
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
      method: '',
      loading: false,
      // 展示当前抽屉-选择套餐
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: false,
      // 选择套餐筛选
      searchForm: {
        hazardName: ''
      },
      dataList: [],
      checkNum: 0,
      recordList: [],
      workTypeCode: ''
    }
  },
  props: {
    packageIds: {
      type: Array,
      default: []
    }
  },
  methods: {
    init (workTypeCode) {
      this.visible = true
      this.workTypeCode = workTypeCode
      this.$nextTick(() => {
        // this.$refs.table.clearCheckboxRow()
        this.getData()
      })
    },
    getData () {
      this.loading = true
      IndividualRegistrationService.findByprofessionNew({
        workTypeCode: this.workTypeCode,
        ...this.searchForm
      }).then(({ data }) => {
        this.dataList = data
        this.loading = false
        // this.recordList = this.packageIds
        this.$nextTick(() => {
          this.$refs.table.setCheckboxRow(this.recordList, true)
        })
        console.log(this.recordList)
        // console.log(this.$refs.table.getCheckboxRecords())
      }).catch(() => {

      })
    },
    // 清除表格选中行
    handleClearAll () {
      this.$refs.table.clearCheckboxRow()
      this.recordList = []
    },
    // 点击遮罩层是否关闭当前弹窗
    handleBeforeClose (done) {
      /* console.log(this.$refs.table.getCheckboxRecords())
      let checkboxRecords = this.$refs.table.getCheckboxRecords().map(item => item.id)
      if (!this.arraysEqual(this.packageIds, checkboxRecords)) {
        if (this.$refs.table.getCheckboxRecords().length > 0) {
          this.$confirm(`关闭前是否提交当前选中数据?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.loading = true
            this.doSubmit()
            done()
          }).catch(() => {
            done()
          })
        } else {
          done()
        }
      } else {
        done()
      } */
      done()
    },
    // 判断两个数组是否相等
    arraysEqual (arr1, arr2) {
      if (arr1.length !== arr2.length) {
        return false
      }
      return arr1.every((value, index) => value === arr2[index])
    },
    // 关闭弹窗
    handleClose () {
      this.handleClearAll()
      this.visible = false
    },
    // 提交选中套餐
    doSubmit () {
      this.$emit('checkList', this.recordList)
      this.visible = false
    },
    // 查询条件置空后请求列表数据
    handleInput (e) {
      this.searchTimer && clearTimeout(this.searchTimer)
      this.searchTimer = setTimeout(() => {
        if (!e) {
          this.getData()
        }
      }, 300)
    },
    selectChangeEvent ({ checked, row }) {
      if (checked) {
        // 选中：添加完整记录（去重，基于ID）
        const newRecords = [row].filter(newItem =>
          !this.recordList.some(oldItem => oldItem.id === newItem.id)
        )
        this.recordList = [...this.recordList, ...newRecords]
      } else {
        // 取消选中：移除对应记录
        const removeIds = [row].map(item => item.id)
        this.recordList = this.recordList.filter(item => !removeIds.includes(item.id))
      }
      // console.log('所有选中记录ID：', this.recordList)
    },
    selectAllChangeEvent ({checked}) {
      if (checked) {
        // 全选：添加完整记录（去重，基于ID）
        const newRecords = this.dataList.filter(newItem =>
          !this.recordList.some(oldItem => oldItem.id === newItem.id)
        )
        this.recordList = [...this.recordList, ...newRecords]
      } else {
        // 取消全选：移除对应记录
        this.recordList = []
      }
      // console.log(this.recordList)
    }
  }
}
</script>

<style lang="scss" scoped>
.individualIndex-drawer {
  .drawer-header {
    padding: 12px 16px;
    border-bottom: 1px solid #f0f0f0;
    .drawer-header-title {
      color: #242424;
    }
    .drawer-header-close {
      color: rgba($color: #000000, $alpha: 0.9);
      font-size: 16px;
    }
  }
  .drawer-content {
    padding: 16px;
    height: calc(100% - 46px - 50px);
    border-bottom: 1px solid #f0f0f0;
    .drawer-content-search {
      margin-bottom: 12px;
      .el-input-group__append,
      .el-input-group__prepend {
        background: #1890ff;
        padding: 7px 20px 0;
        border-color: #1890ff;
      }
    }
    .drawer-content-prompt {
      padding: 6px 16px;
      color: #548aff;
      font-size: 14px;
      margin-bottom: 12px;
      .drawer-prompt-text {
        margin-right: 16px;
      }
      .drawer-prompt-btn {
        cursor: pointer;
      }
    }
    .drawer-content-table {
      background: #fff;
      height: calc(100% - 90px);
      ::v-deep thead{
        color: #000;
        font-size: 16px;
      }
    }
  }
  .drawer-footer {
    padding: 0 16px;
    height: 50px;
  }
}
</style>
<style lang="scss">
.individualIndex-package {
  .drawer-content-search {
    .el-input-group__append,
    .el-input-group__prepend {
      background: #1890ff;
      padding: 7px 20px 0;
      border-color: #1890ff;
    }
  }
}
</style>
