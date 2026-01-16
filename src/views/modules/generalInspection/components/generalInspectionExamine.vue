<template>
  <component :is="getComponent" @getData="$emit('getData')"  componentType="zjsh">
    <template v-slot="{ApproveZj, previewImage, isSummaryApprove, isEndSummary, printReport}">
      <div class="individual-btns">
        <el-button
                class="btn-style"
                type="primary"
                size="small"
                v-if="isSummaryApprove != 1"
                style="background: #548AFF;"
                @click="ApproveZj(1)"
        >审核通过</el-button
        >
        <el-button
                v-if="isSummaryApprove != 0"
                class="btn-style"
                type="primary"
                size="small"
                style="background: #FF4D4F;"
                @click="ApproveZj(0)"
        >取消审核</el-button
        >
        <el-button
                class="btn-style"
                type="primary"
                size="small"
                style="background: #548AFF;"
                @click="previewImage"
        >图片浏览</el-button
        >
        <el-button v-if="isEndSummary == 1"
                   class="btn-style"
                   type="primary"
                   size="small"
                   style="background: #548AFF;"
                   @click="printReport"
        >预览报告</el-button
        >
      </div>
    </template>
  </component>
</template>

<script>
import generalInspectionContent from './generalInspectionContent.vue'
import generalInspectionContentNew from './generalInspectionContentNew.vue'
import generalInspectionContentNew2 from './generalInspectionContentNew2.vue'
export default {
  components: {
    generalInspectionContent,
    generalInspectionContentNew,
    generalInspectionContentNew2
  },
  computed: {
    getComponent () {
      // console.log(this.$route.query)
      const page = this.$route.query.page
      if (page === '2') {
        return 'generalInspectionContentNew'
      } if (page === '3') {
        return 'generalInspectionContentNew2'
      } else {
        return 'generalInspectionContent'
      }
    }
  },
  data () {
    return {
    }
  },
  methods: {
  }
}
</script>

