<!-- 体检管理入口 -->
<template>
  <div class="pages1">
    <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="体检人员管理" name="0" v-if="tab0IsShow">
        <PersonnelManagement ref="tab0"></PersonnelManagement>
      </el-tab-pane>
      <el-tab-pane label="体检情况查询" name="1" v-if="tab1IsShow">
        <PhysicalExaminationList ref="tab1"></PhysicalExaminationList>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import PersonnelManagement from './modules/personnelManagement.vue'
import PhysicalExaminationList from './modules/PhysicalExaminationList.vue'
export default {
  data () {
    return {
      activeName: '0',
      tab0IsShow: true,
      tab1IsShow: true
    }
  },
  components: {
    PersonnelManagement,
    PhysicalExaminationList
  },
  computed: {},
  watch: {},
  methods: {
    menuObject () {
      let menu = JSON.parse(localStorage.getItem('routerFrontList'))[0].children
      console.log(menu)
      return menu.reduce((acc, curr) => {
        acc[curr.name] = { ...curr }
        return acc
      }, {})
    },
    handleClick (tab, event) {
      this.$nextTick(() => {
        this.$refs['tab' + this.activeName].init()
      })
    }
  },
  activated () {
    let menu0 = this.menuObject()['体检管理'] && this.menuObject()['体检管理'].id
      ? this.menuObject()['体检管理'].id
      : '--'
    let menu1 = this.menuObject()['信息查询'] && this.menuObject()['信息查询'].id
      ? this.menuObject()['信息查询'].id
      : '--'
    this.tab0IsShow = this.hasMenu(menu0)
    this.tab1IsShow = this.hasMenu(menu1)
    this.activeName = this.$route.query.tab || (this.tab0IsShow ? '0' : '1')
    this.$nextTick(() => {
      this.$refs['tab' + this.activeName].init()
    })
    // let type = this.$route.query.tab
    // console.log(type)
    // if (type === '1') {
    //   this.activeName = this.$route.query.tab
    // } else {
    //   this.activeName = this.$route.query.tab
    // }
  },
  mounted () {
  }
}
</script>
<style lang="less" scoped>
.pages1 {
  height: 100%;
  width: 100%;
  padding: 14px;
  ::v-deep .el-tabs {
    height: 100%;
    .el-tabs__header {
      margin: 0;
    }
    .el-tabs__content {
      height: calc(100% - 38px);
      .el-tab-pane {
        height: 100%;
      }
    }
  }
}
</style>