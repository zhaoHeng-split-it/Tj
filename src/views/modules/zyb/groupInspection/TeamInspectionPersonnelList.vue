<!-- 团检分组 -->
<template>
  <div class="pages">
    <!-- 侧边栏 -->
    <div class="slide" :style="{width: unitSidebarStatus ? '272px' : '92px'}">
      <SearchSide @refreshDate="refreshDate" ref="searchSide"></SearchSide>
    </div>
    <!-- 主容器 -->
    <div class="main" :style="{marginLeft: unitSidebarStatus ? '272px' : '92px'}">
      <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane label="人员登记列表" name="first">
          <TeamInspectionPersonnelContent></TeamInspectionPersonnelContent>
        </el-tab-pane>
        <el-tab-pane label="批次管理" name="second">
          <BatchRegistrationContent></BatchRegistrationContent>
        </el-tab-pane>
        <el-tab-pane label="分组管理" name="third">
          <TeamGroupingContent></TeamGroupingContent>
        </el-tab-pane>
        <el-tab-pane label="部门" name="fourth">
          <DepartmentContent></DepartmentContent>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import SearchSide from './SearchSide'
import TeamInspectionPersonnelContent from './TeamInspectionPersonnelContent.vue'
import TeamGroupingContent from './TeamGroupingContent.vue'
import BatchRegistrationContent from './BatchRegistrationContent.vue'
import DepartmentContent from './DepartmentContent.vue'
export default {
  data () {
    return {
      activeName: 'first'
    }
  },
  components: {
    SearchSide,
    TeamInspectionPersonnelContent,
    TeamGroupingContent,
    BatchRegistrationContent,
    DepartmentContent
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
    // 选项卡切换
    handleClick (tab, event) {
      this.$refs.searchSide.switchUnit()
    },
    refreshDate () {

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
    height: calc(100% - 16px);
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
    .query-form {
      // height: 56px;
      padding-top: 0px;
      background-color: transparent;
      padding-left: 5px;
      ::v-deep .el-form-item {
        margin-bottom: 0px;
      }
    }
    .table-cell {
      margin-bottom: 16px;
      border-radius: 4px;
      display: inline-block;
      background-color: #fff;
      width: 100%;
      padding: 16px;
      .table-content {
        width: 100%;
        .el-table {
          margin-bottom: 10px
        }
      }
      .btn-group {
        margin-top: 10px;
        text-align: center;
      }
    }
    .notice {
      // height: calc(358px - 16px * 2);
      margin-bottom: 16px;
      padding: 16px 16px 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background-color: #EEF3FF;
      p {
        color: #868686;
        font-size: 14px;
        font-family: Source Han Sans CN;
        margin: 0;
        margin-bottom: 16px;
      }
    }
  }
}
.custom-button {
  background-color: #3DD0FF !important;
  color: #fff !important;
}
</style>