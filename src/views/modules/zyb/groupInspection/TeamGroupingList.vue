<!-- 团检分组 -->
<template>
  <div class="pages">
    <!-- 侧边栏 -->
    <div class="slide"
      :style="{width: unitSidebarStatus ? '272px' : '92px'}">
      <SearchSide
        ref="searchSide">
      </SearchSide>
    </div>
    <!-- 主容器 -->
    <div class="main"
      :style="{marginLeft: unitSidebarStatus ? '272px' : '92px'}">
      <TeamGroupingContent>
      </TeamGroupingContent>
    </div>
  </div>
</template>

<script>
import SearchSide from './SearchSide.vue'
import TeamGroupingContent from '@/views/modules/zyb/groupInspection/TeamGroupingContent.vue'

export default {
  data () {
    return {
    }
  },
  components: {
    SearchSide,
    TeamGroupingContent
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
  background-color: #f8faff;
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
      height: 56px;
      padding-top: 0px;
      background-color: transparent;
      padding-left: 5px;
    }
    .table-cell {
      margin-bottom: 16px;
      border-radius: 4px;
      display: inline-block;
      background-color: #fff;
      width: 100%;
      padding: 16px;
      .search {
        height: 48px;
        padding: 0 16px;
        margin-bottom: 16px;
        background-color: #eef3ff;
        line-height: 46px;
        .search--add {
          & > span {
            color: #548aff;
            font-size: 14px;
          }
        }
      }
      .table-content {
        width: 100%;
        .el-table {
          margin-bottom: 10px;
        }
      }
    }
    .notice {
      // height: calc(358px - 16px * 2);
      margin-bottom: 16px;
      padding: 16px 16px 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background-color: #eef3ff;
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
  background-color: #548aff !important;
  color: #fff !important;
}
</style>