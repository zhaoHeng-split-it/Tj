<!-- 通用侧边搜索栏 -->
<template>
  <div class="pages1">
    <!-- 控制展开收缩 -->
    <div v-if="unitSidebarStatus" class="control" @click="unitSidebarStatus = !unitSidebarStatus">
      <i class="el-icon-s-fold"></i>
      <span>  收起列表</span>
    </div>
    <div v-else class="control control1" @click="unitSidebarStatus = !unitSidebarStatus">
      <i class="el-icon-s-unfold"></i>
      <div>展开</div>
    </div>
    <!-- 搜索框 -->
    <div class="search">
      <el-input v-if="unitSidebarStatus" size="mini" v-model="searchForm.name" clearable placeholder="请输入单位名称">
        <el-button v-noMoreClick size="mini" slot="append" icon="el-icon-search" class="custom-button" @click.prevent="searchUnit"></el-button>
      </el-input>
      <!-- <el-popover
        v-else
        placement="right-start"
        width="300"
        trigger="click">
        <el-input size="mini" v-model="searchForm.name" clearable placeholder="请输入单位名称">
          <el-button v-noMoreClick size="mini" slot="append" icon="el-icon-search" class="custom-button" @click.prevent="searchUnit"></el-button>
        </el-input> -->
        <el-button v-else slot="reference" size="mini" icon="el-icon-search" class="custom-button" @click="unitSidebarStatus = !unitSidebarStatus"></el-button>
      <!-- </el-popover> -->
    </div>
    <!-- 单位列表 -->
    <div class="list" v-loading="loading" :style="{height: unitSidebarStatus ? 'calc(100% - 170px)': 'calc(100% - 200px)'}">
      <el-radio-group :class="['radio', unitSidebarStatus ? '': 'custom-radio']" v-model="comId" @change="switchUnit">
        <template v-if="unitSidebarStatus">
          <el-radio class="radio_list" v-for="(item, index) in dataList" :key="index" :label="item.id">
            <span class="unit_name">{{item.name}}</span>
            <span class="sign">团</span>
          </el-radio>
        </template>
        <template v-else>
          <el-tooltip v-for="(item, index) in dataList" :key="item.id" class="item" effect="dark" :content="item.name" placement="right">
            <el-radio :key="index" :label="item.id">{{ item.name }}</el-radio>
          </el-tooltip>
        </template>
      </el-radio-group>
    </div>
     <el-pagination
        class="pagecontrol"
        v-if="unitSidebarStatus"
        small
        :hide-on-single-page="true"
        @current-change="currentChangeHandle"
        :current-page="pageNo"
        :page-size="pageSize"
        :pager-count="pageCount"
        :total="total"
        layout="->, prev, pager, next">
      </el-pagination>
      <div v-else style="text-align:center">
        <el-button :disabled="pageNo == 1" type="text" icon="el-icon-arrow-left" @click="changeDate(1)"></el-button>
        <el-button :disabled="pageNo == pageSizeCount" type="text" icon="el-icon-arrow-right" @click="changeDate(-1)"></el-button>
      </div>
    <div v-if="unitSidebarStatus" class="footer border-primary" @click="recover">单位回收站</div>
    <div v-else class="footer border-primary" @click="recover">回收站
      <!-- <svg t="1703743251433" class="icon" viewBox="0 0 1027 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1725" width="16" height="16"><path d="M38.771627 310.656a36.608 36.608 0 1 1 0-73.130667h220.117333a255.957333 255.957333 0 0 1 510.634667 0h220.074666a36.608 36.608 0 1 1 0 73.130667h-76.288L850.37696 919.296c-6.272 59.605333-53.205333 104.661333-109.056 104.661333H287.006293c-55.850667 0-102.784-45.098667-108.928-104.661333L114.931627 310.656H38.771627z m212.053333 599.978667a37.546667 37.546667 0 0 0 36.224 34.901333h454.229333a37.546667 37.546667 0 0 0 36.352-34.901333l62.122667-599.936H188.531627l62.293333 599.936zM696.13696 237.482667a182.826667 182.826667 0 0 0-363.904 0h363.904z m-64.938667 566.997333l-43.904-73.130667h53.504l-63.36-109.781333 41.472-74.581333 116.992 202.624a36.608 36.608 0 0 1-31.744 54.869333h-72.96z m-73.088 0H324.126293a36.48 36.48 0 0 1-31.658666-54.869333l36.48-63.189334 85.290666-1.450666-26.752 46.378666h126.72l43.904 73.130667z m24.277334-320.810667l-41.472 74.624L514.163627 511.914667l-63.36 109.696-85.248 1.493333 116.906666-202.666667a36.522667 36.522667 0 0 1 63.317334 0l36.608 63.232z" p-id="1726" fill="#548AFF"></path></svg> -->
    </div>
    <!-- 单位回收站 -->
    <UnitRecycleBinDialog ref="unitRecycleBinDialog" @refreshDataList="getDataList"></UnitRecycleBinDialog>
  </div>
