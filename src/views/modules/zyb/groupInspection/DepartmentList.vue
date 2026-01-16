<!-- 部门登记 -->
<template>
  <div class="pages">
    <!-- 侧边栏 -->
    <div class="slide" :style="{width: unitSidebarStatus ? '272px' : '92px'}">
      <SearchSide ref="searchSide"></SearchSide>
    </div>
    <!-- 主容器 -->
    <div class="main" :style="{marginLeft: unitSidebarStatus ? '272px' : '92px'}">
      <DepartmentContent></DepartmentContent>
    </div>
  </div>
</template>

<script>
import SearchSide from './SearchSide.vue'
import DepartmentContent from './DepartmentContent.vue'
export default {
  data () {
    return {
    }
  },
  components: {
    SearchSide,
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
    overflow: auto;
    transition: all 0.5s ease;
    .table-cell {
      margin: 16px;
      display: inline-block;
      background-color: #fff;
      width: calc(100% - 32px - 2px);
      padding: 16px;
      .search {
        height: 48px;
        padding: 0 16px;
        margin-bottom: 16px;
        background-color: #EEF3FF;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .search--add {
          &>span {
            color: #548AFF;
            font-size: 14px;
          }
        }
        // ::v-deep .search-input{
        //   .el-input__inner {
        //     height: 30px !important;
        //     line-height: 30px !important;
        //   }
        // }
      }
      .el-table {
        margin-bottom: 10px;
      }
    }
    .notice {
      // height: calc(168px - 16px * 2);
      margin: 0 16px 16px;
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
  background-color: #548AFF !important;
  color: #fff !important;
}
.sort-click {
  cursor: pointer;
  padding: 0 10px;
}
</style>