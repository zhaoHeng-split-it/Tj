<template>
  <div class="login-container">
    <div class="login-weaper">
      <div class="login-left">
        <!-- 产品LOGO -->
        <div class="logo">
<!--          <img src="@/assets/img/sys/logoCom.png" alt="" style="width: 100%; height: 100%">-->
          <!--          <el-image style="width: 100%; height: 100%" src="@/assets/img/sys/logo.png" fit="contain"></el-image>-->
        </div>
        <!-- 背景图片 -->
        <div class="bg">
          <img src="@/assets/img/sys/background.png" alt="" style="width: 100%; height: 100%">

          <!--          <el-image-->
          <!--                  style="width: 100%; height: 100%;"-->
          <!--                  src="@/assets/img/sys/background.png"-->
          <!--                  fit="contain"-->
          <!--          ></el-image>-->
        </div>
      </div>
      <div class="login-border">
        <div class="login-main">
          <h3 class="login-sub-title" style="margin-bottom: 12px">欢迎登录！体检管理系统</h3>
          <h3 class="login-sub-title">WELCOME TO LOGIN! </h3>
          <el-form size="small" ref="inputForm" :model="inputForm" :rules="rules" class="login-form" @keyup.enter.native="login()" @submit.native.prevent>
            <el-form-item prop="username">
              <el-input type="text" placeholder="请输入账号" v-model="inputForm.username">
                <!-- <i slot="prefix" class="el-input__icon el-icon-user-solid"></i> -->
                <img slot="prefix" src="@/assets/img/sys/vector.png" alt="" style="width: 16px; height: 16px; margin: auto 0" />
              </el-input>
            </el-form-item>
            <el-form-item prop="password">
                <el-input style="border: none;" :type="type" placeholder="请输入密码" v-model="inputForm.password">
                  <!-- <i slot="prefix" class="el-input__icon el-icon-female"></i> -->
                  <img slot="prefix" src="@/assets/img/sys/password.png" alt="" style="width: 16px; height: 16px; margin: auto 0" />
                  <i style="cursor: pointer;padding: 0 10px;" @click="flag = !flag" slot="suffix" :class="elIcon"></i>
                </el-input>
            </el-form-item>
            <!-- <el-form-item>
                 <el-row :gutter="10">
                   <el-col :span="8"><el-image @click="getCaptcha" :src="captchaImg" style="height:34px"></el-image></el-col>
                   <el-col :span="16">
                      <el-form-item prop="code">
                      <el-input placeholder="请输入验证码" v-model="inputForm.code"></el-input>
                      </el-form-item>
                  </el-col>
                 </el-row>
              </el-form-item> -->
            <el-form-item>
              <el-button v-noMoreClick type="success" :loading="loading" class="login-submit" @click="login">登录</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import loginServe from '@/api/sys/loginService'

