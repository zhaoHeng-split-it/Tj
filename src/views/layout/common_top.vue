<template>
  <div :class="!breadcrumbShow ? 'top-style' : 'out-style'">
    <div class="model flex justify-between" >
<!--      :style="{'background-color': breadcrumbShow ? '#FFFFFF' : '#548aff'}"-->
      <div
        class="model-info flex align-center justify-between position-relative"
      >
        <div class="model-logo">
          <img
            src="@/assets/img/sys/logo.png"
            class="width-100 height-100"
            alt=""
          />
        </div>
        <div class="model-title">智能体检信息系统平台</div>
<!--        面包屑 根据所处位置判断是否展示-->
        <div v-if="breadcrumbShow" style="margin-left: 16px">
          <breadcrumbComponent></breadcrumbComponent>
<!--          <el-breadcrumb separator="/">-->
<!--            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>-->
<!--            <el-breadcrumb-item><a href="/" style="color: #0243FF">活动管理</a></el-breadcrumb-item>-->
<!--          </el-breadcrumb>-->

        </div>

      </div>
      <div class="model-btns flex align-center position-relative">
        <div style="width: 150px;margin-right: 12px;">
          <el-slider
            :min="0"
            :max="30"
            v-model="systemFontSize"
            @input="changeFontSize"
            @change="saveFontSize"
            :marks="{
              0: {
                style: {
                  color: breadcrumbShow ? '#fff' : '#548aff'
                },
                label: this.$createElement('strong', '小')
              },
              30: {
                style: {
                  color: breadcrumbShow ? '#fff' : '#548aff'
                },
                label: this.$createElement('strong', '大')
              }
            }"
            :step="1">
          </el-slider>
        </div>
        <div  v-if="breadcrumbShow" @click="minimize" style="margin-right: 16px;cursor: pointer">
          <el-tooltip class="item" effect="dark" content="最小化" placement="top-start">
            <span style="font-size: 20px" class="el-icon-copy-document"></span>
          </el-tooltip>
        </div>
        <div class="height-100 flex align-center but-color" style="cursor: pointer" @click="systemServe">系统后台</div>
        <div class="model-btn flex align-center full-screen" @click="handleFullScreenBtn">
        </div>
        <div
          class="model-btn flex align-center menu-but"
          @mouseenter="handleMenuList('init')"
          @mouseleave="handleMenuList('false')"
        >
          <commonTopMenu ref="commom_top_menu" />
        </div>
        <div
          class="model-btn model-btn-user flex height-100"
          @mouseenter="handleUserBtn('init')"
          @mouseleave="handleUserBtn('false')"
        >
          <div class="height-100 flex align-center">
            <img
              :src="photo === ''?defaultAvatar:photo"
              class="width-100 height-100"
              alt=""
            />
          </div>
          <div class="height-100 flex align-center">{{name}}</div>
          <div class="height-100 flex align-center more-but">
<!--            <img-->
<!--              src="@/assets/img/sys/more.png"-->
<!--              class="width-100 height-100"-->
<!--              alt=""-->
<!--            />-->
          </div>
          <commonTopUser ref="commom_top_user" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import homeService from '@/api/sys/homeService'
