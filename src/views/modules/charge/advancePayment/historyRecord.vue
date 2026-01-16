<template>
    <el-drawer :visible.sync="visible" size="50%" :withHeader="false" :modal="true" class="el-drawer-self"
               :before-close="handleBeforeClose" :destroy-on-close="true" append-to-body>
        <div class="height-100 width-100">
            <div class="drawer-header flex justify-between">
                <div class="drawer-header-title">费用记录</div>
                <div class="drawer-header-close" @click="handleClose">
                    <i class="el-icon-close"></i>
                </div>
            </div>
            <div class="drawer-content">
                <recordList ref="recordList"></recordList>
            </div>
        </div>
    </el-drawer>
</template>

<script>
import recordList from './TjCompanyDepositReceivedList'
export default {
  components: {
    recordList
  },
  data () {
    return {
      visible: false,
      comId: ''
    }
  },
  methods: {
    init (id) {
      this.visible = true
      this.comId = id
      this.$nextTick(() => {
        this.$refs.recordList.init(id)
      })
    },
    handleBeforeClose (done) {
      done()
    },
    // 关闭弹窗
    handleClose () {
      this.visible = false
    }
  }
}
</script>

<style scoped lang="scss">
.drawer-header {
  padding: 12px 16px;
  font-weight: 600;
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
  padding: 16px 16px 6px;
  height: calc(100% - 46px - 50px);
  border-bottom: 1px solid #f0f0f0;
}
</style>