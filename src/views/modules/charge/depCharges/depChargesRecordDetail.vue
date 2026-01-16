<template>
  <div>
    <el-dialog title="费用明细" :close-on-click-modal="false" v-dialogDrag :visible.sync="visible">
      <el-form dis style="position: relative;" :model="inputForm" size="small" ref="inputForm" v-loading="loading"
        label-width="80px">
        <el-row :gutter="15">
          <el-col :span="12" class="readonly">
            <el-form-item prop="costType" label="费用类型:">
                <span :style="{color: inputForm.batchCostDTO.costType == '1' ? 'green' : 'red'}">
                    {{ inputForm.batchCostDTO.costType == '1' ? '收费' : '退费' }}
                  </span>
            </el-form-item>
          </el-col>
            <el-col :span="12" class="readonly">
                <el-form-item prop="costType" label="结算人数:">
                    {{inputForm.batchCostDTO.jsNum}}
                </el-form-item>
            </el-col>
          <el-col :span="12" class="readonly">
            <el-form-item prop="amountPaid" label="金额(元):">
                {{inputForm.batchCostDTO.amountReceivable}}
            </el-form-item>
          </el-col>
          <el-col :span="12" class="readonly">
            <el-form-item prop="createDate" label="创建时间:">
                {{inputForm.batchCostDTO.createDate}}
            </el-form-item>
          </el-col>
          <el-col :span="24" class="readonly">
            <el-form-item prop="remark" label="备注信息:">
              {{inputForm.batchCostDTO.remark}}
            </el-form-item>
          </el-col>
        </el-row>
        <el-table :data="inputForm.mapList" border size="small" class="table">
          <el-table-column type="index" align="center" label="序号" width="50"></el-table-column>
          <el-table-column prop="recordId" label="体检编号" align="center"> </el-table-column>
          <el-table-column prop="archiveId" label="档案编号" align="center"> </el-table-column>
          <el-table-column prop="realName" label="姓名" align="center"> </el-table-column>
          <el-table-column prop="sex" label="性别" align="center">
              <template slot-scope="scope">
                  {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '-')}}
              </template>
          </el-table-column>
          <el-table-column prop="age" label="年龄" align="center"> </el-table-column>
          <el-table-column prop="tjDate" label="体检日期" align="center"> </el-table-column>
          <el-table-column prop="groupName" label="分组名称" align="center"> </el-table-column>
          <el-table-column prop="amountPaid" label="金额(元)" align="center"> </el-table-column>
        </el-table>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import depChargesService from '@/api/charge/depChargesService'
export default {
  data () {
    return {
      visible: false,
      loading: false,
      dataList: [],
      inputForm: {
        batchCostDTO: {
          costType: '',
          jsNum: '',
          amountReceivable: '',
          createDate: '',
          remark: ''
        },
        mapList: []
      }
    }
  },
  methods: {
    init (id) {
      this.visible = true
      this.loading = true
      this.$nextTick(() => {
        // 列表数据初始化
        this.dataList = []
        // 表单数据初始化
        this.$refs.inputForm.resetFields()
        depChargesService.queryDetail({id: id}).then(({ data }) => {
          // console.log(data)
          this.inputForm = this.recover(this.inputForm, data)
          // this.dataList = [...data.detailDTOList, { groupName: '合计', amountPaid: data.amountPaid }]
          // console.log(data)
          this.loading = false
        }).catch(() => {

        })
      })
    }
  }
}
</script>
