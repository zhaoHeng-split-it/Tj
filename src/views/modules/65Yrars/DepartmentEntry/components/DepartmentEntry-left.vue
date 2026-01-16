// 科室录入-左侧内容
<template>
  <div
    :class="[departmentEntrySide ? 'close-style' : 'open-style']"
    class="height-100 department-index-left slide-style"
  >
    <template v-if="departmentEntrySide">
      <div class="department-btns" style="height: 140px">
        <el-button
          class="btn-style"
          type="info"
          plain
          icon="el-icon-s-unfold"
          size="small"
          style="padding: 6px 10px"
          @click="
            departmentEntrySide =
              !departmentEntrySide
          "
          ><div style="margin-top: 4px">展开</div></el-button
        >
        <el-button
          class="btn-style"
          type="primary"
          plain
          icon="el-icon-location-outline"
          size="small"
          style="padding: 6px 10px"
          @click="
            departmentEntrySide =
              !departmentEntrySide
          "
          ><div style="margin-top: 4px">切换单位</div></el-button
        >
        <el-button
          class="btn-style"
          type="primary"
          plain
          icon="el-icon-search"
          size="small"
          @click="
            departmentEntrySide =
              !departmentEntrySide
          "
        ></el-button>
      </div>
      <div class="department-content">
        <div class="department-list department-list-close" v-loading="loading">
          <div
            class="flex width-100 align-center"
            v-for="(item, index) in dataList"
            :key="index + 'SQ'"
          >
            <div
              class="department-list-tag"
              :class="[
                index % 2 == 0 ? 'department-tag-1' : 'department-tag-2'
              ]"
            ></div>
            <div class="department-list-name ellipsis-description">
              {{ item.archive && item.archive.realName || '' }}
            </div>
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="department-btns">
        <el-button
          class="btn-style"
          type="info"
          plain
          icon="el-icon-s-fold"
          size="small"
          @click="
            departmentEntrySide =
              !departmentEntrySide
          "
          >收起列表</el-button
        >
        <el-button
          class="btn-style"
          type="primary"
          size="small"
          @click="searchUnit()"
          >切换单位</el-button
        >
        <el-button
          class="btn-style"
          type="primary"
          style="background: #e6f0ff;border: 1px solid #548aff;color: #548aff;cursor: default;"
          size="small"
          >{{com.name ? com.name : '请选择单位'}}</el-button
        >
        <!-- @keyup.enter.native：按下回车键进行查询 -->
        <div class="btn-style">
          <el-input
            placeholder="姓名/体检编号"
            v-model="searchForm.search"
            @keyup.enter.native="refreshList"
            size="small"
            clearable
          >
            <el-button
              style="color: #fff;"
              slot="append"
              icon="el-icon-search"
              @click="getlist()"
            ></el-button>
          </el-input>
        </div>
      </div>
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
        :picker-options="pickerOptions"
      >
      </el-date-picker>
      <div class="department-search flex align-center">
        <el-radio-group
          v-model="searchForm.sex"
          @input="refreshList"
          size="small"
          class="width-100 flex justify-between"
        >
          <el-radio label=""> 全部</el-radio>
          <el-radio
            v-for="item in $dictUtils.getDictList('DICT_SEX')"
            :label="item.value"
            :key="item.value"
          >
            {{ item.label }}</el-radio
          >
        </el-radio-group>
      </div>
      <div class="department-search flex align-center" v-if="type === 'generalInspectionReview'">
        <el-radio-group
                v-model="searchForm.isSummaryApprove"
                @input="refreshList"
                size="small"
                class="width-100 flex justify-between"
        >
          <el-radio label=""> 全部</el-radio>
          <el-radio label="0"> 未审核</el-radio>
          <el-radio label="1"> 已审核</el-radio>
        </el-radio-group>
      </div>
      <div class="department-search flex align-center" v-if="type === 'generalInspection'">
        <el-radio-group
                v-model="searchForm.isEndSummary"
                @input="refreshList"
                size="small"
                class="width-100 flex justify-between"
        >
          <el-radio label=""> 全部</el-radio>
          <el-radio label="0"> 未总检</el-radio>
          <el-radio label="1"> 已总检</el-radio>
        </el-radio-group>
      </div>
      <div class="department-content">
        <div class="department-list" v-loading="loading">
          <div v-for="(item, index) in dataList" :key="index + 'ZK'">
            <el-radio
              v-model="radio1"
              :label="item.id"
              @input="handleCheck(item)"
            >
              <div class="flex width-100 align-center">
                <el-tooltip class="item" effect="dark" :content="item.archive && item.archive.realName || '-'" placement="top-end">
                  <div class="department-list-name">
                    {{ item.archive && item.archive.realName || '-' }}
                  </div>
                </el-tooltip>
                <div
                  class="department-list-sex"
                  :class="[
                    item.archive ? item.archive.sex == '1'
                      ? 'el-icon-male department-sex-1'
                      : 'el-icon-female department-sex-2' : ''
                  ]"
                ></div>
                <div class="department-list-age">{{item.age}}</div>
                <div class="department-list-operate">
                  <span class="check-mark" :class="[item.isCom === '0' ? 'check-mark0' : 'check-mark1']">
                    {{item.isCom === '0' ? '个' : '团'}}
                  </span>
                </div>
              </div>
            </el-radio>
          </div>
        </div>
        <div class="department-page" v-if="!departmentEntrySide">
          <el-pagination
            v-if="pageNoN"
            @size-change="sizeChangeHandle"
            @current-change="currentChangeHandle"
            :current-page="pageNo"
            :page-sizes="[5, 10, 50, 100]"
            :pager-count="5"
            :page-size="pageSize"
            :total="total"
            layout="total, prev, pager, next"
            size="small"
            small
          ></el-pagination>
        </div>
      </div>
    </template>
    <customGridSelect
      ref="customGridSelect"
      title="选择单位"
      placeholder="选择单位"
      labelName = 'name'
      labelValue = 'id'
      :value = "searchForm.com.id"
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
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
import customGridSelect from '@/components/gridSelectDialog/index'
import LeftPersonListMixins from '@/mixins/LeftPersonListMixins'
import _ from 'lodash'
export default {
  mixins: [LeftPersonListMixins],
  props: {
    type: {
      type: String
    }
  },
  data () {
    return {
      input2: '',
      radio: 3,
      radio1: '',
      searchForm: {
        com: {
          id: ''
        },
        search: '',
        sex: '',
        isSummaryApprove: '',
        isEndSummary: '',
        tjDate: []
      },
      com: {
        name: ''
      },
      pageNoN: false,
      pageNo: 1,
      pageSize: 10,
      total: 0,
      dataList: [],
      loading: false
    }
  },
  components: {
    customGridSelect
  },
  computed: {
    departmentEntrySide: {
      get () {
        return this.$store.state.common.departmentEntrySide
      },
      set (val) {
        this.$store.commit('common/updateDepartmentEntrySide', val)
      }
    }
  },
  activated () {
    this.$bus.$on('RESETTING', (payload = '') => {
      this.init()
    })
  },
  methods: {
    init () {
      this.refreshList()
    },
    getlist () {
      this.pageNoN = false
      this.$nextTick(() => {
        this.refreshList()
      })
    },
    refreshList: _.throttle(function () {
      this.loading = true
      if (this.type === 'generalInspection') {
        this.searchForm.isSummaryApprove = '0'
      } else if (this.type === 'generalInspectionReview') {
        this.searchForm.isEndSummary = '1'
      }
      const personnelListTypeMap = {
        gj: '1',
        tj: '2',
        zyb: '3',
        year65: '4'
      }
      const [startDate = '', endDate = ''] = this.searchForm.tjDate || []
      departmentEntryService.customUrllist('/record/tjRecord/getLeftPersonList', {
        'current': this.pageNo,
        'size': this.pageSize,
        tjType: this.$route.query.tj_type,
        ...this.lodash.omit(this.searchForm, 'tjDate'),
        startDate: startDate,
        endDate: endDate,
        personnelListType: personnelListTypeMap[this.$route.query.type]
      }).then(({ data }) => {
        this.dataList = data.records
        if (data.records.length > 0) {
          this.radio1 = data.records[0].id
          this.handleCheck(data.records[0])
        } else {
          this.radio1 = ''
          this.handleCheck('')
        }
        this.total = data.total
        this.pageNoN = true
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    }, 500),
    // 切换单位
    searchUnit () {
      this.$refs.customGridSelect.init()
    },
    // 选择单位后触发查询
    getValue (e) {
      if (e) {
        this.searchForm.com.id = e.id
        this.com.name = e.name
      } else {
        this.searchForm.com.id = ''
        this.com.name = ''
      }
      this.refreshList()
    },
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
      // console.log({ ...e })
      if (e) {
        this.$bus.$emit('DEPARTQUERY', e.id, this.type)
      } else {
        this.$bus.$emit('DEPARTQUERY', '', this.type)
      }
    },
    handleAdd () {
      this.$bus.$emit('DEPARTQUERY')
    }
  },
  deactivated () {
    this.$store.state.common.departmentEntrySide = false
    this.$bus.$off('RESETTING')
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
.department-index-left {
  background-color: #fff;
  transition: all 0.5s ease;
}
.department-btns {
  height: 168px;
}
.department-search {
  height: 30px;
}
.department-content {
  height: calc(100% - 126px - 30px);
}
.department-list {
  // padding: 10px 0;
  width: 100%;
  max-height: 360px;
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
  .department-list-name {
    width: 30%;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  .department-list-sex {
    width: 10%;
    text-align: center;
  }
  .department-list-age {
    width: 20%;
    text-align: center;
  }
  .department-list-operate {
    width: 35%;
    text-align: right;
  }
  .check-mark {
    display: inline-block;
    width: 20px;
    height: 20px;
    line-height: 20px;
    font-size: 14px;
    border-radius: 50%;
    text-align: center;
  }
  .check-mark1{
    border: 1px solid #20f2ff;
    background: #e8fefc;
    color: #20f2ff;
  }
  .check-mark0{
    border: 1px solid #1890ff;
    background: #d8ecff;
    color: #1890ff;
  }
  ::v-deep .el-radio__input {
    display: flex;
    align-items: center;
  }
}
.department-sex-1 {
  color: #4edfff;
}
.department-sex-2 {
  color: #ff81be;
}
.department-tag-1 {
  background-color: #4edfff;
}
.department-tag-2 {
  background-color: #ff81be;
}
.department-page {
  margin-top: 10px;
  height: 40px;
}
.department-list-close {
  .department-list-tag {
    width: 7px;
    height: 7px;
    display: block;
    border-radius: 50px;
    margin: 0 0 0 4px;
    flex-shrink: 0;
  }
  .department-list-name {
    width: calc(100% - 10px);
    font-size: 14px;
    padding: 0 0 0 8px;
    height: 32px;
    line-height: 32px;
  }
}
.slide-style {
  padding: 16px;
  overflow: hidden;
}
.btn-style {
  width: 100%;
  display: block;
  margin: 0 0 10px !important;
}
</style>
<style lang="scss">
.department-index-left {
  .el-input-group__append,
  .el-input-group__prepend {
    background: #1890ff;
    padding: 0 20px 0;
    height: 100%;
    border-color: #1890ff;
  }
  .department-search {
    .el-radio {
      margin: 0;
    }
  }
  .department-content {
    .el-radio {
      margin: 0;
      display: flex !important;
      width: 100%;
      padding: 4px 0 4px 10px;
    }
    .el-radio__label {
      width: calc(100% - 14px);
    }
  }
  .department-page {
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
</style>
