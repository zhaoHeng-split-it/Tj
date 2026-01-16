<template>
  <div :class="[sidebarFoldIndividualRegistration ? 'close-style' : 'open-style']"
    class="height-100 individual-index-left slide-style">
    <template v-if="sidebarFoldIndividualRegistration">
      <div class="individual-left-btns" style="height: 140px">
        <el-button class="btn-style" type="info" plain icon="el-icon-s-unfold" size="small" style="padding: 6px 10px"
          @click="
            sidebarFoldIndividualRegistration =
              !sidebarFoldIndividualRegistration
          ">
          <div style="margin-top: 4px">展开</div>
        </el-button>
        <el-button class="btn-style" type="primary" plain icon="el-icon-circle-plus" size="small"
          style="padding: 6px 10px" @click="handleAdd()">
          <div style="margin-top: 4px">新增</div>
        </el-button>
        <el-button class="btn-style" type="primary" plain icon="el-icon-search" size="small" @click="
            sidebarFoldIndividualRegistration =
              !sidebarFoldIndividualRegistration
          "></el-button>
      </div>
      <div class="individual-content" style="padding-left: 0">
        <div class="individual-list individual-list-close" v-loading="loading">
          <div class="flex width-100 align-center individual-item" v-for="(item, index) in dataList" :key="index + 'SQ'"
            :class="[checkID == item.id ? 'individual-action' : '']" @click="handleCheck(item)">
            <div class="individual-list-tag" :class="[
                item.archive.sex == '1' ? 'individual-tag-1' : 'individual-tag-2'
              ]"></div>
            <el-tooltip effect="dark" :disabled="isShowTooltip" :content="item.archive.realName" placement="top-start">
              <div @mouseenter.self="handleMouseenter" class="individual-list-name ellipsis-description" :style="{color: item.isEndSummary === '1' ? 'red' : ''}">
                {{ item.archive.realName || '' }}
              </div>
            </el-tooltip>
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="individual-left-btns">
        <el-button class="btn-style" type="info" plain icon="el-icon-s-fold" size="small" @click="
            sidebarFoldIndividualRegistration =
              !sidebarFoldIndividualRegistration
          ">收起列表</el-button>
        <el-button class="btn-style" type="primary" plain icon="el-icon-circle-plus" size="small"
          @click="handleAdd()">新增体检登记</el-button>
        <div class="btn-style">
          <el-input placeholder="姓名/体检编号" v-model="searchForm.search" @keyup.enter.native="refreshList" clearable
            size="small">
            <el-button slot="append" style="
                width: 40px;
                height: 100%;
                padding: 0;
                color: #fff;
                display: block;
                padding: 10px 0;
              " icon="el-icon-search" @click="getlist()"></el-button>
          </el-input>
        </div>
      </div>
      <div class="individual-search flex align-center">
        <el-checkbox style="margin-bottom: 10px;" true-label="1" v-model="searchForm.fuzzy"
                     label="模糊查询"></el-checkbox>
      </div>
      <div class="individual-search flex align-center">
        <el-radio-group v-model="searchForm.sex" size="small" class="width-100 flex justify-between"
          @input="refreshList">
          <el-radio label=""> 全部</el-radio>
          <el-radio v-for="item in $dictUtils.getDictList('DICT_SEX')" :label="item.value" :key="item.value">
            {{ item.label }}</el-radio>
        </el-radio-group>
      </div>
      <div class="individual-search">
        <el-date-picker
            style="width: 100%; margin-bottom: 10px"
            v-model="searchForm.tjDate"
            size="small"
            type="daterange"
            clearable
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            @change="refreshList"
            :picker-options="pickerOptions"
        >
        </el-date-picker>
      </div>
      <div class="individual-content">
        <div class="individual-list individual-list-open" v-loading="loading">
          <div
            v-for="(item, index) in dataList"
            :key="index + 'ZK'"
            class="flex width-100 align-center individual-item"
            :class="[checkID == item.id ? 'individual-action' : '']"
            @click="handleCheck(item)"
          >
            <div class="individual-list-name" >
              {{ item.archive.realName || '' }}
              <span v-if="item.createBy && item.createBy.id === 'qtyx_tj_sys_user_wx'" >（<span style="color: red">微</span>）</span>
              <span v-if="item.tjState === '0'" >（<span style="color: red">预</span>）</span>
            </div>
            <!-- el-icon-female -->
            <div class="individual-list-sex" :class="[
                item.archive.sex == '1'
                  ? 'el-icon-male individual-sex-1'
                  : 'el-icon-female individual-sex-2'
              ]"></div>
            <div class="individual-list-age">{{item.age}}岁</div>
            <div class="individual-list-operate flex justify-end">
              <span>个</span>
            </div>
          </div>
        </div>
        <div class="individual-page" v-if="!sidebarFoldIndividualRegistration">
          <el-pagination v-if="pageNoN" @size-change="sizeChangeHandle" @current-change="currentChangeHandle"
            :current-page="pageNo" :page-sizes="[10, 20, 50, 100]" :page-size="pageSize" :total="total"
            layout="total, prev, pager, next" size="small" small></el-pagination>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'
