<template>
  <!-- 体检历次对比 -->
  <div>
    <el-drawer
      :visible.sync="visible"
      size="72%"
      :withHeader="false"
      :modal="isModal"
      class="el-drawer-self"
      :before-close="handleBeforeClose"
      :destroy-on-close="true"
      append-to-body
    >
      <div class="height-100 width-100">
        <div class="drawer-header flex justify-between">
          <div class="drawer-header-title">体检记录历次对比</div>
          <div class="drawer-header-close" @click="handleClose">
            <i class="el-icon-close"></i>
          </div>
        </div>
        <div class="drawer-content" v-loading="loading">
          <vxe-table
            border="full"
            auto-resize
            resizable
            height="auto"
            :loading="loading"
            size="small"
            ref="table"
            show-header-overflow
            highlight-hover-row
            :menu-config="{}"
            :print-config="{}"
            :import-config="{}"
            :export-config="{}"
            :sort-config="{ remote: true }"
            :data="dataList"
            :checkbox-config="{}"
            header-align="center"
            align="center"
          >
            <vxe-column fixed="left" type="seq" width="40"></vxe-column>
            <vxe-column
              fixed="left"
              field="itemName"
              min-width="180"
              title="项目名称"
            >
            </vxe-column>
            <vxe-column
              v-for="(column, index) in columnList"
              :title="column"
              :key = index
              :field="column"
              min-width="200"
            >
            </vxe-column>
            <!-- <vxe-table-colgroup v-for="i in columns" :title="i.title">
              <vxe-column
                v-for="item in i.children" :title="item.field" :field='item.field'
                width="300px"
              >
              </vxe-column>
            </vxe-table-colgroup> -->
          </vxe-table>
        </div>
        <div class="drawer-footer flex justify-center align-center">
          <div class="drawer-footer-btns">
            <el-button type="primary" size="small" @click="print()"
              >打印</el-button
            >
            <el-button type="primary" size="small" @click="exports()"
              >导出</el-button
            >
            <el-button plain size="small" @click="handleClose()"
              >关闭</el-button
            >
          </div>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import personnelRecordService from '@/api/personnelRecord/personnelRecordService'
export default {
  data () {
    return {
      // 展示当前抽屉-选择套餐
      visible: false,
      // 是否展示当前抽屉的遮罩层
      isModal: true,
      filesId: '',
      dataList: [],
      loading: false,
      columnList: [],
      columns: []
    }
  },
  methods: {

    // 档案ID，进入入口参数（根据 入口+id 请求不同的接口）
    init (id) {
      this.visible = true
      this.$nextTick(() => {
        this.filesId = id
        this.refreshList()
      })
    },
    refreshList () {
      this.loading = true
      personnelRecordService.findResultList({
        ids: this.filesId
      }).then(({ data }) => {
        /* let columnList = []
        let arr = []
        if (data.length > 0) {
          columnList = Object.keys(data[0]).filter(item => {
            return item !== 'itemName'
          })
          for (let index = 0; index < columnList.length; index++) {
            const element = columnList[index]
            arr.push({ field: element, title: element })
          }
        }
        this.columns = [
          {
            title: '基本信息',
            children: arr
          },
          {
            title: '测试信息',
            children: arr
          }
        ]
        console.log(arr) */
        let columnList = []
        if (data.length > 0) {
          columnList = Object.keys(data[0]).filter(item => {
            return item !== 'itemName'
          })
        }
        this.columnList = columnList
        this.dataList = data
        this.loading = false
      }).catch(() => {

      })
    },

    // 登记体检弹窗
    handleBeforeClose (done) { },
    // 关闭弹窗
    handleClose () {
      this.visible = false
    },
    print () {
      // this.$refs.table.openPrint() // 高级打印
      this.$refs.table.print()
    },
    exports () {
      this.$refs.table.openExport()
      // this.$utils.download('/activitymanage/activityrequest/activityManagement/export')
      /* personnelRecordService.expTaxation({
        ids: this.columnList.join(',')
      }).then((response) => {
        this.exportFile(response.data, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', '111')
      }).catch(() => {

      }) */
    },
    exportFile (data, type, fileName) {
      let blob = new Blob([data], {
        // type类型后端返回来的数据中会有，根据自己实际进行修改
        // 表格下载为 application/xlsx，压缩包为 application/zip等，

        type: type
      })
      let filename = fileName
      if (typeof window.navigator.msSaveBlob !== 'undefined') {
        window.navigator.msSaveBlob(blob, filename)
      } else {
        var blobURL = window.URL.createObjectURL(blob)
        // 创建隐藏<a>标签进行下载
        var tempLink = document.createElement('a')
        tempLink.style.display = 'none'
        tempLink.href = blobURL
        tempLink.setAttribute('download', filename)
        if (typeof tempLink.download === 'undefined') {
          tempLink.setAttribute('target', '_blank')
        }
        document.body.appendChild(tempLink)
        tempLink.click()
        document.body.removeChild(tempLink)// 移除dom元素
        window.URL.revokeObjectURL(blobURL)// 释放bolb内存
      }
    }

  }
}
</script>

<style lang="scss" scoped>
.drawer-header {
  padding: 12px 16px;
  font-weight: 600;
  border-bottom: 1px solid #f0f0f0;
  .drawer-header-title {
    color: #242424;
  }
  .drawer-header-close {
    color: rgba($color: #000000, $alpha: 0.9);
    font-size: 16px;
  }
}
.drawer-content {
  padding: 16px;
  height: calc(100% - 46px - 50px);
  border-bottom: 1px solid #f0f0f0;
}
.drawer-footer {
  padding: 0 16px;
  height: 50px;
}
</style>