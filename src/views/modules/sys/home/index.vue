<template>
  <div class="height-100 width-100" :class="[`home${styleType}`]">
    <div
      class="height-100 width-100 home-style flex justify-between"
      v-if="
        this.$store.state.user.userTheme &&
        this.$store.state.user.userTheme != ''
      "
    >
      <div class="column-style flex flex-direction justify-between">
        <!-- gray-theme -->
        <div
          @click="
            handleSkip(
              menuObject['个人体检'] && menuObject['个人体检'].id
                ? menuObject['个人体检'].id
                : '--',
              '个人体检',
              0
            )
          "
          :class="{
            'gray-theme': !hasMenu(
              menuObject['个人体检'] && menuObject['个人体检'].id
                ? menuObject['个人体检'].id
                : '--'
            )
          }"
          class="column-card grtj"
        >
          <div class="column-card-content">
            <div class="column-card-text">个人体检</div>
            <div class="column-card-btn">
              点击前往 <i class="el-icon-d-arrow-right"></i>
            </div>
          </div>
        </div>
        <div class="width-100 flex justify-between column-card-2">
          <div
            @click="
              handleSkip(
                menuObject['团体体检'] && menuObject['团体体检'].id
                  ? menuObject['团体体检'].id
                  : '--',
                '团体体检',
                3
              )
            "
            :class="{
              'gray-theme': !hasMenu(
                menuObject['团体体检'] && menuObject['团体体检'].id
                  ? menuObject['团体体检'].id
                  : '--'
              )
            }"
            class="column-card tjtj"
          >
            <div class="column-card-content">
              <div class="column-card-text">团体体检</div>

              <div class="column-card-btn">
                点击前往 <i class="el-icon-d-arrow-right"></i>
              </div>
            </div>
          </div>
          <div
            @click="
              handleSkip(
                menuObject['职业病体检'] && menuObject['职业病体检'].id
                  ? menuObject['职业病体检'].id
                  : '--',
                '职业病体检',
                4
              )
            "
            :class="{
              'gray-theme': !hasMenu(
                menuObject['职业病体检'] && menuObject['职业病体检'].id
                  ? menuObject['职业病体检'].id
                  : '--'
              )
            }"
            class="column-card zybtj"
          >
            <div class="column-card-content">
              <div class="column-card-text">职业病体检</div>

              <div class="column-card-btn">
                点击前往 <i class="el-icon-d-arrow-right"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="column-style flex flex-direction justify-between">
        <div
          @click="
            handleSkip(
              menuObject['65岁以上老人体检'] && menuObject['65岁以上老人体检'].id
                ? menuObject['65岁以上老人体检'].id
                : '--',
              '65岁以上老人体检',
              1
            )
          "
          :class="{
            'gray-theme': !hasMenu(
              menuObject['65岁以上老人体检'] && menuObject['65岁以上老人体检'].id
                ? menuObject['65岁以上老人体检'].id
                : '--'
            )
          }"
          class="column-card jkztj"
        >
          <div class="column-card-content">
            <div class="column-card-text">65岁以上老人体检</div>

            <div class="column-card-btn">
              点击前往 <i class="el-icon-d-arrow-right"></i>
            </div>
          </div>
        </div>
        <div
          @click="
            handleSkip(
              menuObject['体检管理'] && menuObject['体检管理'].id
                ? menuObject['体检管理'].id
                : '--',
              '体检管理',
              5
            )
          "
          :class="{
            'gray-theme': !hasMenu(
              menuObject['体检管理'] && menuObject['体检管理'].id
                ? menuObject['体检管理'].id
                : '--'
            )
          }"
          class="column-card tjgl"
        >
          <div class="column-card-content">
            <div class="column-card-text">体检管理</div>

            <div class="column-card-btn">
              点击前往 <i class="el-icon-d-arrow-right"></i>
            </div>
          </div>
        </div>
      </div>
      <div class="column-style flex flex-direction justify-between">
        <div
          @click="
            handleSkip(
              menuObject['信息查询'] && menuObject['信息查询'].id
                ? menuObject['信息查询'].id
                : '--',
              '信息查询',
              2
            )
          "
          :class="{
            'gray-theme': !hasMenu(
              menuObject['信息查询'] && menuObject['信息查询'].id
                ? menuObject['信息查询'].id
                : '--'
            )
          }"
          class="column-card xxcx"
        >
          <div class="column-card-content">
            <div class="column-card-text">信息查询</div>

            <div class="column-card-btn">
              点击前往 <i class="el-icon-d-arrow-right"></i>
            </div>
          </div>
        </div>
        <div
          @click="
            handleSkip(
              menuObject['数据统计'] && menuObject['数据统计'].id
                ? menuObject['数据统计'].id
                : '--',
              '数据统计',
              6
            )
          "
          :class="{
            'gray-theme': !hasMenu(
              menuObject['数据统计'] && menuObject['数据统计'].id
                ? menuObject['数据统计'].id
                : '--'
            )
          }"
          class="column-card sjtj"
        >
          <div class="column-card-content">
            <div class="column-card-text">数据统计</div>

            <div class="column-card-btn">
              点击前往 <i class="el-icon-d-arrow-right"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { hasMenu } from '@/utils'
