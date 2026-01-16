<template>
  <generalInspectionContent @getData="$emit('getData')" componentType="zjlr">
    <template  v-slot="{save, storageZj, Onekey, historyGeneralInspection, cancel,
    previewReport, previewImage,isEndSummary, printReport, FJDJ}">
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
<!--        <el-button v-if="isEndSummary == 1"
                   class="btn-style"
                   type="primary"
                   size="small"
                   style="background: #548AFF;"
                   @click="FJDJ"
        >复检登记</el-button>-->
        <el-button v-if="isEndSummary == 1"
                   class="btn-style"
                   type="primary"
                   size="small"
                   style="background: #548AFF;"
                   @click="printReport"
        >报告打印</el-button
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
  </generalInspectionContent>
</template>

<script>
import generalInspectionContent from './generalInspectionContent'
export default {
  components: {
    generalInspectionContent
  }
}
</script>

