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
    <!-- 切换单位 -->
    <el-button v-if="unitSidebarStatus" v-noMoreClick size="small" class="custom-button btn" @click.prevent="searchUnit">切换单位</el-button>
    <el-button v-else v-noMoreClick size="small" class="custom-button btn" @click.prevent="searchUnit">切换</el-button>
    <div class="unitInfo border-primary">{{com.name || '无单位'}}</div>
    <el-date-picker
      v-if="unitSidebarStatus"
      style="width: 240px; margin-bottom: 12px"
      size="mini"
      v-model="searchForm.data" 
      type="daterange"
      clearable
      format="yyyy-MM-dd"
      value-format="yyyy-MM-dd"
      range-separator="至"
      :picker-options="pickerOptions"
      start-placeholder="体检开始日期"
      end-placeholder="体检结束日期"
      @change="searchPerson">
    </el-date-picker>
    <!-- 收缩后搜索框 -->
    <div class="search">
      <el-input v-if="unitSidebarStatus" size="mini" v-model="searchForm.realName" clearable placeholder="请输入姓名" @clear="searchPerson">
        <el-button v-noMoreClick size="mini" slot="append" icon="el-icon-search" class="custom-button" @click.prevent="searchPerson"></el-button>
      </el-input>
      <!-- <el-popover
        v-else
        placement="right-start"
        width="272"
        trigger="click">
        <el-date-picker
          style="width: 240px; margin-bottom: 12px"
          size="mini"
          v-model="searchForm.data" 
          type="daterange"
          clearable
          format="yyyy-MM-dd"
          value-format="yyyy-MM-dd"
          range-separator="至"
          :picker-options="pickerOptions"
          start-placeholder="体检开始日期"
          end-placeholder="体检结束日期"
          @change="searchPerson">
        </el-date-picker>
        <el-input size="mini" v-model="searchForm.realName" clearable placeholder="请输入姓名" @clear="searchPerson">
          <el-button v-noMoreClick size="mini" slot="append" icon="el-icon-search" class="custom-button" @click.prevent="searchPerson"></el-button>
        </el-input>
        <el-radio-group class="classification" style="margin-top: 10px" v-model="searchForm.sex" @change="searchPerson">
          <el-radio label="">全部</el-radio>
          <el-radio label="1">男性</el-radio>
          <el-radio label="0">女性</el-radio>
        </el-radio-group> -->
        <el-button v-else slot="reference" size="mini" icon="el-icon-search" class="custom-button" @click="unitSidebarStatus = !unitSidebarStatus"></el-button>
      <!-- </el-popover> -->
    </div>
    <!-- 分类 -->
    <el-radio-group v-if="unitSidebarStatus" class="classification" :style="{paddingLeft: unitSidebarStatus? '8px' :'0px'}" v-model="searchForm.sex" @change="searchPerson">
      <el-radio label="">全部</el-radio>
      <el-radio label="1">男性</el-radio>
      <el-radio label="0">女性</el-radio>
    </el-radio-group>
    <!-- 人员列表 -->
    <div class="list" v-loading="loading" :style="{height: unitSidebarStatus ? 'calc(100% - 250px)': 'calc(100% - 200px)'}">
      <el-radio-group :class="['radio', unitSidebarStatus ? '': 'custom-radio']" v-model="id" @change="switchUnit">
        <template v-if="unitSidebarStatus">
          <el-radio  v-for="(item, index) in dataList" :key="index" :label="item.id" style="display: flex">
            <div class="person-info">
              <div class="name">
                {{ item.archive && item.archive.realName}}
              </div>
              <div
                class="sex"
                :class="[
                  item.archive && item.archive.sex % 2 != 0
                    ? 'el-icon-male male'
                    : 'el-icon-female female'
                ]"
              ></div>
              <div class="age">{{item.age}}岁</div>
              <div class="type">
                <!-- <span v-if="item.isGetReport == 1" class="sign getter">领</span> -->
                <span v-if="item.isCom === '0'" class="sign">个</span>
                <span v-else class="sign">团</span>
              </div>
            </div>
          </el-radio>
        </template>
        <template v-else >
          <el-tooltip v-for="(item, index) in dataList" :key="item.id" class="item" effect="dark" :content="item.archive.realName" placement="right">
            <el-radio :key="index" :label="item.id">{{ item.archive && item.archive.realName }}</el-radio>
          </el-tooltip>
        </template>
      </el-radio-group>
      <el-pagination
        class="pagecontrol"
        v-if="unitSidebarStatus"
        samll
        :hide-on-single-page="true"
        @current-change="currentChangeHandle"
        :current-page="pageNo"
        :page-size="pageSize"
        :pager-count="pageCount"
        :total="total"
        layout="total, ->, prev, pager, next">
      </el-pagination>
      <div v-else style="text-align:center">
        <el-button :disabled="pageNo == 1" type="text" icon="el-icon-arrow-left" @click="changeDate(1)"></el-button>
        <el-button :disabled="pageNo == pageSizeCount" type="text" icon="el-icon-arrow-right" @click="changeDate(-1)"></el-button>
      </div>
    </div>
    <!-- 插槽来自定义组件最下方功能区域extend为展开插槽 extend_shrink为缩小插槽 传入时携带footer类名-->
    <div v-if="unitSidebarStatus">
      <slot name="extend"></slot>
    </div>
    <div v-else>
      <slot name="extend_shrink"></slot>
    </div>
    <customGridSelect
      ref="customGridSelect"
      title="选择单位"
      placeholder="选择单位"
      labelName = 'name'
      labelValue = 'id'
      :value = "com.id"
      size="small"
      :limit = '1'
      @getValue='getValue'
      :columns="[
            {
              prop: 'name',
              label: '单位名称'
            }, {
              prop: 'code',
              label: '单位编号'
            }
          ]"
      :searchs="[
            {
              prop: 'name',
              label: '单位名称'
            }
          ]"
      dataListUrl="/company/company/list"
      queryEntityUrl="/company/company/queryById"
    ></customGridSelect>
  </div>
