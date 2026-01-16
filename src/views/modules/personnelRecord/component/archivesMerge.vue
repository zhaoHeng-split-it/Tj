<template>
  <div>
    <el-drawer
      :visible.sync="visible"
      size="72%"
      :withHeader="false"
      :modal="isModal"
      class="el-drawer-self personnelRecord-drawer personnelRecord-archivesMerge"
      :before-close="handleBeforeClose"
      :destroy-on-close="true"
      append-to-body
    >
      <div class="height-100 width-100">
        <div class="drawer-header flex justify-between">
          <div class="drawer-header-title">档案合并</div>
          <div class="drawer-header-close" @click="handleClose">
            <i class="el-icon-close"></i>
          </div>
        </div>

        <div class="drawer-content">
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
            :checkbox-config="{}"
            header-align="center"
            align="center"
          >
            <vxe-column type="seq" width="40"></vxe-column>
            <vxe-column type="radio" width="40px"></vxe-column>
            <vxe-column field="id" min-width="140" title="档案号">
            </vxe-column>
<!--            <vxe-column field="id" min-width="140" title="体检号"> </vxe-column>-->
            <vxe-column
              field="realName"
              min-width="80"
              title="真实姓名"
            >
            </vxe-column>
            <vxe-column field="sex" min-width="80" title="性别">
              <template slot-scope="scope">
                {{
                  $dictUtils.getDictLabel(
                    'DICT_SEX',
                    scope.row.sex,
                    '-'
                  )
                }}
              </template>
            </vxe-column>
            <vxe-column
              field="birthday"
              min-width="80"
              title="出生日期"
            >
            </vxe-column>
            <vxe-column field="com.name" min-width="80" title="单位">
            </vxe-column>
            <vxe-column field="createDate" min-width="80" title="建档日期">
            </vxe-column>
            <vxe-column width="100" title="操作">
              <template slot-scope="scope">
                <el-button
                  type="text"
                  icon="el-icon-view"
                  size="small"
                  @click="del(scope.$rowIndex, scope.row.id)"
                  >移除</el-button
                >
              </template>
            </vxe-column>
          </vxe-table>
        </div>
        <div class="drawer-footer flex justify-center align-center">
          <div class="drawer-footer-btns">
            <el-button type="primary" size="small" @click="select()"
              >选择</el-button
            >
            <el-button type="success" size="small" @click="merge()" :disabled="this.dataList.length < 2"
              >合并</el-button
            >
            <el-button plain size="small" @click="handleClose()"
              >关闭</el-button
            >
          </div>
        </div>
      </div>
    </el-drawer>
    <gridSelectDialog
      ref="gridSelectDialog"
      title="选择档案"
      placeholder="选择档案"
      labelName="realName"
      labelValue="id"
      :value="ids"
      size="small"
      @getValue="getValue"
      :columns="[
        {
          prop: 'id',
          label: '档案号'
        },
        // {
        //   prop: 'id',
        //   label: '体检号'
        // },
        {
          prop: 'realName',
          label: '真实姓名'
        },
        {
          prop: 'sex',
          label: '性别',
          dictName: 'DICT_SEX'
        },
        {
          prop: 'birthday',
          label: '出生日期'
        },
        {
          prop: 'createDate',
          label: '建档时间'
        }
      ]"
      :searchs="[
        {
          prop: 'realName',
          label: '真实姓名'
        }
      ]"
      dataListUrl="/archive/tjArchive/list"
      queryEntityUrl="/archive/tjArchive/queryById"
    ></gridSelectDialog>
  </div>
</template>

<script>
import gridSelectDialog from '@/components/gridSelectDialog'
import personnelRecordService from '@/api/personnelRecord/personnelRecordService'
export default {
  components: {
    gridSelectDialog
  },
  data () {
    return {
      // 展示当前抽屉-选择套餐
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: false,
      dataList: [],
      loading: false,
      ids: ''
    }
  },
  methods: {
    // 档案列表
    init () {
      this.visible = true
      this.ids = ''
      this.dataList = []
    },
    // 登记体检弹窗
    handleBeforeClose (done) {
      done()
    },
    // 关闭弹窗
    handleClose () {
      this.visible = false
      this.$emit('refreshDataList')
    },
    // 合并校验
    merge () {
      if (this.$refs.table.getRadioRecord() === null) {
        this.$message.warning('请选择一个主要的档号！')
        // let tjList = this.getEarliestDate(this.$refs.table.getRadioRecord())
        // let updateId = this.getEarliestDate(tjList)[0].archive.id
        // let delIds = this.getEarliestDate(tjList).slice(1).map(item => item.archive.id).join(',')
      } else {
        this.loading = true
        let idCard = this.dataList.map(item => item.idCard)
        if ([...new Set(idCard)].length > 1) {
          this.$confirm(`人员身份证号不一致，是否继续合并？`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.handleMerge()
          }).catch(() => {
            this.loading = false
          })
        } else {
          this.handleMerge()
          this.loading = false
        }
      }
    },
    // 合并提交
    handleMerge () {
      this.loading = true
      let updateId = this.$refs.table.getRadioRecord().id
      let delIds = this.dataList.map(item => item.id).join(',')
        // 确定把其他档案合并成D1805290009
      console.log({
        updateId: updateId, // 确定保留的档案号
        delIds: delIds // 删除的档案号（多个）
      })
      personnelRecordService.mergingDataFiles({
        updateId: updateId, // 确定保留的档案号
        delIds: delIds // 删除的档案号（多个）
      }).then(({ data }) => {
        this.$message.success(data)
        this.ids = ''
        this.dataList = []
        this.loading = false
      })
    },
    getEarliestDate (dateList) {
      dateList.sort(function (a, b) {
        return new Date(a.tjDate) - new Date(b.tjDate)
      })
      return dateList
    },
    // 选择档案号，调用有体检记录的档案
    select () {
      this.$refs.gridSelectDialog.init()
    },
    getValue (list) {
      this.loading = true
      this.dataList = list
      this.ids = list.map(item => item.id).join(',')
      this.loading = false
    },
    del (index, id) {
      this.dataList.splice(index, 1)
      let ids = this.ids.split(',').filter(item => item !== id)
      this.ids = ids.join(',')
    }
  }
}
</script>
<style lang="scss" scoped>
.personnelRecord-drawer {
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
.personnelRecord-archivesMerge {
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