import commonTopMenu from './common_top_menu.vue'
import commonTopUser from './common_top_user.vue'
import breadcrumbComponent from './component/breadcrumbComponent'
import userService from '@/api/sys/userService'
import loginServe from '@/api/sys/loginService'
export default {
  components: { commonTopMenu, commonTopUser, breadcrumbComponent },
  data () {
    return {
      lastExecTime: '0',
      systemFontSize: 0,
      activeIndex: '0',
      fullScreenStatus: false, // 全屏状态
      defaultAvatar: require('../../assets/img/sys/avatar.png')
    }
  },
  computed: {
    consoleUrl () {
      return this.$store.state.config.consoleUrl
    },
    breadcrumbShow () {
      if (this.$route.name === 'home') {
        return false
      } else {
        return true
      }
    },
    photo: {
      get () {
        return this.$store.state.user.photo
      }
    },
    name: {
      get () {
        return this.$store.state.user.name
      }
    }
  },
  mounted () {
    // 重定向到首页之后在头部组件发起请求，判断登录状态
    homeService.info().then(({ data }) => {
      localStorage.setItem('user', JSON.stringify(data))
    }).catch((err) => {
      console.log(err)
    })
    userService.info().then(({data}) => {
      this.systemFontSize = Number(data.user.systemFontSize)
    })
  },
  methods: {
    changeFontSize (val) {
      this.$store.commit('common/SET_SIZE', val)
    },
    saveFontSize (val) {
      this.$http({
        url: '/sys/user/updateSystemFontSize',
        method: 'get',
        params: {
          systemFontSize: val,
          id: this.$store.state.user.id
        }
      })
    },
    minimize () {
      this.$store.commit('menu/SET_MINI_MENU', this.$route)
    },
    // 用户注销账户，修改密码操作
    handleUserBtn (val) {
      this.searchTimer1 && clearTimeout(this.searchTimer1)
      this.searchTimer1 = setTimeout(() => {
        this.$refs.commom_top_menu.init('close')
        if (val === 'init') {
          this.$refs.commom_top_user.init()
        } else {
          this.$refs.commom_top_user.handleVisible(false)
        }
      }, 300)
    },
    // 点击二级菜单
    handleMenuList (val) {
      this.searchTimer1 && clearTimeout(this.searchTimer1)
      this.searchTimer1 = setTimeout(() => {
        this.$refs.commom_top_user.init('close')
        if (val === 'init') {
          this.$refs.commom_top_menu.init()
        } else {
          this.$refs.commom_top_menu.handleVisible(false)
        }
      }, 300)
    },
    // 全屏操作
    handleFullScreenBtn () {   // 全屏
      this.searchTimer && clearTimeout(this.searchTimer)
      this.searchTimer = setTimeout(() => {
        this.fullScreenStatus = !this.fullScreenStatus
        this.$emit('fullScreen', this.fullScreenStatus)
      }, 300)
    },
    //
    changeFullScreenStatus () {
      this.fullScreenStatus = !this.fullScreenStatus
    },
    systemServe () {
      let routerList = localStorage.getItem('allMenuList')
      if (routerList) {
        window.location.replace(this.consoleUrl)
      } else {
        loginServe.getWebEndMenus().then(({data: webEndData}) => {
          localStorage.setItem('routerList', JSON.stringify(webEndData.routerList || '[]'))
          localStorage.setItem('allMenuList', JSON.stringify(webEndData.menuList || '[]'))
          window.location.replace(this.consoleUrl)
        })
      }
      // window.open(this.consoleUrl)
      // setTimeout(() => {
      //   window.close()
      // }, 800)
    },
    handleSelect (index) {
      this.$router.push({
        name: 'menu' + index
      })
    },
    login () {
      this.$router.replace({ name: 'login' })
    }
  }
}
</script>

<style scoped lang="scss">
.menu-but, .full-screen{
  background-image: url("../../assets/img/layout/right-icon-group.png");
  background-repeat: no-repeat;
  width: 30px;
  height: 30px;
  background-size: 582%;
  cursor: pointer;
}
.more-but{
  background-image: url("../../assets/img/layout/right-icon-group.png");
  background-repeat: no-repeat;
  width: 32px;
  background-size: 582%;
  cursor: pointer;
}
.top-style {
  .model {
    padding: 0 0.25% 0 0.65%;
    height: 100%;
    background-color: #548aff;
  }
  .model-info {
    .model-logo {
      width: 64px;
      height: 50px;
      display: block;
    }
    .model-title {
      font-size: 18px;
      color: #fff;
    }
  }
  .model-btn {
    position: relative;
    margin: 0 10px;
  }
  .model-btn-user {
    font-size: 16px;
    height: 100%;
    color: #fff;
    img {
      width: 30px;
      height: 30px;
      display: block;
      margin-right: 15px;
    }
  }
  .menu-but{
    background-position: center -72px;
  }
  .full-screen{
    background-position: -24px -72px;
  }
  .more-but {
    background-position: -128px -60px;
  }
  .but-color{
    color: #fff;
  }
}
.out-style{
  .model {
    padding: 0 0.25% 0 0.65%;
    height: 100%;
    background-color: #ffffff;
  }
  .model-info {
    .model-logo {
      width: 64px;
      height: 50px;
      display: block;
    }
    .model-title {
      font-size: 18px;
      color: #548AFF;
    }
  }
  .model-btn {
    position: relative;
    margin: 0 10px;
  }
  .model-btn-user {
    font-size: 16px;
    height: 100%;
    color: #555555;
    img {
      width: 30px;
      height: 30px;
      display: block;
      margin-right: 15px;
    }
  }
  .menu-but{
    background-position: center -24px;
  }
  .full-screen{
    background-position: -25px -24px;
  }
  .more-but {
    background-position: -128px -9px;
  }
  .but-color{
    color: #555;
  }
}
</style>
