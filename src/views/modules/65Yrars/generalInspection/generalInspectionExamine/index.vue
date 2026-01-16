<template>
<!--总检审核-->
  <div class="flex height-100 justify-between">
    <DepartmentEntryLeft ref="departmentEntryLeft" type="generalInspectionReview" :paramsData="paramsData"/>
    <generalInspectionExamine @getData="getData"></generalInspectionExamine>
  </div>
</template>

<script>
import DepartmentEntryLeft from '../../DepartmentEntry/components/DepartmentEntry-left'
import generalInspectionExamine from '../../../generalInspection/components/generalInspectionExamine'
export default {
  data () {
    return {
      paramsData: [
        {
          isEndSummary: '1'
        }
      ]
    }
  },
  components: {
    DepartmentEntryLeft,
    generalInspectionExamine
  },
  mounted () {
    this.$nextTick(() => {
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
