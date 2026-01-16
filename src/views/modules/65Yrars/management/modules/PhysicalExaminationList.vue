<!-- 体检人员情况查询 -->
<template>
  <div class="pages">
    <!-- 侧边栏 -->
    <div class="slide" :style="{width: unitSidebarStatus ? '272px' : '92px'}">
      <SearchSide @refreshDate="refreshDate" ref="searchSide">
      </SearchSide>
    </div>
    <!-- 主容器 -->
    <div class="main" :style="{marginLeft: unitSidebarStatus ? '272px' : '92px'}">
      <!-- <div class="progress">
        <ProgressBar :step = 4></ProgressBar>
      </div> -->
      <div class="form" style="display: flex">
        <div class="individual-form-img">
          <img
                  v-if="!inputForm.photo"
                  class="width-100 height-100"
                  src="@/assets/img/portrait_default1.png"
                  alt=""
          />
          <img
                  v-else
                  :src="inputForm.photo"
                  alt=""
                  class="width-100 height-100"
          />
        </div>
        <el-form ref="inputForm" v-loading="loading" disabled size="small" :model="inputForm" label-width="100px">
          <el-row :gutter="15">
            <el-col :span="8">
              <el-form-item label="姓名" prop="realName">
                <el-input v-model="inputForm.realName"></el-input>
              </el-form-item>
            </el-col>
             <el-col :span="8">
              <el-form-item label="状态" prop="tjState">
                <el-select v-model="inputForm.tjState" placeholder="">
                  <el-option
                    v-for="item in $dictUtils.getDictList('DICT_TJ_STATE')"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="单位" prop="comName">
                <el-input v-model="inputForm.comName"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="体检编号" prop="tjNo">
                <el-input v-model="inputForm.tjNo"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="总检" prop="isEndSummary">
                <el-select v-model="inputForm.isEndSummary" placeholder="">
                  <el-option label="已总检" value="1"></el-option>
                  <el-option label="未总检" value="0"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="体检日期" prop="tjDate">
                <el-input v-model="inputForm.tjDate"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="导检单" prop="isPrintGuide">
                 <el-select v-model="inputForm.isPrintGuide" placeholder="">
                  <el-option label="未打印" value="0"></el-option>
                  <el-option label="待回收" value="1"></el-option>
                  <el-option label="已回收" value="2"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
             <el-col :span="8">
              <el-form-item label="审核" prop="isSummaryApprove">
                 <el-select v-model="inputForm.isSummaryApprove" placeholder="">
                  <el-option label="未审核" value="0"></el-option>
                  <el-option label="已审核" value="1"></el-option>
                </el-select>
              </el-form-item>
            </el-col> <el-col :span="8">
              <el-form-item label="开单者" prop="regManName">
                <el-input v-model="inputForm.regManName"></el-input>
              </el-form-item>
            </el-col> <el-col :span="8">
              <el-form-item label="总检人" prop="summaryMan">
                <el-input v-model="inputForm.summaryMan"></el-input>
              </el-form-item>
            </el-col> <el-col :span="8">
              <el-form-item label="领取" prop="isGetReport">
                 <el-select v-model="inputForm.isGetReport" placeholder="">
                  <el-option label="已领取" value="1"></el-option>
                  <el-option label="未领取" value="0"></el-option>
                </el-select>
              </el-form-item>
            </el-col> <el-col :span="8">
              <el-form-item label="备注" prop="remarks">
                <el-input v-model="inputForm.remarks"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <!-- 表格区域 -->
      <div class="table">
        <ExaminationDetails :loading="loading" :tableData = dataList></ExaminationDetails>
      </div>
    </div>
  </div>
</template>

<script>
import SearchSide from './Sidebar.vue'
import ExaminationDetails from '@/views/modules/management/modules/PhysicalExaminationDetails.vue'

export default {
  data () {
    return {
      id: '',
      inputForm: {
        realName: '',
        tjState: '',
        comName: '',
        tjNo: '',
        isEndSummary: '',
        tjDate: '',
        isPrintGuide: '',
        regManName: '',
        isGetReport: '',
        remarks: '',
        isSummaryApprove: '',
        photo: ''
      },
      dataList: [],
      loading: false
    }
  },
  components: {
    SearchSide,
    ExaminationDetails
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
    init () {
    },
    // 获取侧边栏选项值
    refreshDate (id) {
      this.id = id
      // 将条件赋值
      if (id !== '') {
        this.$nextTick(() => {
          this.refreshList()
        })
      }
    },
    // 获取个人体检详情列表
    refreshList () {
      this.loading = true
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        this.dataList = []
        this.$http({
          url: '/record/tjRecord/findByRecordId',
          method: 'get',
          params: {
            recordId: this.id
          }
        }).then(({data}) => {
          this.inputForm = data[data.length - 1]
          this.dataList = data.splice(0, data.length - 1)
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      })
    }
  },
  created () {
  },
  mounted () {
  }
}
</script>
<style lang="less" scoped>
.pages {
  height: 100%;
  position: relative;
  background-color: #F8FAFF;
  .slide {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 272px;
    background-color: #fff;
    transition: all 0.5s ease;
  }
  .main {
    margin-left: 272px;
    height: 100%;
    padding: 16px;
    overflow: auto;
    transition: all 0.5s ease;
    .progress {
      height: 46px;
      margin-bottom: 16px;
    }
    .form {
      // height: 259px;
      width: 100%;
      padding: 24px 16px;
      background-color: #fff;
    }
  }
}
.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}
</style>