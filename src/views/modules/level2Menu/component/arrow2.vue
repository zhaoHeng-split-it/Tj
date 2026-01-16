<template>
  <div class="arrow" :style="{'--color': themeColor}">
    <div class="arrow-left">
      <div class="arrow-top"></div>
      <div class="arrow-center"></div>
      <div class="arrow-bottom"></div>
    </div>
    <div class="arrow-right">
    </div>
  </div>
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
.arrow{
  display: flex;
  align-items: center;
  width: 82px;
  padding-left: 24px;
  padding-right: 8px;
}
.arrow-left{
  display: flex;
  flex-flow: column;
  align-items: flex-end;
  .arrow-top, .arrow-bottom{
    width: 30px;
    height: 16px;
    position: relative;
    background: linear-gradient(270deg,#92BBFF 0%, #548AFF);
    transform-origin: 27px 19px;
  }
  .arrow-top{
    border-radius: 0 4px 0 0;
  }
  .arrow-bottom {
    border-radius: 0 0 4px 0;
  }
  .arrow-top::before,.arrow-bottom::before {
    content: "";
    display: block;
    position: absolute;
    left: -24px;
    top: -11px;
    border-top: 19px solid transparent;
    border-bottom: 19px solid transparent;
    border-right: 24px solid #548AFF;
  }
  .arrow-center{
    width: 16px;
    height: 156px;
    background: linear-gradient(270deg,#92BBFF 0%, #689AFF);
  }
}
.arrow-right {
  width: 20px;
  height: 20px;
  background: linear-gradient(270deg,rgba(103,182,255,0.00) 0%, #92BBFF);
  border-radius: 0 4px 4px 0;
}
</style>
