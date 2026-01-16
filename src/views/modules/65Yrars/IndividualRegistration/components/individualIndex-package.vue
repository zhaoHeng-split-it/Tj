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
  >
    <div class="height-100 width-100">
      <div class="drawer-header flex justify-between">
        <div class="drawer-header-title">选择套餐</div>
        <div class="drawer-header-close" @click="handleClose">
          <i class="el-icon-close"></i>
        </div>
      </div>
      <div class="drawer-content">
        <div class="drawer-content-search">
          <el-input
            placeholder="请输入套餐名"
            v-model="searchForm.name"
            size="small"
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
            已选择 <span>{{ checkNum }}</span> 项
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
              reserve: true, // 是否保留勾选状态
              checkRowKeys: packageIds
            }"
            :row-config="{
              keyField: 'id'
            }"
            header-align="center"
            align="center"
            @checkbox-all="selectChangeEvent"
            @checkbox-change="selectChangeEvent"
          >
            <vxe-column type="checkbox" width="60px"></vxe-column>
            <vxe-column field="packageName" min-width="180" title="套餐名称">
            </vxe-column>
            <vxe-column field="comName" min-width="80" title="所属单位">
            </vxe-column>
            <vxe-column field="sex" min-width="80" title="性别">
              <template slot-scope="scope">
                {{
                  $dictUtils.getDictLabel(
                    'disease_gender',
                    scope.row.sex,
                    '-'
                  )
                }}
              </template>
            </vxe-column>
            <vxe-column field="amountReceivable" min-width="80" title="原价">
            </vxe-column>
            <vxe-column field="discount" min-width="80" title="折扣">
            </vxe-column>
            <vxe-column field="amountPaid" min-width="80" title="现价">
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
        name: ''
      },
      dataList: [],
      sex: '',
      checkNum: 0
    }
  },
  props: {
    packageIds: {
      type: Array,
      default: []
    }
  },
  methods: {
    init (sex) {
      this.visible = true
      this.sex = sex
      console.log(this.packageIds)
      this.checkNum = 0
      this.checkNum = this.packageIds.length || 0
      this.$nextTick(() => {
        this.getData()
      })
    },
    getData () {
      this.loading = true
      this.$refs.table.clearCheckboxRow()
      IndividualRegistrationService.findPackage({
        sex: this.sex,
        ...this.searchForm
      }).then(({ data }) => {
        this.dataList = data
        this.loading = false
      }).catch(() => {

      })
    },
    // 清除表格选中行
    handleClearAll () {
      this.$refs.table.clearCheckboxRow()
      this.checkNum = 0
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
      this.$emit('checkList', this.$refs.table.getCheckboxRecords())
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
    selectChangeEvent () {
      this.checkNum = this.$refs.table.getCheckboxRecords().length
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
