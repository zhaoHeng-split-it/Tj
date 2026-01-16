<template>
  <!-- 历次体检记录 -->
  <el-drawer
    :visible.sync="visible"
    size="80%"
    :withHeader="false"
    :modal="isModal"
    class="individualIndex-drawer-previousRecord"
    :before-close="handleBeforeClose"
    :destroy-on-close="true"
    append-to-body
  >
    <div class="height-100 width-100">
      <div class="drawer-header flex justify-between">
        <div class="drawer-header-title">历次体检记录</div>
        <div class="drawer-header-close" @click="handleClose">
          <i class="el-icon-close"></i>
        </div>
      </div>
      <div class="drawer-content">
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
            header-align="center"
            align="center"
          >
            <vxe-column type="seq" width="80" title="序号"></vxe-column>
            <vxe-column field="id" min-width="80" title="体检号">
              <template slot-scope="scope">
                <el-link
                  type="primary"
                  :underline="false"
                  @click="skip(scope.row.id)"
                  >{{ scope.row.id }}</el-link
                >
              </template>
            </vxe-column>
            <vxe-column field="archive.id" min-width="100" title="档案号">
            </vxe-column>
            <vxe-column field="archive.realName" min-width="100" title="姓名">
            </vxe-column>
            <vxe-column field="tjDate" min-width="80" title="体检日期">
            </vxe-column>
          </vxe-table>
        </div>
      </div>
      <div class="drawer-footer flex justify-end align-center">
        <div class="drawer-footer-btns">
          <el-button class="btn-style" plain size="small" @click="handleClose()"
            >关闭</el-button
          >
        </div>
      </div>
    </div>
    <individualIndexRecord ref="individualIndexRecord" />
  </el-drawer>
</template>

<script>
import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'
import individualIndexRecord from './individualIndex-record'
export default {
  data () {
    return {
      method: '',
      loading: false,
      // 展示当前抽屉-选择套餐
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: false,
      dataList: [],
      card: ''
    }
  },
  components: {
    individualIndexRecord
  },
  methods: {
    init (card) {
      this.visible = true
      this.dataList = []
      this.card = card
      this.$nextTick(() => {
        this.getData()
      })
    },
    getData () {
      // 查询体检记录
      IndividualRegistrationService.findRecordByCard({
        card: this.card
      }).then(({ data }) => {
        this.dataList = data
      }).catch(() => {
      })
    },
    // 点击遮罩层是否关闭当前弹窗
    handleBeforeClose (done) {
      done()
    },
    // 关闭弹窗
    handleClose () {
      this.visible = false
    },
    // 跳转 科室录入
    skip (id) {
      // this.$router.push({ path: '' })
      this.$refs.individualIndexRecord.init(id)
    }
  }
}
</script>

<style lang="scss" scoped>
.individualIndex-drawer-previousRecord {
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
    .drawer-content-table {
      background: #fff;
      height: 100%;
    }
  }
  .drawer-footer {
    padding: 0 16px;
    height: 50px;
  }
}
</style>

