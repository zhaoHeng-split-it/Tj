<template>
  <div class="flex height-100 justify-between">
    <individualIndexLeft ref="individualIndexLeft" />
    <individualIndexContent ref="individualIndexContent" />
  </div>
</template>

<script>
import individualIndexContent from './components/individualIndex-content.vue'
import individualIndexLeft from './components/individualIndex-left.vue'
export default {
  components: { individualIndexContent, individualIndexLeft },
  data () {
    return {
    }
  },
  computed: {
    sidebarFoldIndividualRegistration: {
      get () {
        return this.$store.state.common.sidebarFoldIndividualRegistration
      },
      set (val) {
        this.$store.commit('common/updateSidebarFoldIndividualRegistration', val)
      }
    }
  },
  created () {
  },
  activated () {
    this.$nextTick(() => {
      this.$refs.individualIndexLeft.init()
      this.$bus.$emit('QUERYBYID', {id: '', method: 'add'})
    })
  },
  beforeDestroy () {
    this.sidebarFoldIndividualRegistration = false
  }
}
</script>