import _ from 'lodash'
import LeftPersonListMixins from '@/mixins/LeftPersonListMixins'

export default {
  mixins: [LeftPersonListMixins],
  data () {
    return {
      input2: '',
      radio: 3,
      radio1: '',
      searchForm: {
        search: '',
        sex: '',
        tjDate: [],
        fuzzy: '1'
      },
      tjDate: '',
      pageNoN: false,
      pageNo: 1,
      pageSize: 20,
      total: 0,
      dataList: [],
      loading: false,
      checkID: '',
      isShowTooltip: true
    }
  },
  computed: {
    sidebarFoldIndividualRegistration: {
      get () {
        return this.$store.state.common.sidebarFoldIndividualRegistration
      },
      set (val) {
        this.$store.commit('common/updateSidebarFoldIndividualRegistration', val)
      }
    }
  },
  activated () {
    this.$bus.$on('REDRESHLIST', (payload = '') => {
      this.init()
    })
    this.$bus.$on('REFRESHLIST', (payload = '') => {
      this.pageNo = 1
      this.refreshList()
    })
  },
  methods: {
    init () {
      this.checkID = ''
      this.refreshList()
    },
    getlist () {
      this.pageNoN = false
      this.$nextTick(() => {
        this.refreshList()
      })
    },
    handleMouseenter (e) {
      const target = e.target
      const targetWeight = target.scrollWidth
      const targetContentWeight = target.clientWidth
      this.isShowTooltip = !(targetWeight > targetContentWeight)
    },
    refreshList: _.throttle(function () {
      // if (this.hasPermission('archive:tjArchive:list')) {
      this.loading = true
      const personnelListTypeMap = {
        gj: '1',
        tj: '2',
        zyb: '3',
        year65: '4'
      }
      const [startDate = '', endDate = ''] = this.searchForm.tjDate || []
      IndividualRegistrationService.list({
        'current': this.pageNo,
        'size': this.pageSize,
        'tjType': '1',
        isCom: '0',
        personnelListType: personnelListTypeMap[this.$route.query.type],
        startDate: startDate,
        endDate: endDate,
        ...this.lodash.omit(this.searchForm, 'tjDate')
        // tjType: this.$route.query.tj_type
      }).then(({ data }) => {
        this.dataList = data.records
        this.total = data.total
        this.pageNoN = true
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
      // }
    }, 500),
    // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageNo = 1
      this.refreshList()
    },
    // 当前页
    currentChangeHandle (val) {
      this.pageNo = val
      this.refreshList()
    },
    handleCheck (e) {
      this.checkID = e.id
      this.$bus.$emit('QUERYBYID', {id: e.id, method: 'edit'})
    },
    handleAdd () {
      this.checkID = ''
      this.$bus.$emit('QUERYBYID', {id: '', method: 'add'})
    }
  },
  deactivated () {
    this.$bus.$off('REDRESHLIST')
  }
}
</script>

<style lang="scss" scoped>
.close-style {
  width: 90px;
}
.open-style {
  width: 300px;
}
.individual-index-left {
  background-color: #fff;
  transition: all 0.5s ease;
}
.individual-left-btns {
  height: 126px;
}
.individual-search {
  height: 30px;
}
.individual-content {
  height: calc(100% - 126px - 30px);
  padding: 6px 0 0 6px;
}
.individual-list {
  width: 100%;
  max-height: 300px;
  overflow: auto;
  scrollbar-color: #c7d1da;
  scrollbar-width: none;
  /* 更改chrom当前模块滚动条样式 */
  &::-webkit-scrollbar {
    /*滚动条整体样式*/
    width: 4px; /*高宽分别对应横竖滚动条的尺寸*/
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
  .individual-list-name {
    width: 56%;
  }
  .individual-list-sex {
    width: 10%;
    text-align: center;
  }
  .individual-list-age {
    width: 20%;
    text-align: center;
  }
  .individual-list-operate {
    width: 14%;
    span {
      display: block;
      width: 20px;
      height: 20px;
      line-height: 19px;
      font-size: 12px;
      text-align: center;
      border: 1px solid #1890ff;
      background-color: #d8ecff;
      color: #1890ff;
      border-radius: 100px;
    }
  }
}
.individual-sex-1 {
  color: #4edfff;
}
.individual-sex-2 {
  color: #ff81be;
}
.individual-tag-1 {
  background-color: #4edfff;
}
.individual-tag-2 {
  background-color: #ff81be;
}
.individual-page {
  margin-top: 10px;
  height: 40px;
}

.individual-list-open {
  .individual-item {
    margin: 3px 0;
    padding: 6px 10px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.1s;
    &:hover {
      background-color: #d8ecff;
      border-radius: 4px;
      color: #1890ff;
    }
  }
}
.individual-list-close {
  .individual-item {
    cursor: pointer;
    transition: all 0.1s;
    &:hover {
      background-color: #d8ecff;
      border-radius: 4px;
      color: #1890ff;
    }
  }
  .individual-list-tag {
    width: 7px;
    height: 7px;
    display: block;
    border-radius: 50px;
    margin: 0 0 0 4px;
    flex-shrink: 0;
  }
  .individual-list-name {
    width: calc(100% - 10px);
    font-size: 14px;
    padding: 0 0 0 8px;
    height: 32px;
    line-height: 32px;
  }
}
.slide-style {
  padding: 16px 12px;
  overflow: hidden;
}
.btn-style {
  width: 100%;
  display: block;
  margin: 0 0 10px !important;
}
.individual-action {
  background-color: #d8ecff;
  border-radius: 4px;
  color: #1890ff;
}
</style>
<style lang="scss">
.individual-index-left {
  .el-input-group__append,
  .el-input-group__prepend {
    background: #1890ff;
    padding: 0 20px 0;
    height: 100%;
    border-color: #1890ff;
  }
  .individual-search {
    .el-radio {
      margin: 0;
    }
  }
  /* .individual-content {
    .el-radio {
      margin: 0;
      display: flex !important;
      width: 100%;
      padding: 10px 0 10px 10px;
    }
    .el-radio__label {
      width: calc(100% - 14px);
    }
  } */
  .individual-page {
    .el-pagination--small .btn-next,
    .el-pagination--small .btn-prev,
    .el-pagination--small .el-pager li,
    .el-pagination--small .el-pager li.btn-quicknext,
    .el-pagination--small .el-pager li.btn-quickprev,
    .el-pagination--small .el-pager li:last-child {
      min-width: 16px;
    }
    .el-pagination .btn-next {
      padding-left: 12px;
    }
    .el-pagination .btn-prev {
      padding-right: 12px;
    }
    .el-pagination__total {
      margin-right: 6px;
    }
  }
}
.tj-state-box{
  width: 14px;
  height: 14px;
}
.expList{
  font-size: 12px;
  color: #666;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
}
.expList > div{
  display: flex;
  align-items: center;
  margin-left: 8px;
}
</style>