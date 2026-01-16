<template>
  <generalInspectionContent @getData="$emit('getData')"  componentType="zjsh">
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
  </generalInspectionContent>
</template>

<script>
import generalInspectionContent from './generalInspectionContent'
export default {
  components: {
    generalInspectionContent
  },
  data () {
    return {
    }
  },
  methods: {
  }
}
</script>