export default {
  data () {
    return {
      productName: '',
      loading: false,
      captchaImg: '',
      inputForm: {
        username: '',
        password: ''
        // code: ''
      },
      flag: false,
      rules: {
        username: [{ required: true, message: '帐号不能为空', trigger: 'blur' }],
        password: [{ required: true, message: '密码不能为空', trigger: 'blur' }]
        // code: [
        //   {required: true, message: '验证码不能为空', trigger: 'blur'}
        // ]
      },
      captchaPath: ''
    }
  },
  computed: {
    type () {
      return this.flag ? 'text' : 'password'
    },
    elIcon () {
      return this.flag ? 'iconfont icon-eye' : 'iconfont icon-eye1'
    }
  },
  mounted () {
  },
  methods: {
    // 提交表单
    login () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          loginServe.login({
            ...this.inputForm
          }).then(({ data }) => {
            this.$cookie.set('token', data.token)
            const message = {
              type: 'USER_SWITCHED',
              token: data.token,
              userName: this.inputForm.username,
              timestamp: Date.now()
            };
            // 使用localStorage触发storage事件
            localStorage.setItem('_user_switch_message_', JSON.stringify(message));
            localStorage.removeItem('_user_switch_message_');
            loginServe.getMenus().then(({data}) => {
              localStorage.setItem('permissions', JSON.stringify(data.permissions || '[]')) // 权限
              localStorage.setItem('dictList', JSON.stringify(data.dictList || '[]')) // 字典
              localStorage.setItem('routerFrontList', JSON.stringify(data.routerList || '[]'))
              localStorage.setItem('allMenuFrontList', JSON.stringify(data.menuList || '[]')) // 树形遍历菜单
              localStorage.setItem('roleManuList', JSON.stringify(data.roleManuList || '[]')) // 登录人员菜单权限
              this.$router.push({ name: 'home' })
              this.$store.commit('menu/getMenuList', JSON.stringify(data.menuList || '[]'))
            })
            // this.loading = false
            console.log(data)
          }).catch(res => {
            this.loading = false
            console.log(res)
          })
        }
      })
    }
    // 获取验证码
    // getCaptcha () {
    //   this.loginService.getCode().then(({data}) => {
    //     this.captchaImg = 'data:image/gif;base64,' + data.codeImg
    //     this.inputForm.uuid = data.uuid
    //   })
    // }
  }
}
</script>

<style lang="scss" scoped>
html,
body {
  height: 100%;
  margin: 0;
  padding: 0;
}
.login-container {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  background-color: #f3f8ff;
  height: 100vh;
}
.login-weaper {
  display: flex;
  width: 100%;
  height: 100%;
}

.login-left {
  height: 100%;
  width: 64%;
  .logo {
    width: 350px;
    height: 50px;
    margin-left: 60px;
    margin-top: 80px;
  }
  ::v-deep .bg {
    height: calc(100% - 135px);
    width: 100%;
    // background-image: url('/static/img/login/background.png');
    // background-repeat: no-repeat;
    // background-position: left bottom;
    // background-size: contain;
    .el-image__inner {
      object-position: left bottom;

    }
  }
}
.login-border {
  display: flex;
  align-items: center;
  color: #fff;
  background-color: #fff;
  width: calc(100% - 64%);
  height: 100%;
}
.login-main {
  padding: 0 80px;
  width: 100%;
  box-sizing: border-box;
}
.login-sub-title {
  margin-bottom: 40px;
  font-size: 16px;
  margin-top: 0px;
  color: #1a95fa;
}

.login-submit {
  width: 100%;
  height: 45px;
  border: 1px solid #68a9f4 !important;
  background: #68a9f4 !important;
  color: #ffffffcc !important;
  font-size: 18px;
  letter-spacing: 2px;
  font-weight: 300;
  text-align: center;
  cursor: pointer;
  transition: 0.25s;
}
.el-input--small .el-input__inner {
  height: 48px !important;
  line-height: 48px !important;
}
.el-form-item--mini.el-form-item,
.el-form-item--small.el-form-item {
  margin-bottom: 40px !important;
}
.el-input__inner {
  border-color: #1a95fa !important;
}
.el-input--prefix .el-input__inner {
  padding-left: 48px !important;
}
.el-input__prefix {
  left: 16px !important;
  display: flex;
  align-items: center;
}
@media screen and (max-width: 767px) {
  .login-form {
    margin-top: 0;
  }
  .login-sub-title {
    font-size: 12px
  }
  .login-left {
    display: none;
  }
  .login-border {
    width: 100%;
  }
  .login-main {
    padding: 0 30px;
  }
}

@media (min-width: 768px) {
  .login-form {
    margin-top: 0;
  }
}

@media (min-width: 992px) {
  .login-form {
    margin-top: 10px;
  }
}
@media (min-width: 1200px) {
  .login-form {
    margin-top: 20px;
  }
}
@media (min-width: 1350px) {
  .login-form {
    margin-top: 30px;
  }
}
@media (min-width: 1600px) {
  .login-form {
    margin-top: 60px;
  }
}
</style>
