<template>
  <div
    v-show="visible"
    @mouseenter="handleVisible(true)"
    @mouseleave="handleVisible(false)"
  >
    <div class="dialog-style flex flex-wrap" v-if="level1Menu.length > 0">
      <template v-for="(item, index) in level1Menu">
        <div class="dialog-menu-style" @click.stop="handleSkip(item)">
          {{ item.name }}
        </div>
      </template>
    </div>
    <div v-else class="dialog-style dialog-empty-style">暂无列表数据</div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  data () {
    return {
      visible: false
    }
  },
  computed: {
    ...mapState({
      menuList: (state) => state.menu.menuList
    }),
    level1Menu () {
      let levelMenu = this.menuList.filter(item => item.menuLevel === '2' && this.hasMenu(item.id))
      return levelMenu || []
    }
  },
  methods: {
    init (val = '') {
      this.visible = val === 'close' ? false : !this.visible
      this.$nextTick(() => {
        if (this.level1Menu.length <= 0) {
          setTimeout(() => {
            this.visible = false
          }, 1000)
        }
      })
    },
    handleVisible (val) {
      this.searchTimer1 && clearTimeout(this.searchTimer1)
      this.searchTimer1 = setTimeout(() => {
        this.visible = val
      }, 300)
    },
    handleSkip (e) {
      if (!e.href) {
        this.$message.warning('正在开发中')
      } else {
        this.$router.push({
          path: e.href
        })
        this.visible = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.dialog-style {
  position: absolute;
  width: 220px;
  top: 54px;
  left: -90px;
  padding: 10px;
  background-color: #fff;
  background: #ffffff;
  border-radius: 6px;
  box-shadow: 0px 2.67px 10.67px 0px rgba(0, 0, 0, 0.25);
  z-index: 11;
}
.dialog-menu-style {
  width: 90px;
  height: 28px;
  line-height: 28px;
  border-radius: 50px;
  border: 1px solid #548aff;
  text-align: center;
  color: #548aff;
  margin: 5px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  &:hover {
    background-color: #548aff;
    color: #fff;
  }
}
.dialog-empty-style {
  height: 60px;
  text-align: center;
  line-height: 36px;
  font-size: 14px;
  color: #548aff;
}
</style>
