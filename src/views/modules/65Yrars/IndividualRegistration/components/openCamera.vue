<template>
  <el-dialog
      title="采集照片"
      :close-on-click-modal="false"
      :append-to-body="true"
      v-dialogDrag
      width="600px"
      class="gridDialog"
      :visible.sync="visible"
  >
    <div class="videoCamera-canvasCamera">
      <div v-if="!userPhoto">
        <video
            id="videoCamera"
            :width="videoWidth"
            :height="videoHeight"
            autoplay
        ></video>
        <canvas
            style="display: none"
            id="canvasCamera"
            :width="videoWidth"
            :height="videoHeight"
        ></canvas>
      </div>
      <div v-else>
        <img :src="userPhoto" alt="" style="width: 100%;height: 100%">
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
        <el-button
            size="small"
            @click="cancel"
        >
          取消
        </el-button>
        <el-button
            size="small"
            @click="headerCamera"
        >
          拍照
        </el-button>
        <el-button
            size="small"
            @click="refresh"
        >
          重拍
        </el-button>
        <el-button
            size="small"
            type="primary"
            :disabled="!userPhoto"
            @click="doSubmit()"
        >
          确定
        </el-button>
      </span>
  </el-dialog>
</template>

<script>
import $camera from './camera'
export default {
  data () {
    return {
      visible: false,
      videoWidth: 300,
      videoHeight: 300,
      faceOption: null,
      userPhoto: ''
    }
  },
  methods: {
    cancel () {
      this.stopCamera()
      this.visible = false
    },
    refresh () {
      this.userPhoto = ''
      this.$nextTick(() => {
        this.openCamera()
      })
    },
    headerCamera () {
      let imageBase = $camera.draw(this.faceOption)
      this.userPhoto = imageBase
      this.stopCamera()
      console.log(imageBase)
    },
    stopCamera () {
      try {
        for (let i = 0; i < this.faceOption.thisVideo.srcObject.getTracks().length; i++) {
          this.faceOption.thisVideo.srcObject.getTracks()[i].stop()
        }
      } catch (e) {
      }
    },
    init () {
      this.visible = true
      if (!this.userPhoto) {
        this.$nextTick(() => {
          this.openCamera()
        })
      }
    },
    /**
     * 2024/3/20 09:43
     * 作者：赵小赵先生
     * 打开camera
     **/
    openCamera () {
      this.faceOption = $camera.getCamera({
        videoWidth: this.videoWidth,
        videoHeight: this.videoHeight,
        thisCancas: null,
        thisContext: null,
        thisVideo: null,
        canvasId: 'canvasCamera',
        videoId: 'videoCamera'
      })
    },
    doSubmit () {
      this.$emit('submit', this.userPhoto)
      this.visible = false
    }
  }
}
</script>

<style scoped lang="scss">
.videoCamera-canvasCamera{
  width: 100%;
  height: 350px;
  background-image: url("../../../../../assets/img/cameraBGM.png");
  border: 1px solid transparent;
  div {
    width: 300px;
    margin: 25px auto;
  }
}
.gridDialog{
  ::v-deep .el-dialog__body{
    padding: 0 !important;
  }
}
</style>
