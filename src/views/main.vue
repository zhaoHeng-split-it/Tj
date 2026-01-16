<template>
  <div class="main" id="main" :style="{'zoom': systemFontSize + '%'}">
    <main-navbar style="height: 65px" ref="navbar" @fullScreen="fullScreen" />
      <div style="display: flex; width: 100%;position: relative;" :style="{height: getMiniMenuList.length ? 'calc(100% - 65px - 40px)' : 'calc(100% - 65px)'}">
          <div  style="background-color: #F8FAFF;height: 100%;width: 100%;" id="full">
              <keep-alive>
                  <router-view :key="urlKey"/>
              </keep-alive>
              <!--      <router-view v-if="!isKeepAlive"/>-->
          </div>
      </div>
    <div class="mini-menu" v-show="getMiniMenuList.length">
      <div  v-for="(tag, index) in getMiniMenuList"
            @contextmenu.prevent="handleContextmenu(tag, index, $event)" :key="tag.meta.id" @mouseenter="enterIndex = index" @mouseleave="enterIndex = -1">
        <el-tag
                @click="handleClick(tag)"
                :type="enterIndex === index ? '' : 'info'"
                @close="handleClose(index)"
                :closable="enterIndex === index">
          {{tag.query.title || tag.meta.title}}
        </el-tag>
      </div>
    </div>
    <ul v-show="visible" :style="{left:left+'px',bottom:40 +'px'}" class="contextmenu">
      <li @click="maximize()">最大化</li>
      <li @click="closeSelectedTag()">关闭</li>
      <li @click="closeOthersTags">关闭其它</li>
      <li @click="closeAllTags()">关闭所有</li>
    </ul>
  </div>
</template>

<script>
import mainNavbar from './layout/common_top'
import configService from '@/api/sys/configService'
import userService from '@/api/sys/userService'
export default {
  components: {
    mainNavbar
  },
  data () {
    return {
      answer: '',
      messageList: [],
      textarea2: '',
      chatBoxShow: false,
      enterIndex: -1,
      visible: false,
      selectTag: null,
      selectTagIndex: '',
      left: 0
    }
  },
  computed: {
    getMiniMenuList () {
      return this.$store.state.menu.miniMenuList
    },
    urlKey () {
      return this.$route.fullPath
    },
    systemFontSize () {
      return this.$store.state.common.systemFontSize
    }
  },
  created () {
    // 进入项目后再vuex中保存一下 树形菜单集合
    this.$store.commit('menu/getMenuList', localStorage.getItem('allMenuFrontList') || '[]')
  },
  mounted () {
    document.addEventListener('fullscreenchange', this.handleFullScreenChange)
    this.getConfig()
    this.getUserInfo()
  },
  methods: {
    // 获取路由名字
    getTitle (menus, id, obj) {
      menus.forEach((menu) => {
        if (menu.id === id) {
          obj.title = menu.name
        } else if (menu.children) {
          this.getTitle(menu.children, id, obj)
        }
      })
    },
    isAffix (tag) {
      return tag.meta && tag.meta.affix
    },
    isActive (route) {
      return route.fullPath === this.$route.fullPath
    },
    closeAllTags () {
      this.visible = false
      this.$store.commit('menu/DEL_ALL_MINI_MENU', this.selectTag)
    },
    closeOthersTags () {
      this.visible = false
      this.$store.commit('menu/DEL_OTHERS_MINI_MENU', this.selectTag)
    },
    closeSelectedTag () {
      this.visible = false
      this.$store.commit('menu/DEL_MINI_MENU', this.selectTagIndex)
    },
    maximize () {
      this.visible = false
      this.handleClick(this.selectTag)
    },
    handleContextmenu (tag, index, e) {
      this.visible = true
      this.selectTag = tag
      this.selectTagIndex = index
      this.left = e.clientX
    },
    handleClick (val) {
      this.$router.push({
        name: val.name,
        query: val.query
      })
    },
    handleClose (index) {
      this.$store.commit('menu/DEL_MINI_MENU', index)
    },
    // 获取当前登录用户信息
    getUserInfo () {
      userService.info().then(({data}) => {
        this.$store.commit('user/updateUser', data.user)
        this.$store.commit('common/SET_SIZE', data.user.systemFontSize)
        if (data.visitCount > 0) {
          const notifyInstance = this.$notify({
            title: '提示',
            dangerouslyUseHTMLString: true,
            message: `您当前有<strong style="color: #1C76FD">${data.visitCount}条</strong>未回访记录，点击回访`,
            duration: 0,
            onClick: () => {
              notifyInstance.close()
              this.$router.push({
                path: '/significantAbnormalReturnVisit/index'
              })
            }
          })
        }
      })
    },
    getConfig () {
      configService.getConfig().then(({data}) => {
        this.$store.commit('config/updateUrl', data)
      })
    },
    // 全屏操作，
    fullScreen (fullScreenStatus) {   // 全屏
      if (fullScreenStatus) {
        // let element = document.getElementById('full') // 主体部分全屏
        let element = document.documentElement // 整个页面全屏
        // let element = document.getElementById('main') // 主体部分全屏
        // let element = document.documentElement // 整个页面全屏
        this.launchFullscreen(element)
      } else {
        this.exitFullscreen()
      }
    },

    launchFullscreen (element) {
      if (element.requestFullscreen) {
        element.requestFullscreen()
      } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen()
      } else if (element.mozRequestFullscreen) {
        element.mozRequestFullscreen()
      } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen()
      }
    },
    exitFullscreen () {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen()
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen()
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen()
      }
    },

    handleFullScreenChange () {
      if (document.fullscreenElement) {
        // console.log('进入全屏模式')
      } else {
        // console.log('退出全屏模式')
        this.$refs.navbar.changeFullScreenStatus()
      }
    }
  }
}
</script>

