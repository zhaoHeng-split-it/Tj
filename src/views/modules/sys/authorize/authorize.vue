<template>
  <div class="login-container">
    <div class="login-weaper">
      <div class="login-left">
        <!-- 产品LOGO -->
        <div class="logo">
          <img src="@/assets/img/sys/logoCom.png" alt="" style="width: 100%; height: 100%">
          <!--          <el-image style="width: 100%; height: 100%" src="@/assets/img/sys/logo.png" fit="contain"></el-image>-->
        </div>
        <!-- 背景图片 -->
        <div class="bg">
          <img src="@/assets/img/sys/background.png" alt="" style="width: 100%; height: 100%">
        </div>
      </div>
      <div class="login-border">
        <div class="login-main">
          <span class="login-sub-title">没有配置license </span>
          <el-form size="small" ref="inputForm" :model="inputForm"  class="login-form" @keyup.enter.native="login()" @submit.native.prevent label-width="80px">
            <el-form-item label="机器码：">
              <span style="color: #333">{{machineCode}}</span>
            </el-form-item>
            <el-form-item prop="csmKey" label="授权码：">
              <el-input placeholder="请输入授权码" v-model="inputForm.csmKey">
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-button v-noMoreClick type="success" :loading="loading" class="login-submit" @click="login">授权</el-button>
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
      inputForm: {
        csmKey: ''
      },
      loading: false,
      machineCode: ''
    }
  },
  mounted () {
    this.machineCode = this.$route.query.machineCode
  },
  methods: {
    // 提交表单
    login () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          this.$http({
            url: '/sys/sysConfig/saveCsm',
            method: 'post',
            data: {
              csmKey: this.inputForm.csmKey
            }
          }).then(({data}) => {
              this.loading = false
              this.$message.success(data)
              this.$router.back()
          }).catch((err)=>{
						this.loading = false
						this.$message.error(err)
					})
        }
      })
    }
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
  color: red;
  text-shadow: 0 0 2px #686868, 0 1px 1px #fff, 0 2px 1px #fff, 0 3px 1px #fff, 0 4px 1px #fff, 0 5px 1px #fff, 0 6px 1px #fff, 0 7px 1px #777, 0 8px 3px #fff, 0 9px 5px #fff, 0 10px 7px #fff, 0 11px 9px #fff, 0 12px 11px #fff, 0 13px 15px #fff;
  text-align: center;
  font-family: cursive;
  font-size: 50px;
  font-weight: 700;
  line-height: 100px;
  letter-spacing: 5px;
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
    color: red;
    text-shadow: 0 0 2px #686868, 0 1px 1px #fff, 0 2px 1px #fff, 0 3px 1px #fff, 0 4px 1px #fff, 0 5px 1px #fff, 0 6px 1px #fff, 0 7px 1px #777, 0 8px 3px #fff, 0 9px 5px #fff, 0 10px 7px #fff, 0 11px 9px #fff, 0 12px 11px #fff, 0 13px 15px #fff;
    text-align: center;
    font-family: cursive;
    font-size: 50px;
    font-weight: 700;
    line-height: 100px;
    letter-spacing: 5px;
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
