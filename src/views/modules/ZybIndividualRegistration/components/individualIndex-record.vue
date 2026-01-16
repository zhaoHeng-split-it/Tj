<template>
  <!-- 体检科室录入 -->
  <el-drawer
    :visible.sync="visible"
    size="60%"
    :withHeader="false"
    :modal="isModal"
    class="individualIndex-drawer-previousRecord"
    :before-close="handleBeforeClose"
    :destroy-on-close="true"
    append-to-body
  >
    <div class="height-100 width-100">
      <div class="drawer-header flex justify-between">
        <div class="drawer-header-title">科室录入</div>
        <div class="drawer-header-close" @click="handleClose">
          <i class="el-icon-close"></i>
        </div>
      </div>
      <div class="drawer-content">
        <DepartmentEntryContent :width="true" ref="departmentEntryContent" />
      </div>
      <div class="drawer-footer flex justify-end align-center">
        <div class="drawer-footer-btns">
          <el-button class="btn-style" plain size="small" @click="handleClose()"
            >关闭</el-button
          >
        </div>
      </div>
    </div>
  </el-drawer>
</template>

<script>
import DepartmentEntryContent from '@/views/modules/DepartmentEntry/components/DepartmentEntry-content'
export default {
  data () {
    return {
      method: '',
      loading: false,
      // 展示当前抽屉-选择套餐
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: true,
      dataList: [],
      card: ''
    }
  },
  components: {
    DepartmentEntryContent
  },
  methods: {
    init (id) {
      this.visible = true
      this.$nextTick(() => {
        this.$bus.$emit('DEPARTQUERY', id, 'kslr')
      })
    },
    // 点击遮罩层是否关闭当前弹窗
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
    padding: 0 0 16px 16px;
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

