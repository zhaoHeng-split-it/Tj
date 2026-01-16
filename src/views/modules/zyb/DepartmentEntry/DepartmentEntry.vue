<template>
  <div class="flex height-100 justify-between">
    <DepartmentEntryLeft ref="departmentEntryLeft" type="kslr" :module="module" :paramsData="[{tjStates: '2,3,4'}]"/>
    <DepartmentEntryContent ref="departmentEntryContent" />
    
  </div>
</template>

<script>
import DepartmentEntryContent from '../../DepartmentEntry/components/DepartmentEntry-content.vue'
import DepartmentEntryLeft from './components/DepartmentEntry-left.vue'
export default {
  components: { DepartmentEntryContent, DepartmentEntryLeft },
  data () {
    return {
      module: ''
    }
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
  created () {
    if (this.$route.query.module === 'zyb') { // 从职业病进入
      this.module = 'zyb'
    } else { // 科室录入进入
      this.module = ''
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.$refs.departmentEntryLeft.init()
    })
  }
}
</script>
