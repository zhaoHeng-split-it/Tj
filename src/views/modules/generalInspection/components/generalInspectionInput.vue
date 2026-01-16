<template>
  <component :is="getComponent" @getData="$emit('getData')" componentType="zjlr">
    <template  v-slot="{save, storageZj, Onekey, historyGeneralInspection, cancel, previewReport, previewImage,isEndSummary}">
      <div class="generalInspectionInput-btns">
        <el-button
            class="btn-style"
            type="primary"
            size="small"
            style="background: #548AFF;"
            @click="storageZj"
        >暂存总检</el-button
        >
        <el-button
            class="btn-style"
            type="primary"
            size="small"
            style="background: #548AFF;"
            @click="previewReport"
        >预览报告</el-button
        >
        <el-button
            class="btn-style"
            type="primary"
            size="small"
            style="background: #548AFF;"
            @click="previewImage"
        >图片浏览</el-button
        >
        <el-button
            class="btn-style"
            type="primary"
            size="small"
            style="background: #1ED49D;"
            @click="Onekey"
        >一键总检</el-button
        >
        <el-button
            class="btn-style"
            type="primary"
            size="small"
            style="background: #1ED49D;"
            @click="save"
        >总检保存</el-button
        >
        <el-button
            class="btn-style"
            type="primary"
            size="small"
            style="background: #3DD1FF;"
            @click="historyGeneralInspection"
        >历次总检</el-button
        >
<!--        <el-button-->
<!--            class="btn-style"-->
<!--            type="primary"-->
<!--            size="small"-->
<!--            style="background: #3dd0ff;"-->
<!--        >历次对比</el-button-->
<!--        >-->
        <el-button v-if="isEndSummary != 0"
            class="btn-style"
            type="primary"
            size="small"
            style="background: #FF4D4F;"
            @click="cancel"
        >取消总检</el-button
        >
<!--        <el-button-->
<!--                class="btn-style"-->
<!--                type="primary"-->
<!--                size="small"-->
<!--                style="background: #FF4D4F;"-->
<!--                @click="getImage"-->
<!--        >获取图片测试</el-button-->
<!--        >-->
      </div>
    </template>
  </component>
</template>

<script>
import generalInspectionContent from './generalInspectionContent.vue'
import generalInspectionContentNew from './generalInspectionContentNew.vue'
import generalInspectionContentNew2 from './generalInspectionContentNew2.vue'
export default {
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
  components: {
    generalInspectionContent,
    generalInspectionContentNew,
    generalInspectionContentNew2
  }
}
</script>

