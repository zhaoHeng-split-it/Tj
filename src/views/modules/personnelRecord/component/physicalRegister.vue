<template>
  <div>
    <el-drawer
      :visible.sync="visible"
      size="80%"
      :withHeader="false"
      :modal="isModal"
      class="el-drawer-self"
      :before-close="handleBeforeClose"
      :destroy-on-close="true"
      append-to-body
    >
      <div class="height-100 width-100">
        <div class="drawer-header flex justify-between">
          <div class="drawer-header-title">个人体检登记</div>
          <div class="drawer-header-close" @click="handleClose">
            <i class="el-icon-close"></i>
          </div>
        </div>
        <div class="drawer-content" v-if="visible">
          <individualIndexContent
            ref="individualIndexContent"
            :width="true"
            :progress="false"
            @refreshDataList="handleClose"
          />
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import individualIndexContent from '../../IndividualRegistration/components/individualIndex-content.vue'
export default {
  components: {
    individualIndexContent
  },
  data () {
    return {
      // 展示当前抽屉-选择套餐
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: true
    }
  },
  methods: {
    // 档案ID，进入入口参数（根据 入口+id 请求不同的接口）
    init (id, entry) {
      this.visible = true
      this.$nextTick(() => {
        console.log('nextTick')
        this.$bus.$emit(entry, {
          id,
          method: 'add',
          // 控制哪些参数不可修改
          disabled: JSON.stringify(['idCard'])
        })
      })
    },
    // 登记体检弹窗
    handleBeforeClose (done) { },
    // 关闭弹窗
    handleClose () {
      this.visible = false
    }
  }
}
</script>

<style lang="scss" scoped>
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
  padding: 0;
  height: calc(100% - 46px);
}
</style>