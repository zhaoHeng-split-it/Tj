<template>
  <div>
    <el-dialog
      title="更换主题"
      :visible.sync="visible"
      v-dialogDrag
      width="680px"
      :append-to-body="true"
    >
      <div class="theme-list flex flex-wrap">
        <div
          class="theme-item"
          v-for="(item, index) in homeImgList"
          :key="index"
        >
          <div class="theme-img">
            <img :src="item.url" />
            <div class="btn-box">
              <div class="btn-box-item" @click="handleView(index)">
                <i class="el-icon-view"></i>
              </div>
              <div class="btn-box-item" @click="handleCheck(index)">
                <i class="el-icon-circle-check"></i>
              </div>
            </div>
            <div class="check-box" v-show="checkIndex == index">
              <i class="el-icon-check"></i>
            </div>
          </div>
          <div class="theme-text">{{ item.title }}</div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button
          size="small"
          @click="visible = false"
          icon="el-icon-circle-close"
        >
          关闭
        </el-button>
        <el-button
          size="small"
          type="primary"
          icon="el-icon-circle-check"
          @click="doSubmit()"
        >
          确定
        </el-button>
      </span>
    </el-dialog>
    <div v-if="viewIndex >= 0">
      <el-dialog
        :title="homeImgList[viewIndex].title"
        :visible.sync="viewVisible"
        v-dialogDrag
        width="680px"
        :append-to-body="true"
      >
        <img
          style="width: 640px; height: 360px"
          :src="homeImgList[viewIndex].url"
          alt=""
        />
        <span slot="footer" class="dialog-footer">
          <el-button
            size="small"
            @click="closeViewDialog()"
            icon="el-icon-circle-close"
          >
            关闭
          </el-button>
          <el-button
            size="small"
            type="primary"
            icon="el-icon-circle-check"
            @click="checkViewDialog()"
          >
            选择
          </el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import userService from '@/api/sys/userService'
export default {
  data () {
    return {
      visible: false,
      homeImgList: [
        {
          url: require('@/assets/img/home/home-style-1.png'),
          title: '蓝色科技'
        }, {
          url: require('@/assets/img/home/home-style-2.png'),
          title: '多彩创意'
        }, {
          url: require('@/assets/img/home/home-style-3.png'),
          title: '简约蓝韵'
        }
      ],
      viewVisible: false,
      viewIndex: -1,
      checkIndex: this.styleType
    }
  },
  computed: {
    styleType: {
      get () {
        return this.$store.state.user.userTheme
      },
      set (val) {
        this.$store.commit('user/updateUserTheme', val)
      }
    },
    userId: {
      get () {
        return this.$store.state.user.id
      }
    }

  },
  methods: {
    init () {
      this.visible = true
      this.viewVisible = false
      this.viewIndex = -1
      this.checkIndex = this.styleType
    },
    handleView (index) {
      this.viewVisible = true
      this.viewIndex = index
    },
    closeViewDialog () {
      this.viewVisible = false
      this.viewIndex = -1
    },
    checkViewDialog () {
      this.viewVisible = false
      this.checkIndex = this.viewIndex
    },
    handleCheck (index) {
      this.checkIndex = index
      console.log(index)
    },
    doSubmit () {
      userService.updateTheme({
        id: this.userId,
        userTheme: this.checkIndex
      }).then(({ data }) => {
        this.visible = false
        this.$message.success(data)
        this.getUserInfo()
      })
    },
    getUserInfo () {
      userService.info().then(({ data }) => {
        this.$store.commit('user/updateUser', data.user)
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.theme-img {
  width: 200px;
  height: 125px;
  box-shadow: 0px 0px 2px 2px rgba(0, 0, 0, 0.1);
  border-radius: 2px;
  margin: 5px 5px;
  transition: all 0.2s linear;
  position: relative;

  img {
    width: 100%;
    border-radius: 2px;
    height: 100%;
  }
  &:hover {
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
    transform: translate3d(0, -2px, 0);
    .btn-box {
      background-color: rgba(0, 0, 0, 0.4);
      color: #000;
    }
  }
}
.btn-box {
  position: absolute;
  left: 0;
  top: 0;
  background-color: rgba(0, 0, 0, 0);
  width: 200px;
  height: 125px;
  z-index: 100;
  transition: all 0.2s;

  color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  .btn-box-item {
    font-size: 16px;
    width: 30px;
    height: 30px;
    text-align: center;
    margin: 0 5px;
    cursor: pointer;
    &:hover {
      color: #fff;
      font-size: 18px;
    }
  }
}
.check-box {
  position: absolute;
  right: 0;
  top: 0;
  width: 0;
  height: 0;
  border-top: 0px solid transparent;
  border-right: 26px solid #f56c6c;
  border-bottom: 25px solid transparent;
  border-left: 0px solid transparent;
  i {
    color: #fff;
    position: absolute;
    right: -24px;
    top: 0;
  }
}
.theme-text {
  width: 200px;
  text-align: center;
  color: #333;
  font-size: 14px;
}
.view-box {
  width: 600px;
  height: 600px;
  position: absolute;
  left: 0;
  top: 0;
  background-color: #ac0;
}
</style>