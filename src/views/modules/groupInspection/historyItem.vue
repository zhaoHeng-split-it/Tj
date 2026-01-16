<!-- 批量登记弹窗 -->
<template>
    <div>
        <el-dialog width="60%" title="选择历次分组项目" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
            <el-form :inline="true" :model="searchForm" ref="searchForm" label-width="120px" >
                <el-row :gutter="15">
                    <el-col :span="24">
                        <el-form-item label="批次:" prop="comBatchId">
                            <el-select size="mini" @change="getGroupList" v-model="searchForm.comBatchId" placeholder="请选择批次" clearable>
                                <el-option v-for="item in batchList" :key="item.id" :label="item.batchName" :value="item.id"> </el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="分组:" prop="groupId">
                            <el-select size="mini" v-model="searchForm.groupId" placeholder="请选择批次" clearable>
                                <el-option v-for="item in groupList" :key="item.id" :label="item.groupName" :value="item.id"> </el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item>
                            <el-button  class="custom-button" size="mini" @click="refreshList">查询</el-button>
                            <el-button  size="mini" @click="resetSearch">重置</el-button>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div style="background: #fff; min-height: 300px; margin-top: 10px">
                <vxe-table
                        border="full"
                        auto-resize
                        resizable
                        height="auto"
                        max-height="500px"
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
                        :data="itemGroupList"
                        :checkbox-config="{ reserve: true }"
                        header-align="center"
                        align="center"
                        empty-text="暂无体检项目"
                >
                    <vxe-column type="seq" width="60" title="序号"></vxe-column>
                    <vxe-column field="groupName" min-width="180" title="组合名称">
                    </vxe-column>
                    <vxe-column field="sex" min-width="80" title="性别">
                        <template slot-scope="scope">
                            {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '不限制') }}
                        </template>
                    </vxe-column>
                    <vxe-column field="amountReceivable" min-width="80" title="单价">
                    </vxe-column>
                    <vxe-column field="discount" min-width="130" title="折扣">
                    </vxe-column>
                    <vxe-column field="amountPaid" min-width="80" title="现价">
                    </vxe-column>
                </vxe-table>
            </div>
            <span slot="footer" class="dialog-footer">
              <el-button size="mini" @click="visible = false">关闭</el-button>
              <el-button size="mini" type="primary" v-noMoreClick @click="submit">使用</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
export default {
  data () {
    return {
      visible: false,
      dialogVisible: false,
      outerVisible: false,
      searchForm: {
        comBatchId: '',
        groupId: ''
      },
      batchList: [],
      comId: '',
      groupList: [],
      loadingTable: false,
      itemGroupList: []
    }
  },
  components: {
  },
  methods: {
    submit () {
      this.$emit('saveHistory', this.itemGroupList)
      this.resetSearch()
      this.visible = false
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.itemGroupList = []
    },
    refreshList () {
      if (!this.searchForm.groupId) {
        this.$message.error('请选择分组')
        return
      }
      this.loadingTable = true
      this.$http({
        url: `/company/companyGroup/queryById`,
        method: 'get',
        params: {
          id: this.searchForm.groupId
        }
      }).then(({data}) => {
        this.loadingTable = false
        this.itemGroupList = data.itemGroupList
      })
    },
    // 入口函数
    init (id) {
      this.visible = true
      this.comId = id
      this.getBatchList()
    },
    getBatchList () {
      this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.comId
        }
      }).then(({data}) => {
        this.batchList = data.records
      })
    },
    // /company/companyGroup/list
    getGroupList () {
      if (!this.searchForm.comBatchId) return
      this.$http({
        url: `/company/companyGroup/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.comId,
          comBatchId: this.searchForm.comBatchId
        }
      }).then(({data}) => {
        this.groupList = data.records
        console.log(this.groupList)
      })
    }
  }
}
</script>
<style lang="less" scoped>
.selectdate {
  width: 125px !important;
}
.download-tip {
  color: rgba(95, 95, 224, 0.99);
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
}
.custom-button {
  background-color: #548aff !important;
  color: #fff !important;
}
</style>
