<template>
  <div class="individual-progress flex justify-between" style="margin-bottom: 16px;">
    <div v-for="(item, index) in stepList"  class="individual-progress-item check-state"
         :class="index === 0 ? 'check-state' : (index === stepList - 1 ? 'file-state' : 'null-state')"
         :style="{
            '--checkStyleColor': checkStyleArr.includes(index) ? checkStyle.color : nullStyle.color,
            '--checkStyleBGC': checkStyleArr.includes(index) ? checkStyle.bgc : nullStyle.bgc
          }"
    >
      <div  class="step-state-square"
          :class="index === 0 ? ' step-state-circle' : ''"></div>
      <div class="step-state-text">{{item.stepName}}</div>
      <div class="step-state-square" :class="index === stepList.length - 1 ? 'step-state-circle' : ''"></div>
    </div>
  </div>
</template>

<script>
export default {
  data () {
    return {
      stepList: [
        {
          stepName: '登记'
        },
        {
          stepName: '在检中'
        },
        {
          stepName: '总检'
        },
        {
          stepName: '已完成'
        }
      ],
      checkStyle: {
        bgc: '#548AFF',
        color: '#fff'
      },
      fileStyle: {
        bgc: '#ff6767',
        color: '#fff'
      },
      nullStyle: {
        bgc: '#E6E6E6',
        color: '#868686'
      },
      checkStyleArr: []
    }
  },
  props: {
    checkStyleIndex: {
      type: String || Number,
      default: () => '0'
    }
  },
  watch: {
    checkStyleIndex: {
      handler (val) {
        this.checkStyleArr = []
        for (let index = 0; index <= val; index++) {
          this.checkStyleArr.push(index)
        }
      },
      immediate: true
    }
  }
}
</script>

<style scoped lang="scss">
.individual-progress {
  height: 40px;
  width: 100%;
  padding: 0 20px;
}
.individual-progress-item {
  width: calc((100% / 4) - 10px);
  // background-color: rgb(227, 238, 173);
  position: relative;
  text-align: center;
  padding: 0 20px;
  .step-state-text {
    line-height: 40px;
  }
  .step-state-square {
    width: 40px;
    height: 40px;
    position: absolute;
    top: 0;
    right: 0;
    transform: scale(0.707) rotate(45deg);
    &:first-child {
      left: -20px;
      &::before {
        content: '';
        display: block;
        width: 41px;
        height: 41px;
        position: absolute;
        top: 0;
        right: 0;
        background-color: #fff;
        z-index: 0;
      }
    }
    &:last-child {
      right: -20px;
      // background-color: rgb(227, 238, 173);
      z-index: 1;
    }
  }
  .step-state-circle {
    width: 40px;
    height: 40px;
    border-radius: 100px;
    transform: scale(1) rotate(45deg);
    &:first-child {
      left: -20px;
      &::before {
        content: '';
        width: 40px;
        height: 40px;
        border-radius: 100px;
        // background-color: rgb(227, 238, 173);
      }
    }
    &:last-child {
      right: -20px;
      // background-color: rgb(227, 238, 173);
    }
  }
}
.individual-progress-item {
  background: var(--checkStyleBGC);
  .step-state-text {
    color: var(--checkStyleColor);
  }
  .step-state-square {
    &:first-child {
      background-color: var(--checkStyleBGC);
      // background-color: #ac0;
      &::before {
        content: '';
        background-color: #fff;
      }
    }
    &:last-child {
      background-color: var(--checkStyleBGC);
      // background-color: #ac0;
    }
  }
  .step-state-circle {
    &:first-child {
      background-color: var(--checkStyleBGC);
      &::before {
        content: '';
        background-color: var(--checkStyleBGC);
      }
    }
    &:last-child {
      background-color: var(--checkStyleBGC);
    }
  }
}
</style>
