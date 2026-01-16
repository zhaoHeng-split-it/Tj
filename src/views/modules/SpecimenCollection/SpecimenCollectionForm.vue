<template>
<div>
  <el-dialog
    :title="title"
    :close-on-click-modal="false"
     v-dialogDrag
    width="700px"
    :visible.sync="visible">
      <el-row :gutter="15">
        <el-table
         :data="inputForm.dataList"
         border
         v-loading="loading"
         height="300px"
         size="mini">
          <el-table-column
                  prop="groupName"
                  header-align="center"
                  align="center"
                  width="180px"
                  label="颜色">
            <template slot-scope="scope">
              <div class="yuan" :style="{'background': scope.row.bgColor}"></div>
            </template>
          </el-table-column>
            <el-table-column
               prop="sampleName"
               header-align="center"
               align="center"
               label="采集">
            </el-table-column>
            <el-table-column
               prop="groupName"
               header-align="center"
               align="center"
               label="标本名称">
            </el-table-column>
         </el-table>
      </el-row>
    <span slot="footer" class="dialog-footer">
      <el-button size="small" @click="visible = false">关闭</el-button>
      <el-button size="small" type="primary" v-if="method != 'view'" @click="doSubmit()" v-noMoreClick>采集</el-button>
    </span>
  </el-dialog>
</div>
</template>

<script>
  import specimenCollectionService from '@/api/specimenCollection/specimenCollectionService'
  export default {
    data () {
      return {
        title: '',
        method: '',
        inputForm: {
          id: '',
          dataList: []
        },
        visible: false,
        loading: false
      }
    },
    components: {
    },
    methods: {
      init (method, id) {
        this.method = method
        this.inputForm.id = id
        if (method === 'add') {
          this.title = `新建标本采集`
        } else if (method === 'edit') {
          this.title = '修改标本采集'
        } else if (method === 'gather') {
          this.title = '采集'
        }
        this.visible = true
        this.loading = false
        this.$nextTick(() => {
          this.loading = true
          specimenCollectionService.findList({
            'id': this.inputForm.id
          }).then(({data}) => {
            this.inputForm.dataList = data
            this.loading = false
          })
        })
      },
      // 表单提交
      doSubmit () {
        this.loading = true
        specimenCollectionService.updateCaijiStatus({
          recordId: this.inputForm.id,
          status: '1'
        }).then(({data}) => {
          this.visible = false
          this.$message.success(data)
          this.$emit('refreshDataList')
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      }
    }
  }
</script>
<style scoped>
.yuan{
  /*width: 20px;*/
  height: 20px;
  /*border-radius: 10px;*/
}
</style>