<!-- 团检分组弹窗 -->
<template>
  <div>
    <el-drawer title="项目详情" :visible.sync="visible" direction="rtl" size="50%">
      <div style="padding: 16px; height: 100%">
        <vxe-table
          border="full"
          auto-resize
          resizable
          height="auto"
          :loading="loading"
          size="small"
          ref="packageTable"
          show-header-overflow
          show-overflow
          highlight-hover-row
          :menu-config="{}"
          :print-config="{}"
          :import-config="{}"
          :export-config="{}"
          :sort-config="{ remote: true }"
          :data="inputForm.itemGroupList"
          :checkbox-config="{ reserve: true }"
          header-align="center"
          align="center"
        >
          <vxe-column type="seq" width="60" title="序号"></vxe-column>
		 <vxe-column field="hazardName" min-width="180" title="危害因素">
		  </vxe-column>
          <vxe-column field="groupName" min-width="180" title="组合名称">
          </vxe-column>
          <vxe-column field="sex" min-width="80" title="性别">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '不限制') }}
            </template>
          </vxe-column>
          <vxe-column field="price" min-width="80" title="单价">
          </vxe-column>
          <vxe-column field="discount" min-width="130" title="折扣">
          </vxe-column>
          <vxe-column field="amountPaid" min-width="80" title="现价">
          </vxe-column>
        </vxe-table>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import customGridSelect from '@/components/gridSelectDialog/index'
import teamGroupingService from '@/api/groupInspection/teamGroupingService'
export default {
  data () {
    return {
      visible: false,
      loading: false,
      inputForm: {
        id: '',
		hazardName:'',
        groupName: '',
        comBatch: {
          id: ''
        },
        comDept: {
          id: ''
        },
        ageLow: null,
        ageHigh: null,
        maritalStatus: '',
        tjType: '',
        isRestrictAge: '0',
        priority: '',
        num: '',
        amountReceivable: '0.00',
        discount: '10.0',
        amountPaid: '0.00',
        sex: 'NR',
        comId: '',
        checkType: '',
        checkTypeList: [],
        itemGroupList: [],
        packageGroups: []
      }
    }
  },
  components: {
    customGridSelect
  },
  methods: {
    init (id) {
      this.inputForm.id = id
      this.inputForm.itemGroupList = []
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
          // 修改或者查看
        this.loading = true
        teamGroupingService.queryById(id).then(({ data }) => {
          this.inputForm = this.recover(this.inputForm, data)
          this.loading = false
        })
      })
    },
    setRadix (e, i) {
      return (Math.round(e * 100) / 100).toFixed(2)
      e = (typeof e) === 'number' ? e.toString() : e
      if (e.indexOf('.') >= 0) {
        let length = e.split('.')[1].length === 1 ? '0' : ''
        e = e.substring(0, e.indexOf('.') + i) + length
      } else {
        e = e + '.00'
      }
      return e
    }
  }
}
</script>
<style lang="less" scoped>
::v-deep .el-drawer__header {
  margin-bottom: 10px;
}
</style>