<style scoped lang="scss">
@font-face {
  font-family: "AlibabaPuHuiTi";
  src: url('../assets/font/AlibabaPuHuiTi-3-85-Bold.ttf');
  font-weight: normal;
  font-style: normal;
}
.AIchat {
  width: 60px;
  height: 60px;
  //border: 1px solid #09f;
  position: fixed;
  bottom: 10px;
  cursor: pointer;
}
.AIchat img{
  width: 100%;
  height: 100%;
}
.chat-box{
  width: 60%;
  height: 100%;
  background-color: #F7FAFF;
  padding: 12px;
  border: 1px solid #D8D7DB;
  position: absolute;
  right: 0;
  z-index: 999;
}
.chat-header{
  background-color: #fff;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  border-radius: 6px;
}
.chat-header img {
  height: 32px;
  width: 32px;
}
.header-title{
  color: #1C76FD;
  font-size: 16px;
  font-family: AlibabaPuHuiTi;
}
.chat-message-box{
  height: 72%;
}
.no-message {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.chat-send-but{
  width: 50px;
  height: 30px;
  position: absolute;
  right: 30px;
  bottom: 30px;
  cursor: pointer;
}
*{
  margin: 0;
  padding: 0;
}
.main{
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background-color: #F8FAFF;
}
.mini-menu {
  border-top: 1px solid #DCDFE6;
  height: 40px;
  padding: 5px 0;
  display: flex;
  overflow: auto;
  >div{
    margin-left: 8px;
    cursor: pointer;
  }
  &::-webkit-scrollbar {
    /*滚动条整体样式*/
    width: 0px; /*高宽分别对应横竖滚动条的尺寸*/
    height: 3px;
  }
  &::-webkit-scrollbar-thumb {
    /*滚动条里面小方块*/
    border-radius: 10px;
    -webkit-box-shadow: inset 0 0 4px #c7d1da;
    /* background: #535353; */
  }
  &::-webkit-scrollbar-track {
    /*滚动条里面轨道*/
    /* -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2); */
    border-radius: 4px;
    /* background: #EDEDED; */
  }
}
.contextmenu {
   margin: 0;
   background: #fff;
   z-index: 3000;
   position: absolute;
   list-style-type: none;
   padding: 5px 0;
   border-radius: 4px;
   font-size: 12px;
   font-weight: 400;
   color: #333;
   box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, .3);
   li {
     margin: 0;
     padding: 7px 16px;
     cursor: pointer;
     &:hover {
       background: #eee;
     }
   }
 }
.send-item{
  align-self: flex-end;
  margin: 8px 16px;
  color: #fff;
  display: flex;
  flex-direction: row-reverse;
  >div{
    background: #4c84ff;
    border-radius: 5.33px;
    padding: 8px 16px;
  }
}
</style>