import { mapState } from 'vuex'
import '@/views/modules/sys/home/home0.scss'
import '@/views/modules/sys/home/home1.scss'
import '@/views/modules/sys/home/home2.scss'
export default {
  data () {
    return {
      permissionsFront: []
    }
  },
  created () {
    this.$store.commit('menu/checkMenuList')
  },
  computed: {
    ...mapState({
      checkMenu: (state) => state.menu.checkMenu
    }),
    menuObject () {
      let menu = JSON.parse(localStorage.getItem('routerFrontList'))[0].children
      return menu.reduce((acc, curr) => {
        acc[curr.name] = { ...curr }
        return acc
      }, {})
    },
    styleType: {
      get () {
        return this.$store.state.user.userTheme
      }
    }
  },
  mounted () {
    this.$nextTick(() => {

      /* this.permissionsFront = []
      if (this.checkMenu) {
        let menuList = JSON.parse(this.checkMenu).children
        let permissionsFront = []
        for (let index = 0; index < menuList.length; index++) {
          const element = menuList[index]
          console.log(element.id, element.name, hasMenu(element.id))
          if (hasMenu(element.id)) {
            permissionsFront.push(element)
          }
        }
        console.log(permissionsFront)
        this.permissionsFront = permissionsFront
      } */
      // this.permissionsFront = this.checkMenu ? JSON.parse(this.checkMenu).children : []
    })
  },
  updated () {

  },
  methods: {
    /**
     * 2023/12/19 20:53
     * 作者：赵小赵先生
     * @param val 菜单id
     * @param name 菜单名称
     * @param index 序号、 同步后台数据中的sort
     **/
    handleSkip (val, name, index) {
      // console.log( this.menuObject['个人体检'] && this.menuObject['个人体检'].id ? this.menuObject['个人体检'].id : '--')
      if (hasMenu(val)) {
        let menuList = JSON.parse(localStorage.getItem('routerFrontList'))[0].children
        if (menuList.find(item => item.id === val).href) {
          this.$router.push({
            path: menuList.find(item => item.id === val).href
            // query: {
            //   id: val
            // }
          })
        } else {
          this.$message.warning('正在开发中')
        }
      } else {
        this.$message.warning('暂无权限')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.column-card {
  transition: all 0.2s linear;
  &:hover {
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
    transform: translate3d(0, -2px, 0);
  }
}
.column-card-btn {
  cursor: pointer;
}
@media screen and (max-height: 749px) {
  .xxcx {
    .column-card-text {
      font-size: calc(100vw * 35 / 1920);
    }
    .column-card-btn {
      margin: 0 0 0 calc(100vw * 18 / 1920);
      line-height: calc(100vw * 30 / 1920);
      height: calc(100vw * 30 / 1920);
      width: calc(100vw * 110 / 1920);
    }
  }
}
</style>
