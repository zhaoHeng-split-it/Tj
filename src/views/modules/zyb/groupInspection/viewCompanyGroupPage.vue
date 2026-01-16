<!-- 单个登记弹窗 -->
<template>
  <div>
    <el-dialog
      title="查看分组信息"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
    >
      <vxe-table
        border="full"
        auto-resize
        resizable
        height="500px"
        :loading="loadingTable"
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
        :data="dataList"
        :checkbox-config="{ reserve: true }"
        header-align="center"
        align="center"
      >
        <vxe-column type="seq" width="60" title="序号"></vxe-column>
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
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data () {
    return {
      visible: false,
      dataList: [],
      loadingTable: false
    }
  },
  methods: {
    init (id) {
      this.visible = true
      this.loadingTable = true
      this.dataList = []
      this.$http({
        url: '/company/companyGroup/queryById',
        method: 'get',
        params: {
          id: id
        }
      }).then(({data}) => {
        this.loadingTable = false
        this.dataList = data.itemGroupList
      })
    }
  }
}
</script>
<style lang="less" scoped></style>