</template>

<script>
import UnitRecycleBinDialog from './UnitRecycleBinDialog'
import groupInspectionservice from '@/api/groupInspection/groupInspectionService'
export default {
  data () {
    return {
      searchForm: {
        name: ''
      },
      type: '0',
      comId: '',
      dataList: [],
      loading: false,
      pageNo: 1,
      pageSize: 10,
      total: 0,
      pageCount: 5,
      pageSizeCount: 0
    }
  },
  components: {
    UnitRecycleBinDialog
  },
  computed: {
    unitSidebarStatus: {
      get () {
        return this.$store.state.common.unitSidebarStatus
      },
      set (val) {
        this.$store.commit('common/UPDATE_UNITSIDEBAR', val)
      }
    }
  },
  watch: {},
  methods: {
    // 获取单位数据
    async getDataList () {
      this.loading = true
      let zybComName = ''
      if (this.$route.query.type === 'zyb') { // 从职业病进入
        zybComName = '1'
      }
      // const personnelListTypeMap = {
      //   gj: '1',
      //   tj: '2',
      //   zyb: '3',
      //   year65: '4'
      // }
      let {data} = await groupInspectionservice.list({
        'delFlag': '0',
        'current': this.pageNo,
        'size': this.pageSize,
        'zybComName': zybComName,
        ...this.searchForm,
        // personnelListType: personnelListTypeMap[this.$route.query.type]
      })
      this.dataList = data.records
      this.total = data.total
      let pageSize = Math.ceil(this.total / this.pageSize)
      this.pageSizeCount = pageSize
      if (this.dataList[0]) {
        this.comId = this.dataList[0].id
        this.switchUnit()
      }
      this.loading = false
    },
    changeDate (val) {
      let pageSize = this.pageSizeCount
      let page = this.pageNo - val
      if (page < 1) {
        page = 1
      } else if (page > pageSize) {
        page = pageSize
      }
      this.currentChangeHandle(page)
    },
    // 当前页
    currentChangeHandle (val) {
      this.pageNo = val
      this.comId = ''
      this.getDataList()
    },
    // 搜索单位
    searchUnit () {
      this.getDataList()
    },
    // 切换单位
    switchUnit () {
      this.$bus.$emit('TRANSFERUNIT', {comId: this.comId})
    },
    recover () {
      this.$refs.unitRecycleBinDialog.init()
    }
  },
  async activated () {
    await this.getDataList()
    this.switchUnit()
  },
  mounted () {
  }
}
</script>
<style lang="less" scoped>
.pages1 {
  width: 100%;
  height: 100%;
  padding: 16px;
  position: relative;
  background-color: transparent;
  overflow: hidden;
  .control {
    background-color: #F6F6F6;
    color: #868686;
    border-radius: 4px;
    font-size: 14px;
    height: 30px;
    line-height: 30px;
    text-align: center;
    margin-bottom: 12px;
    cursor: pointer;
  }
  .control1 {
    height: 62px;
  }
  .search{
    margin-bottom: 12px;
    text-align: center;
    // ::v-deep .el-input__inner {
    //   height: 30px !important;
    //   line-height: 30px !important;
    // }
  }
  .classification {
    font-size: 14px;
    margin-bottom: 12px;
    width: 100%;
    overflow: hidden;
    display: flex;
    ::v-deep .el-radio {
      margin:10px 0px 10px 10px;
    }
  }
  .list {
    overflow: hidden;
    width: 100%;
    .radio {
      width: 100%;
      height: 100%;
      ::v-deep .el-radio {
        margin-right: 0px;
        display: flex;
        align-items: center;
        margin-bottom: 10px;
        padding: 4px 1px 4px 8px;
        .el-radio__label {
          display: flex;
          align-items: center;
          width: calc(100% - 14px);
        }
      }
      ::v-deep .is-checked {
        color: #000;
        background-color: #EEF3FF;
        border-radius: 4px;
      }
    }
    ::v-deep .circular {
      scale: 0.5;
    }
       /* 更改chrom当前模块滚动条样式 */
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
  .footer {
    position: absolute;
    bottom: 16px;
    width: calc(100% - 32px);
    height: 30px;
    line-height: 30px;
    text-align: center;
    color: #548AFF;
    font-size: 14px;
    overflow: hidden;
    transition: all 0.5s ease;
    cursor: pointer;
  }
}
.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}
.unit_name {
  width: calc(100% - 25px);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sign {
  float: right;
  width: 20px;
  height: 20px;
  border-radius: 11px;
  line-height: 20px;
  text-align: center;
  color: #20F2FF;
  border: 1px solid #20F2FF;
}
// .custom-radio {
//   ::v-deep .el-radio {
//     .el-radio__input {
//       display: none;
//     }
//     .el-radio__label {
//       padding-left: 0;
//     }
//   }
// }
</style>