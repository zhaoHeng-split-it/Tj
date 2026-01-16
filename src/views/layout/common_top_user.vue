<template>
  <div
    v-show="visible"
    @mouseenter="handleVisible(true)"
    @mouseleave="handleVisible(false)"
  >
    <div class="dialog-style">
      <div class="dialog-btn-style" @click.stop="updateStyle()">
        更换主题
      </div>
      <div class="dialog-btn-style" @click.stop="catchClear()">
        清除缓存
      </div>
      <div class="dialog-btn-style" @click.stop="updatePasswordHandle('pwd')">
        修改密码
      </div>
      <div class="dialog-btn-style" @click.stop="handleUser('exit')">退出</div>
    </div>
    <update-password v-if="updatePassowrdVisible" ref="updatePassowrd"></update-password>
    <UpdateStyle ref="updateStyle"/>
    <ClearCatch ref="clearCatch"></ClearCatch>
  </div>
</template>

<script>
import UpdatePassword from './UpdatePassword'
import UpdateStyle from './UpdateStyle.vue'
import loginService from '@/api/sys/loginService'
import ClearCatch from './ClearCatch.vue'
import { clearLoginInfo } from '@/utils'
export default {
  data () {
    return {
      updatePassowrdVisible: false,
      visible: false
    }
  },
  components: {
    UpdatePassword, UpdateStyle, ClearCatch
  },
  methods: {
    init (val = '') {
      this.visible = val === 'close' ? false : !this.visible
    },
    handleVisible (val) {
      this.searchTimer1 && clearTimeout(this.searchTimer1)
      this.searchTimer1 = setTimeout(() => {
        this.visible = val
      }, 300)
    },
    handleUser (e) {
      this.visible = false
      this.$confirm(`确定进行[退出]操作?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        loginService.logout().then(({ data }) => {
          clearLoginInfo()
          this.$router.replace({ name: 'login' })
        })
      })
    },
    catchClear () {
      this.$nextTick(() => {
        this.$refs.clearCatch.init()
      })
    },
    // 修改密码
    updatePasswordHandle () {
      this.updatePassowrdVisible = true
      this.$nextTick(() => {
        this.$refs.updatePassowrd.init()
      })
    },
    // 切换样式
    updateStyle () {
      this.$nextTick(() => {
        this.$refs.updateStyle.init()
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.dialog-style {
  position: absolute;
  width: 100px;
  top: 54px;
  right: 0;
  padding: 10px 0;
  background-color: #fff;
  background: #ffffff;
  border-radius: 6px;
  box-shadow: 0px 2.67px 10.67px 0px rgba(0, 0, 0, 0.25);
  z-index: 11;
}
.dialog-btn-style {
  color: #666;
  font-size: 14px;
  padding: 10px;
  cursor: pointer;
  &:hover {
    color: #548aff;
    background-color: #ecf5ff;
  }
}
</style>