</template>

<script>
import customGridSelect from '@/components/gridSelectDialog/index'
export default {
  data () {
    return {
      searchForm: {
        realName: '',
        sex: '',
		tjType: this.$route.query.tj_type,
        data: []
      },
      com: {},
      id: '',
      dataList: [],
      loading: false,
      pageNo: 1,
      pageSize: 10,
      total: 0,
      pageCount: 5,
      visible: false,
      pageSizeCount: 0,
      // 日期选择器
      pickerOptions: {
        shortcuts: [{
          text: '今天',
          onClick (picker) {
            const end = new Date()
            const start = new Date()
            start.setTime(start.getTime())
            picker.$emit('pick', [start, end])
          }
        }, {
          text: '昨天',
          onClick (picker) {
            const end = new Date()
            const start = new Date()
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 1)
            picker.$emit('pick', [start, end])
          }
        }, {
          text: '最近一周',
          onClick (picker) {
            const end = new Date()
            const start = new Date()
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
            picker.$emit('pick', [start, end])
          }
        }, {
          text: '最近一个月',
          onClick (picker) {
            const end = new Date()
            const start = new Date()
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
            picker.$emit('pick', [start, end])
          }
        }, {
          text: '最近三个月',
          onClick (picker) {
            const end = new Date()
            const start = new Date()
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
            picker.$emit('pick', [start, end])
          }
        }]
      }
    }
  },
  activated () {
    this.getPersonList()
  },
  components: {
    customGridSelect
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
    getValue (value) {
      this.id = ''
      if (value) {
        this.com = value
      } else {
        this.com = {}
      }
      this.getPersonList()
    },
    // 获取人员
    getPersonList () {
      this.loading = true
      let inputForm = this.lodash.omit(this.searchForm, 'data')
      const personnelListTypeMap = {
        gj: '1',
        tj: '2',
        zyb: '3',
        year65: '4'
      }
      this.$http({
        url: `/record/tjRecord/getLeftPersonList`,
        method: 'get',
        params: {
          'current': this.pageNo,
          'size': this.pageSize,
          'com.id': this.com && this.com.id,
          'beginTjDate': this.searchForm.data && this.searchForm.data[0],
          'endTjDate': this.searchForm.data && this.searchForm.data[1],
          ...inputForm,
          personnelListType: personnelListTypeMap[this.$route.query.type]
        }
      }).then(({ data }) => {
        this.dataList = data.records
        this.total = data.total
        let pageSize = Math.ceil(this.total / this.pageSize)
        this.pageSizeCount = pageSize
        this.id = this.id || (data.records[0] && data.records[0].id)
        this.switchUnit()
      })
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
    // 切换单位
    searchUnit () {
      this.$refs.customGridSelect.init()
    },
    // 搜索人员
    searchPerson () {
      this.id = ''
      this.getPersonList()
    },
    // 切换人员
    switchUnit () {
      this.$emit('refreshDate', this.id)
    },
    // 当前页
    currentChangeHandle (val) {
      this.pageNo = val
      this.id = ''
      this.getPersonList()
    }
  },
  created () {
    this.getPersonList()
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
  .unitInfo {
    height: 30px;
    width: 100%;
    margin-bottom: 12px;
    padding: 0 4px;
    line-height: 30px;
    text-align: center;
    white-space: nowrap;  
    overflow: hidden;  
    text-overflow: ellipsis;
    background-color: #E6F0FF;
    color: #548AFF;
    font-size: 14px;
  }
  .btn {
    width: 100%;
    margin-bottom: 12px;
    border-radius: 6px;
  }
  .search{
    margin-bottom: 12px;
    text-align: center;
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
    overflow-y: auto;
    width: 100%;
    .radio {
      width: 100%;
      overflow: hidden;
      ::v-deep .el-radio {
        margin-right: 0px;
        display: block;
        margin-bottom: 10px;
        padding: 4px 1px 4px 8px;
        .el-radio__label {
          width: calc(100% - 14px);
        }
      }
      ::v-deep .is-checked {
        color: #000;
        background-color: #EEF3FF;
        border-radius: 4px;
        display: flex;
        align-items: center;
      }
    }
    .person-info {
      display: flex;
      align-items: center;
      .name {
        width: 30%;
        overflow: hidden;
      }
      .sex {
        width: 10%;
        text-align: center;
      }
      .age {
        width: 20%;
        text-align: center;
      }
      .type {
        width: 35%;
        text-align: right;
      }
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
    ::v-deep .pagecontrol {
      .el-pager {
        li {
          min-width: 16px !important;
        }
      }
      .btn-prev {
        padding-right: 0px !important;
      }
    }
    ::v-deep .pagecontrol {
      .el-pager {
        li {
          min-width: 20px !important;
        }
      }

      .btn-prev {
        padding: 0 0 0 12px;
      }

      .btn-next {
        padding: 0 12px 0 0;
      }
    }
  }
  .footer {
    position: absolute;
    bottom: 16px;
    width: calc(100% - 32px);
    // height: 30px;
    line-height: 30px;
    text-align: center;
    color: #548AFF;
    // font-size: 14px;
    overflow: hidden;
    transition: all 0.5s ease;
    cursor: pointer;
  }
}
.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}
.sign {
  display: inline-block;
  width: 22px;
  height: 22px;
  border-radius: 11px;
  line-height: 20px;
  text-align: center;
  color: #20F2FF;
  border: 1px solid #20F2FF;
}
.getter {
  color: #E8684A;
  background-color: #FFE4DE;
  border: 1px solid #E8684A;
  margin-right: 8px;

}
.male {
  color: #4edfff;
}
.female {
  color: #ff81be;
}
.el-pagination {
  padding: 0 !important;
}
</style>