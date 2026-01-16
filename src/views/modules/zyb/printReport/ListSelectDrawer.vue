<template>
  <el-drawer
    title="上传日志"
    :visible.sync="visible"
    :size="drawerSize"
    @close="handleClose"
  >
    <div class="drawer-content">
      <div class="table-title">
        <span>{{$dictUtils.getDictLabel('ZYB_UPLOAD_TABLE_NAME', tableDesc.dictName, '-')}}：</span>
        <span>{{tableDesc.desc}}</span>
      </div>
      <div class="drawer-content-table">
        <el-table
          :data="tableData"
          v-loading="loading"
          size="small"
          ref="gridTable"
          height="100%"
          border
          style="width: 100%"
        >
          <el-table-column
            prop="TABLE_NAME"
            header-align="center"
            align="center"
            label="表名"
            width="140"
          >
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('ZYB_UPLOAD_TABLE_NAME', scope.row.TABLE_NAME, '-') }}
            </template>
          </el-table-column>
          <el-table-column
            prop="DESC"
            header-align="center"
            align="center"
            label="内容"
          ></el-table-column>
          <el-table-column
            prop="UUID"
            header-align="center"
            align="center"
            label="体检项目"
            width="140"
          >
            <template slot-scope="scope">
              <el-button type="text" v-if="scope.row.TABLE_NAME === 'TD_TJ_BHKSUB' && !scope.row.itemName" @click="viewItem(scope.row.UUID, scope.$index )">查看</el-button>
              <span v-else-if="scope.row.itemName">{{scope.row.itemName}}</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <div class="drawer-footer" style="margin-top: 20px; text-align: right;">
      <el-button @click="handleCancel">确认</el-button>
    </div>
  </el-drawer>
</template>

<script>
export default {
  props: {
    limit: {
      type: Number,
      default: 999
    },
    // 抽屉尺寸（ElementUI抽屉属性）
    drawerSize: {
      type: [String, Number],
      default: '80%'
    }
  },
  data () {
    return {
      visible: false,
      loading: false, // 列表加载状态
      tableData: [], // 列表数据
      mainId: '',
      tableDesc: null
    }
  },
  methods: {
    viewItem (id, index) {
      this.$http({
        url: '/item/item/queryById',
        method: 'get',
        params: {
          id: id
        }
      }).then(({data}) => {
        // this.tableData[index].itemName = data.itemName
        this.$set(this.tableData[index], 'itemName', data.itemName)
      })
    },
    init (id) {
      this.visible = true
      this.mainId = id
      this.loadListData()
    },
    // 加载列表数据
    loadListData () {
      this.loading = true
      this.$http({
        url: '/zybloginfo/tjZybLogInfo/getZybLogByID',
        method: 'get',
        params: {
          recordId: this.mainId
        }
      }).then(({data}) => {
        this.loading = false
        console.log(data)
        if (data && data.ERRORS && data.ERRORS.ERRORMAINDATA) {
          this.tableData = data.ERRORS.ERRORMAINDATA.ERRORDATAS.ERRORDATA
          this.tableDesc = {
            dictName: data.ERRORS.ERRORMAINDATA.TABLE_NAME,
            desc: data.ERRORS.ERRORMAINDATA.DESC
          }
        } else {
          this.tableData = []
        }
        console.log(this.tableData)
      })
    },
    // 取消按钮
    handleCancel () {
      this.visible = false
    },
    // 关闭抽屉（清空选中状态）
    handleClose () {
      this.visible = false
    }
  }
}
</script>

<style scoped lang="scss">
.drawer-content{
  padding: 16px;
  height: calc(100% - 46px - 50px);
  border-bottom: 1px solid #f0f0f0;
  .drawer-content-table {
    background: #fff;
    height: calc(100% - 90px);
  }
}
</style>