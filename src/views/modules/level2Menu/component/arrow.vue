<template>
  <div class="singleArrow" :style="{'--color': themeColor}"></div>
</template>

<script>
export default {
  props: {
    themeColor: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped lang="scss">
.singleArrow {
  width: 40px;
  height: 16px;
  position: relative;
  border-radius: 4px 0 0 4px;
  transform-origin: 27px 19px;
  margin-top: 11px;
  background: linear-gradient(270deg,#548aff 0%, rgba(103,182,255,0.00));
  //background-color: var(--color);
  /* transform: rotate(-40deg); */  /* 旋转角度 */
}
.singleArrow::after {
  content: "";
  display: block;
  position: absolute;
  right: -24px;
  top: -11px;
  border-top: 19px solid transparent;
  border-bottom: 19px solid transparent;
  border-left: 24px solid #548AFF;
}
</style>
