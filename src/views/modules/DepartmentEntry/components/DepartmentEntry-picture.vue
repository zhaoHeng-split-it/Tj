// 科室录入-图片的查看和编辑
<template>
  <div>
    <el-dialog
      :title="title"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
      append-to-body
    >
      <el-form v-if="type === 'havePicture'" :model="inputForm" ref="inputForm" v-loading="loading" :class="method==='view'?'readonly':''"  :disabled="method==='view'"
             label-width="">
        <el-row  :gutter="15">
          <el-col :span="24">
            <el-form-item prop="photo" class="img" :rules="[]">
<!--              <img v-for="item in imageBase64" class="base64-image" :src="item.url" alt="">-->
              <!-- :class="{hide:imghideUpload}" :on-change="imgChange" :on-exceed="exceed"-->
              <el-upload ref='photo'
                :class="{hide:imghideUpload}"
                :action="`${this.$http.BASE_URL}/file/upload?uploadPath=departmentEntry/photo/${inputForm.id}/${inputForm.ident}`"
                list-type="picture-card"
                :on-success="successphoto"
                multiple
                :file-list="photoList"
                :on-preview="handlePictureCardPreview"
                :on-remove="handleRemove">
                <i class="el-icon-plus"></i>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div v-if="type === 'noMark'" class="noPicture">
        该项目没有项目标识
      </div>
      <div v-if="type === 'noPicture'" class="noPicture">
        暂无图片
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button
          size="small"
          type="primary"
          v-if="method !== 'view' && type !== 'noMark'"
          @click="doSubmit()"
          v-noMoreClick
          >确定</el-button
        >
      </span>
    </el-dialog>
    <el-dialog :visible.sync="dialogVisible" append-to-body title="查看图片">
      <img width="100%" :src="dialogImageUrl" alt="">
    </el-dialog>
  </div>
</template>

<script>
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
export default {
  components: {
  },
  data () {
    return {
      imghideUpload: true,
      title: '',
      method: '',
      // 展示当前弹窗
      visible: false,
      loading: false,
      type: '', // 展示内容
      photoList: [],
      imageBase64: [],
      inputForm: {
        id: '',
        ident: '', // 标识
        photo: '',
        groupId: ''
      },
      baseUrl: '',
      dialogImageUrl: '',
      dialogVisible: false
    }
  },
  computed: {
    getImgBaseUrl () {
      if (process.env.NODE_ENV === 'production') {
        return `/file/upload?uploadPath=departmentEntry/photo/${this.inputForm.id}/${this.inputForm.ident}`
      } else {
        return `${this.$http.BASE_URL}/file/upload?uploadPath=departmentEntry/photo/${this.inputForm.id}/${this.inputForm.ident}`
      }
    }
  },
  created () {
    this.baseUrl = process.env.VUE_APP_SERVER_URL
  },
  methods: {
    handlePictureCardPreview (file) {
      this.dialogImageUrl = file.url
      this.dialogVisible = true
    },
    init (method, id, ident, groupId) {
      this.visible = true
      this.photoList = []
      this.inputForm.photo = ''
      this.method = method
      if (method === 'edit') {
        this.title = '图片列表'
      } else if (method === 'view') {
        this.title = '图片列表'
      }
      this.$nextTick(() => {
        if (ident && ident.length > 0) { // 该项目存在标识，调用接口
          this.inputForm.id = id
          this.inputForm.ident = ident
          this.inputForm.groupId = groupId
          this.getDataList()
        } else { // 该项目没有标识，直接展示无标识
          this.type = 'noMark'
        }
      })
    },
    getDataList () {
      this.loading = true
      departmentEntryService.pictureList({
        'record.id': this.inputForm.id,
        itemIdent: this.inputForm.ident
      }).then(({ data }) => { // 该项目有图片或者是编辑，展示上传组件
        if (this.method === 'edit' || (data.records && data.records.length > 0)) {
          this.type = 'havePicture'
          this.photoList = data.records.map((item) => {
            return {
              url: item.reportPath
            }
          })
        } else { // 查看状态且没有图片，展示：暂无图片
          this.type = 'noPicture'
        }
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    // 文件上传成功时的钩子
    successphoto (response, file, fileList) {
      this.inputForm.photo = fileList.map(
          (item) =>
          item.response || item.url
        )
        .join(',')
      // departmentEntryService.saveImage({
      //   record: {
      //     id: this.inputForm.id
      //   },
      //   itemIdent: this.inputForm.ident,
      //   reportPath: this.inputForm.photo,
      //   groupId: this.inputForm.groupId
      // }).then(({data}) => {
      //   this.$message({
      //     showClose: true,
      //     message: data,
      //     type: 'success'
      //   })
      //   this.getDataList()
      // })
    },
    // 文件超出个数限制时的钩子
    exceed () {
      this.$message.error('您最多只能上传1张')
    },
    // 删除图片
    handleRemove (file, fileList) {
      this.inputForm.photo = fileList.map(
          (item) =>
          item.response || item.url
        )
        .join(',')
    },
    // 保存
    doSubmit () {
      this.loading = true
      let photo = this.inputForm.photo.split(',').map(item => item.replace(this.baseUrl, '')).join(',')
      departmentEntryService.saveImage({
        record: {
          id: this.inputForm.id
        },
        itemIdent: this.inputForm.ident,
        reportPath: photo,
        groupId: this.inputForm.groupId
      }).then(({ data }) => {
        this.$message({
          showClose: true,
          message: data,
          type: 'success'
        })
        this.visible = false
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    handleClose () {
      this.visible = false
    }
  }
}
</script>

<style lang="scss" scoped>
.noPicture{
  width: 100%;
  height: 100px;
  line-height: 100px;
  text-align: center;
  font-weight: 900;
  font-size: 30px;
  color: chocolate;
}
// 取出组件的过渡效果，这样就不会跳出来上次的图片，避免出现图片跳动
::v-deep .el-upload-list__item {
  transition: none !important;
}
.base64-image{
  border: 1px solid #c0ccda;
  border-radius: 6px;
  box-sizing: border-box;
  width: 148px;
  height: 148px;
  margin: 0 8px 8px 0;
}
</style>