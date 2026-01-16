<template>
<!--预总检-->
  <div class="flex height-100 justify-between">
    <DepartmentEntryLeft ref="departmentEntryLeft" type="generalInspection" :paramsData="paramsData" />
    <InAdvanceGeneralInspection></InAdvanceGeneralInspection>
  </div>
</template>

<script>
import DepartmentEntryLeft from '../../DepartmentEntry/components/DepartmentEntry-left'
import InAdvanceGeneralInspection from '../components/InAdvanceGeneralInspection'
export default {
  components: {
    DepartmentEntryLeft,
    InAdvanceGeneralInspection
  },
  data () {
    return {
      paramsData: [
        {
          isEndSummary: '0'
        }
      ]
    }
  },
  activated () {
    // 使用this.$nextTick()方法来确保DOM更新后再执行回调函数
    this.$nextTick(() => {
      // 通过this.$refs.departmentEntryLeft获取组件的引用，并调用其init()方法
      this.$refs.departmentEntryLeft.init()
    })
  }
}
</script>

<style scoped>

</style>
