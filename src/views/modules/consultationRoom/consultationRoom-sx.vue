<template>
  <div class="flex height-100 justify-between">
    <consultationLeft ref="consultationLeft" />
    <consultationContent ref="consultationContent" />
  </div>
</template>

<script>
import consultationContent from './components/consultation-content-sx.vue'
import consultationLeft from './components/consultation-left.vue'
export default {
  components: { consultationContent, consultationLeft },
  data () {
    return {
    }
  },
  computed: {
    consultationStatus: {
      get () {
        return this.$store.state.common.consultationStatus
      },
      set (val) {
        this.$store.commit('common/UPDATE_CONSULTATIONSTATUS', val)
      }
    }
  },
  created () {
  },
  mounted () {
    this.$nextTick(() => {
      this.$refs.consultationLeft.init()
      this.$bus.$emit('QUERYBYID', {id: '', method: 'add'})
    })
  },
  beforeDestroy () {
    this.consultationStatus = false
  }
}
</script>
