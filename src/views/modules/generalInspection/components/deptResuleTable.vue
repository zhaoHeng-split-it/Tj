<!-- 体检人员情况查询Table -->
<template>
  <div class="page">
    <el-button
            class="btn-style"
            type="primary"
            size="small"
            style="background: #548AFF;"
            @click="submitDeptResult"
    >保存</el-button
    >
    <vxe-table
        @cell-dblclick="cellDBLClickEvent"
        style="overflow: auto;"
        :expand-config="{ accordion: true }"
        border="full"
        auto-resize resizable
        :loading="loading"
        size="small"
        show-header-overflow
        highlight-hover-row
        :menu-config="{}"
        :print-config="{}"
        :import-config="{}"
        :export-config="{}"
        :checkbox-config="{}"
        :sort-config="{remote:false}"
        header-align="center"
        align="center"
        :data="tableData"
        :seq-config="{ seqMethod }"
        :span-method="rowspanMethod"
        ref="procedureTable"
        :scroll-y="{enabled: false}"
       >
      <vxe-column type="seq"
                  field="seq"
                  width="50">
      </vxe-column>
      <vxe-column
              field="group_name"
              width="100"
              title="组合名称">
      </vxe-column>
      <vxe-column
              field="item_name"
              width="160"
              title="项目名称">
      </vxe-column>
      <vxe-column
              field="tips_content"
              title="提示"
              width="80">
        <template slot-scope="scope">
          <div style="width: 100%;height: 20px;"
               :style="{background: scope.row.tips_color}">
            {{scope.row.tips_content}}
          </div>
        </template>
      </vxe-column>
      <vxe-column
              field="tj_value"
              width="300"
              align="left"
              title="结果">
      </vxe-column>
      <vxe-column
              field="is_zd_yang"
              width="80"
              title="重大阳性">
        <template slot-scope="scope">
          <el-checkbox @change="yangChange(scope)" true-label="1" false-label="0" v-model="scope.row.is_zd_yang"></el-checkbox>
        </template>
      </vxe-column>
      <vxe-column
              field="is_pt_yang"
              width="80"
              title="普通阳性">
        <template slot-scope="scope">
          <el-checkbox @change="yangChange(scope)" true-label="1" false-label="0" v-model="scope.row.is_pt_yang"></el-checkbox>
        </template>
      </vxe-column>
      <vxe-column
              field="reference_range"
              title="范围" width="80">
      </vxe-column>
      <vxe-column
              field="state"
              title="状态" width="80">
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
                  v-else>弃检</span>
        </template>
      </vxe-column>
      <vxe-column
          field="dept_summary"
          title="科室小结(双击修改)">
        <template slot-scope="scope">
          <span style="user-select: none">{{scope.row.dept_summary}}</span>
        </template>
      </vxe-column>
    </vxe-table>
    <el-dialog
            title="修改科室小结"
            :close-on-click-modal="false"
            :append-to-body="true"
            v-dialogDrag
            width="35%"
            class="gridDialog"
            :visible.sync="editDeptResultDialog"
    >
      <div>
        <el-input
            type="textarea"
            placeholder="请输入内容"
            rows="15"
            resize="none"
            v-model="deptSummaryResult"
        >
        </el-input>
      </div>

      <span slot="footer" class="dialog-footer">
         <el-button
                 size="small"
                 @click="editDeptResultDialog = false"
                 icon="el-icon-circle-close"
         >关闭</el-button
         >
      <el-button size="small" type="primary" @click="saveDeptResult"
      >确定</el-button
      >
      </span>
    </el-dialog>

  </div>
</template>

<script>
import generalInspection from '@/api/generalInspection/generalInspection.js'
export default {
  data () {
    return {
      editDeptResultDialog: false,
      deptSummaryResult: '',
      row: null,
      loading: false,
      tableData: []
    }
  },
  props: {
    recordId: {
      type: String,
      require: true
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
     * 2024/3/28 14:14
     * 作者：赵小赵先生
     * 保存科室结果
     **/
    submitDeptResult () {
      let postData = this.tableData.map((item) => {
        return {
          // 需要提交的字段
          id: item.id,
          deptid: item.dept_id,
          recordid: this.recordId,
          is_pt_yang: item.is_pt_yang,
          is_zd_yang: item.is_zd_yang,
          dept_summary: item.dept_summary
        }
      })
      this.loading = true
      this.$http({
        url: '/common/Zj/updateDepResult',
        method: 'post',
        data: postData
      }).then(({data}) => {
        this.loading = false
        this.$message.success(data)
      })
    },
    yangChange (scope) {
      if (scope.column.property === 'is_zd_yang' && scope.row.is_zd_yang === '1') {
        scope.row.is_pt_yang = '0'
      }
      if (scope.column.property === 'is_pt_yang' && scope.row.is_pt_yang === '1') {
        scope.row.is_zd_yang = '0'
      }
    },
    /**
     * 2024/3/28 10:18
     * 作者：赵小赵先生
     * 获取可是结果
     **/
    initiate () {
      this.loading = true
      this.$http({
        url: '/record/tjRecord/findByRecordId',
        method: 'get',
        params: {
          recordId: this.recordId
        }
      }).then(({data}) => {
        this.loading = false
        this.tableData = data.splice(0, data.length - 1)
      }).catch(() => {
        this.loading = false
      })
    },
    /**
     * 2024/3/28 9:37
     * 作者：赵小赵先生
     * 双击单元格
     **/
    cellDBLClickEvent (e) {
      if (e.column.property === 'dept_summary') {
        this.row = e.row
        let index = e.rowIndex
        this.deptSummaryResult = this.tableData[index].dept_summary
        this.editDeptResultDialog = true
      }
    },
    /**
     * 2024/3/27 17:07
     * 作者：赵小赵先生
     * 保存科室小结
     **/
    saveDeptResult () {
      generalInspection.updateDeptSummary({
        recordId: this.recordId,
        deptId: this.row.dept_id,
        summary: this.deptSummaryResult
      }).then(({data}) => {
        this.editDeptResultDialog = false
        this.initiate()
        console.log(data)
      })
    },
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
      if (column.property === 'seq' || column.property === 'dept_check_state' || column.property === 'group_name' || column.property === 'dept_summary') {
        // 合并参考字段,根据此字段进行合并行
        const referenceField = column.property === 'dept_summary' ? 'dept_id' : 'group_name'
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
      }
      // else if (column.property === 'dept_summary') {
      //   const referenceField = 'dept_id'
      // }
      else {
        /**
         * 相同的列数据 默认合并
         */
            // 需要合并的列字段
        let fields = ['group_name']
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
      const referenceField = 'group_name'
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
      const fields = ['group_name', 'dept_check_state', 'group_name', 'dept_summary']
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
