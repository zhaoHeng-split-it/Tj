<template>
  <generalInspectionContent>
    <template  v-slot="{yuSave}">
      <div class="generalInspectionInput-btns">
        <el-button
            class="btn-style"
            type="primary"
            size="small"
            style="background: #548AFF;"
            @click="yuSave"
        >预总检</el-button
        >
      </div>
    </template>
  </generalInspectionContent>
</template>

<script>
import generalInspectionContent from './generalInspectionContent.vue'
export default {
  components: {
    generalInspectionContent
  }
}
</script>

