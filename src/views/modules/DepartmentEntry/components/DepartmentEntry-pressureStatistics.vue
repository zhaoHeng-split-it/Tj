// 科室录入-科室压力统计
<template>
  <div>
    <el-dialog
      :title="title"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
      append-to-body
    >
      <div v-loading="loading" style="width: 100%;height: 240px;">
        <div ref="model1" style="width: 100%; height: 100%" v-if="isShow"></div>
        <el-empty v-else style="padding: 20px 0" :image-size="150" description="暂无数据"></el-empty>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
export default {
  data () {
    return {
      title: '科室压力统计',
      // 展示当前弹窗
      visible: false,
      loading: false,
      model1Chart: null,
      isShow: true
    }
  },
  methods: {
    init () {
      this.visible = true
      this.isShow = true
      this.loading = true
      this.$nextTick(() => {
        this.loading = true
        departmentEntryService.pressureStatistics().then(({ data }) => {
          if (data.length > 0) {
            this.modelChart1(data)
            this.isShow = true
            this.loading = false
          } else {
            this.isShow = false
            this.loading = false
          }
        })
      })
    },
    modelChart1 (reqData) {
      let keys = []
      let list1 = []
      let list2 = []
      let list3 = []
      let list4 = []
      reqData.forEach((item) => {
        keys.push(item.deptName) // 科室名称
        list1.push(item.workload) // 科室工作量
        list2.push(item.notEntered) // 未录入
        list3.push(item.entering) // 录入中
        list4.push(item.completed) // 录入完成
      })
      const status = ['科室工作量', '未录入', '录入中', '录入完成']
      const statusName = ['workload', 'notEntered', 'entering', 'completed']
      let data = []
      reqData.map((item, index) => {
        statusName.map((val, em) => {
          var isHave = item[val] ? item[val] : 0
          var num = [index, em, isHave]
          data.push(num)
        })
      })
      // console.log(data)
      // const data = [[0, 0, 5], [0, 1, 1], [0, 2, 0], [0, 3, 0], [0, 4, 0], [0, 5, 0], [0, 6, 0], [0, 7, 0], [0, 8, 0], [0, 9, 0], [0, 10, 0], [0, 11, 2], [0, 12, 4], [0, 13, 1], [0, 14, 1], [0, 15, 3], [0, 16, 4], [0, 17, 6], [0, 18, 4], [0, 19, 4], [0, 20, 3], [0, 21, 3], [0, 22, 2], [0, 23, 5], [1, 0, 7], [1, 1, 0], [1, 2, 0], [1, 3, 0], [1, 4, 0], [1, 5, 0], [1, 6, 0], [1, 7, 0], [1, 8, 0], [1, 9, 0], [1, 10, 5], [1, 11, 2], [1, 12, 2], [1, 13, 6], [1, 14, 9], [1, 15, 11], [1, 16, 6], [1, 17, 7], [1, 18, 8], [1, 19, 12], [1, 20, 5], [1, 21, 5], [1, 22, 7], [1, 23, 2], [2, 0, 1], [2, 1, 1], [2, 2, 0], [2, 3, 0], [2, 4, 0], [2, 5, 0], [2, 6, 0], [2, 7, 0], [2, 8, 0], [2, 9, 0], [2, 10, 3], [2, 11, 2], [2, 12, 1], [2, 13, 9], [2, 14, 8], [2, 15, 10], [2, 16, 6], [2, 17, 5], [2, 18, 5], [2, 19, 5], [2, 20, 7], [2, 21, 4], [2, 22, 2], [2, 23, 4], [3, 0, 7], [3, 1, 3], [3, 2, 0], [3, 3, 0], [3, 4, 0], [3, 5, 0], [3, 6, 0], [3, 7, 0], [3, 8, 1], [3, 9, 0], [3, 10, 5], [3, 11, 4], [3, 12, 7], [3, 13, 14], [3, 14, 13], [3, 15, 12], [3, 16, 9], [3, 17, 5], [3, 18, 5], [3, 19, 10], [3, 20, 6], [3, 21, 4], [3, 22, 4], [3, 23, 1], [4, 0, 1], [4, 1, 3], [4, 2, 0], [4, 3, 0], [4, 4, 0], [4, 5, 1], [4, 6, 0], [4, 7, 0], [4, 8, 0], [4, 9, 2], [4, 10, 4], [4, 11, 4], [4, 12, 2], [4, 13, 4], [4, 14, 4], [4, 15, 14], [4, 16, 12], [4, 17, 1], [4, 18, 8], [4, 19, 5], [4, 20, 3], [4, 21, 7], [4, 22, 3], [4, 23, 0], [5, 0, 2], [5, 1, 1], [5, 2, 0], [5, 3, 3], [5, 4, 0], [5, 5, 0], [5, 6, 0], [5, 7, 0], [5, 8, 2], [5, 9, 0], [5, 10, 4], [5, 11, 1], [5, 12, 5], [5, 13, 10], [5, 14, 5], [5, 15, 7], [5, 16, 11], [5, 17, 6], [5, 18, 0], [5, 19, 5], [5, 20, 3], [5, 21, 4], [5, 22, 2], [5, 23, 0], [6, 0, 1], [6, 1, 0], [6, 2, 0], [6, 3, 0], [6, 4, 0], [6, 5, 0], [6, 6, 0], [6, 7, 0], [6, 8, 0], [6, 9, 0], [6, 10, 1], [6, 11, 0], [6, 12, 2], [6, 13, 1], [6, 14, 3], [6, 15, 4], [6, 16, 0], [6, 17, 0], [6, 18, 0], [6, 19, 0], [6, 20, 1], [6, 21, 2], [6, 22, 2], [6, 23, 6]]
      //     .map(function (item) {
      //     return [item[1], item[0], item[2] || '-'];
      // });
      this.model1Chart = this.$echarts.init(this.$refs.model1) // 指定图表的配置项和数据
      let option = {
        tooltip: {
          position: 'top'
        },
        grid: {
          left: '2%',
          right: '3%',
          bottom: '6%',
          top: '20%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: keys,
            splitArea: {
              show: true
            }
          }
        ],
        yAxis: [
          {
            type: 'category',
            data: status,
            splitArea: {
              show: true
            }
          }
        ],
        visualMap: {
          min: 0,
          max: 1000,
          calculable: true,
          orient: 'horizontal',
          left: '0',
          top: '0'
        },
        series: [
          {
            name: '',
            type: 'heatmap',
            label: {
              show: true
            },
            data: data,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ],
        dataZoom: [
          {
            show: reqData.length > 6,
            maxValueSpan: 5,
            textStyle: false,
            showDataShadow: false,
            backgroundColor: '#eee',
            borderColor: 'transparent',
            fillerColor: 'rgba(216, 215, 219, 0.6)',
            type: 'slider', // 在底部
            // start: 0, // 数据窗口范围的起始百分比。范围是：0 ~ 100。表示 0% ~ 100%。
            // end: 70, // 数据窗口范围的结束百分比。范围是：0 ~ 100。
            bottom: -0, // 控制滚动条距离底部的位置;
            height: '8px',
            xAxisIndex: [0]
          }
        ]
      }
      this.model1Chart.setOption(option)
      window.addEventListener('resize', () => {
        if (this.model1Chart) {
          this.model1Chart.resize()
        }
      })
    },
    handleClose () {
      this.visible = false
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-dialog {
  width: 1200px;
}
</style>