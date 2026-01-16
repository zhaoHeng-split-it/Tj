<template>
<!--总检录入-->
  <div class="flex height-100 justify-between">
    <DepartmentEntryLeft ref="departmentEntryLeft" type="generalInspection" :paramsData="paramsData" listUrl="/record/tjRecord/getLeftPersonList"/>
    <generalInspectionInput @getData="getData"></generalInspectionInput>
  </div>
</template>

<script>
import DepartmentEntryLeft from '../../DepartmentEntry/components/DepartmentEntry-left'
import generalInspectionInput from '../../../generalInspection/components/generalInspectionInput'
export default {
  components: {
    DepartmentEntryLeft,
    generalInspectionInput
  },
  data () {
    return {
      paramsData: [
        {
          isSummaryApprove: '0'
        }
      ]
    }
  },
  mounted () {
    // 使用this.$nextTick()方法来确保DOM更新后再执行回调函数
    this.$nextTick(() => {
      // 通过this.$refs.departmentEntryLeft获取组件的引用，并调用其init()方法
      this.$refs.departmentEntryLeft.init()
    })
  },
  methods: {
    getData () {
      this.$refs.departmentEntryLeft.init()
    }
  }
}
</script>

<style scoped>

</style>
