<!-- 体检人员情况查询Table -->
<template>
  <div class="page">
    <vxe-table align="center"
      :expand-config="{ accordion: true }"
      border="full"
      auto-resize resizable
      :loading="loading"
      size="small"
      ref="procedureTable"
      show-header-overflow
      highlight-hover-row
      :menu-config="{}"
      :print-config="{}"
      :import-config="{}"
      :export-config="{}"
      :sort-config="{remote:false}"
      :data="tableData"
      :checkbox-config="{}"
      :scroll-y="{enabled: false}"
      :span-method="rowspanMethod"
      :seq-config="{ seqMethod }">
      <vxe-column type="seq"
        field="seq"
        width="50">
      </vxe-column>
      <vxe-column
        field="dept_name"
        show-overflow
        title="科室名称"
        width="100">
      </vxe-column>
      <vxe-column
        field="dept_check_state"
        title="科室状态"
        width="80">
        <template
          slot-scope="scope">
          {{ scope.row.dept_check_state === '0' ? '未录入' : scope.row.dept_check_state === '1' ? '录入中' : scope.row.dept_check_state === '2' ?'录入完毕': '-' }}
        </template>
      </vxe-column>
      <vxe-column
        field="group_name"
        show-overflow
        title="组合名称">
      </vxe-column>
      <vxe-column
        field="item_name"
        show-overflow
        title="项目名称">
      </vxe-column>
      <vxe-column
        field="state"
        title="状态" width="50">
        <template
          slot-scope="scope">
          <span
            style="color: red"
            v-if="scope.row.state === '1'">未检</span>
          <span
            style="color: green"
            v-else-if="scope.row.state === '2'">已检</span>
          <span
            style="color: gray"
            v-else-if="scope.row.state === '3'">弃检</span>
          <span
            style="color: blue"
            v-else-if="scope.row.state === '4'">延检</span>
        </template>
      </vxe-column>
      <vxe-column
        field="tj_value"
        show-overflow
        title="结果">
        <template slot-scope="scope">
          <span :style="{'color': scope.row.tips_content ? 'red': ''}">{{scope.row.tj_value}}</span>
        </template>
      </vxe-column>
      <vxe-column
        field="worker_name"
        title="检查者"
        show-overflow
        width="80">
      </vxe-column>
      <vxe-column
        field="check_date"
        title="时间"
        width="140">
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script>
export default {
  data () {
    return {
    }
  },
  props: {
    tableData: {
      type: Array,
      required: true,
      default: []
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  components: {
  },
  created () {
  },
  activated () {
  },
  methods: {
    /**
    *自定义合并：根据某个字段合并后的数据 进行合并其他字段列
    */
    rowspanMethod ({
      row,
      items,
      seq,
      rowIndex,
      $rowIndex,
      _rowIndex,
      column,
      visibleData,
      data
    }) {
      /**
       * 相同的列数据 自定义合并
       * 自定义合并的字段：seq、dept_check_state
       * 此处的合并参考字段：dept_name
       */
      if (column.property === 'seq' || column.property === 'dept_check_state') {
        // 合并参考字段,根据此字段进行合并行
        const referenceField = 'dept_name'
        if (rowIndex > 0) {
          if (row[referenceField] === items[rowIndex - 1][referenceField]) {
            row.seq = items[rowIndex - 1].seq
          } else {
            row.seq = items[rowIndex - 1].seq + 1
          }
        } else if (rowIndex === 0) {
          row.seq = seq
        }
        let prevRow = data[$rowIndex - 1]
        let nextRow = data[$rowIndex + 1]
        if (prevRow && prevRow[referenceField] === row[referenceField]) {
          return { rowspan: 0, colspan: 0 }
        } else {
          let countRowspan = 1
          while (nextRow && nextRow[referenceField] === row[referenceField]) {
            nextRow = data[++countRowspan + $rowIndex]
          }
          if (countRowspan > 1) {
            return { rowspan: countRowspan, colspan: 1 }
          }
        }
      } else {
        /**
         * 相同的列数据 默认合并
         */
        // 需要合并的列字段
        let fields = ['dept_name', 'group_name']
        const cellValue = row[column.property]
        if (cellValue && fields.includes(column.property)) {
          const prevRow = visibleData[_rowIndex - 1]
          let nextRow = visibleData[_rowIndex + 1]
          if (prevRow && prevRow[column.property] === cellValue) {
            return { rowspan: 0, colspan: 0 }
          } else {
            let countRowspan = 1
            while (nextRow && nextRow[column.property] === cellValue) {
              nextRow = visibleData[++countRowspan + _rowIndex]
            }
            if (countRowspan > 1) {
              return { rowspan: countRowspan, colspan: 1 }
            }
          }
        }
      }
    },
    seqMethod (obj) {
      // 合并参考字段
      const referenceField = 'dept_name'
      obj.row.seq = obj.seq
      if (obj.rowIndex > 0) {
        if (obj.seq - obj.items[obj.rowIndex - 1].seq > 1) {
          if (
            obj.row[referenceField] ===
            obj.items[obj.rowIndex - 1][referenceField]
          ) {
            obj.row.seq = obj.items[obj.rowIndex - 1].seq
            return obj.items[obj.rowIndex - 1].seq
          } else {
            obj.row.seq = obj.items[obj.rowIndex - 1].seq + 1
            return obj.items[obj.rowIndex - 1].seq + 1
          }
        } else {
          obj.row.seq = obj.items[obj.rowIndex - 1].seq + 1
          return obj.items[obj.rowIndex - 1].seq + 1
        }
      } else {
        return obj.seq
      }
    },
    mergeRowMethod ({ row, _rowIndex, column, visibleData }) {
      // 填入需要合并的字段
      const fields = ['dept_name', 'dept_check_state', 'group_name']
      const cellValue = row[column.property]
      if (cellValue && fields.includes(column.property)) {
        const prevRow = visibleData[_rowIndex - 1]
        let nextRow = visibleData[_rowIndex + 1]
        if (prevRow && prevRow[column.property] === cellValue) {
          return { rowspan: 0, colspan: 0 }
        } else {
          let countRowspan = 1
          while (nextRow && nextRow[column.property] === cellValue) {
            nextRow = visibleData[++countRowspan + _rowIndex]
          }
          if (countRowspan > 1) {
            return { rowspan: countRowspan, colspan: 1 }
          }
        }
      }
    }
  }
}
</script>
<style lang="less" scoped>
.pages {
  width: 100%;
  height: 100%;
}
</style>
