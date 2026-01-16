<!-- 选择人员 -->
<template>
  <div class="pages1 border-primary">
    <!-- 条件按查询 -->
    <div class="search border-primary">
      <el-form :inline="true" class="query-form" size="mini" ref="searchForm" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="体检号:" prop="recordId">
          <el-input v-model="searchForm.recordId" placeholder="请输入体检号" clearable></el-input>
        </el-form-item>
        <el-form-item label="单位:" prop="com.id">
          <el-select v-model="searchForm.com.id" placeholder="请选择" @change="selectCom()">
            <el-option
              v-for="item in comList"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
         <el-form-item label="批次:" prop="comBatch.id">
          <el-select v-model="searchForm.comBatch.id" placeholder="请选择" @change="refreshList">
            <el-option
              v-for="item in batchList"
              :key="item.id"
              :label="item.batchName"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="性别:" prop="sex">
            <el-select v-model="searchForm.sex" placeholder="请选择" @change="refreshList">
              <el-option
                v-for="item in $dictUtils.getDictList('DICT_SEX')"
                :key="item.id"
                :label="item.label"
                :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        <el-form-item label="总检:" prop="isEndSummary">
            <el-select style="width: 130px;" v-model="searchForm.isEndSummary" placeholder="请选择" @change="refreshList">
              <el-option label="已总检" value="1"></el-option>
              <el-option label="未总检" value="0"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="状态:" prop="tjState">
            <el-select style="width: 130px;" v-model="searchForm.tjState" placeholder="请选择" @change="refreshList">
              <el-option label="预登记" value="0"></el-option>
              <el-option label="未录入" value="2"></el-option>
              <el-option label="录入中" value="3"></el-option>
              <el-option label="录入结束" value="4"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="体检日期:" prop="date">
            <el-date-picker style="width: 240px" v-model="searchForm.date" 
            type="daterange" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd"></el-date-picker>
          </el-form-item>
          <el-form-item label="结果:" prop="tjResult">
            <el-select style="width: 130px;" v-model="searchForm.tjResult" placeholder="请选择">
              <el-option label="全部" value="0"></el-option>
              <el-option label="阳性" value="1"></el-option>
              <el-option label="弃检" value="2"></el-option>
            </el-select>
          </el-form-item>
        <el-form-item>
          <el-button class="custom-button" @click="refreshList()" size="mini">查询</el-button>
          <el-button @click="resetSearch()" size="mini">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格统计 -->
    <div class="table">
       <el-table height="375px"
                 ref="tjRecordTable"
                 :data="dataList"
                 border size="mini"
                 @selection-change="selectionChangeHandle"
                 v-loading="loading">
        <el-table-column fixed="left" type="selection" header-align="center" align="center" width="50"> </el-table-column>
        <el-table-column fixed="left" type="index" label="序号" align="center" width="50"></el-table-column>
        <el-table-column prop="id" align="center" show-overflow-tooltip label="体检编号" width="120"></el-table-column>
        <el-table-column prop="archive.id" label="档案号" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="archive.realName" label="姓名" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="archive.sex" label="性别" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.archive.sex, '-')}}
          </template>
        </el-table-column>
        <el-table-column prop="age" label="年龄" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="archive.mobile" label="电话" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="isEndSummary" label="总检" align="center" show-overflow-tooltip>
          <template #default="{row}">
            {{ row.isEndSummary == '1' ? '已总检': '未总检'}}
          </template>
        </el-table-column>
          <el-table-column prop="tjState" label="状态" align="center">
          <template slot-scope="scope">
            {{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-') }}
          </template>
        </el-table-column>
        <el-table-column prop="tjDate" label="体检日期" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="regDate" label="登记日期" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="tjType" label="体检类型" align="center" show-overflow-tooltip>
           <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_TJ_TYPE', scope.row.tjType, '-') }}
            </template>
        </el-table-column>
        <el-table-column prop="archive.birthday" label="出生日期" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="com.name" label="单位" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="comBatch.batchName" label="批次" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="comGroup.groupName" label="分组" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="subscribeDate" label="预约日期" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="isGetReport" label="领取报告" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('yes_no', scope.row.isGetReport, '-') }}
            </template>
        </el-table-column>
        <el-table-column prop="getReportDate" label="领取时间" align="center" show-overflow-tooltip> </el-table-column>
      </el-table>
      <el-pagination 
        @size-change="sizeChangeHandle" 
        @current-change="currentChangeHandle" 
        :current-page="pageNo" 
        :page-sizes="[10, 20, 50, 100]" 
        :page-size="pageSize" 
        :total="total" 
        background
        layout="->, total, prev, pager, next, sizes, jumper"> 
      </el-pagination>
      <div class="control">
        <el-button size="small" class="custom-button1" @click="exportSign(1)">人员信息导出</el-button>
        <el-button size="small" class="custom-button1" @click="exportSign(2)">体检结果导出</el-button>
        <el-button size="small" class="custom-button1" @click="exportSign(3)">项目明细导出</el-button>
        <el-button size="small" class="custom-button1" @click="exportSign(4)">小项导出</el-button>
        <el-button size="small" type="primary" @click="submit()">总检汇总</el-button>
        <el-button size="small" type="info" @click="close">返回</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import GridSelect from '@/components/gridSelect/index.vue'

export default {
  data () {
    return {
      searchForm: {
        recordId: '',
        com: {
          id: ''
        },
        comBatch: {
          id: ''
        },
        realName: '',
        tjState: '',
        isEndSummary: '',
        sex: '',
        date: [],
        tjResult: ''
      },
      comList: [],
      batchList: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      dataListSelections: [],
      dataListAllSelections: [],        // 选中的所有数据集合
      loading: false,
      dataList: [],
      comName: '',
      inputForm: {
        selectIds: [],
        mode: 'selected',
        filename: '总检汇总',
        sheetName: '文件'
      }
    }
  },
  components: {
    GridSelect
  },
  computed: {},
  watch: {},
  methods: {
    init () {
      this.dataListAllSelections = []
      this.dataListSelections = []
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.$http({
        url: `/record/tjRecord/list`,
        method: 'get',
        params: {
          'current': this.pageNo,
          'size': this.pageSize,
          ...this.lodash.omit(this.searchForm, 'date'),
          'startDate': this.searchForm.date && this.searchForm.date.length > 0 ? this.searchForm.date[0] : '',
          'endDate': this.searchForm.date && this.searchForm.date.length > 0 ? this.searchForm.date[1] : ''
        }
      }).then(({ data }) => {
        this.dataList = data.records
        this.total = data.total
        this.getComList()
        this.loading = false
        this.$nextTick(() => {
          this.setSelectRow()
        })
      })
    },
    // 获取单位
    getComList () {
      this.$http({
        url: '/company/company/list',
        method: 'get',
        params: {
          'size': '-1',
          'delFlag': '0'
        }
      }).then(({data}) => {
        this.comList = data.records
      })
    },
    selectCom () {
      this.batchList = []
      if (this.searchForm.comId !== '') {
        this.comList.forEach(item => {
          if (item.id === this.searchForm.comId) { this.comName = item.name }
        })
        this.getBatchList()
      }
    },
    getBatchList () {
      this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.searchForm.com.id
        }
      }).then(({ data }) => {
        this.batchList = data.records
      })
    },
    // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageNo = 1
      this.refreshList()
      this.$nextTick(() => {
        this.changePageCoreRecordData()
      })
    },
    // 当前页
    currentChangeHandle (val) {
      this.pageNo = val
      this.refreshList()
      this.$nextTick(() => {
        this.changePageCoreRecordData()
      })
    },
    submit () {
      if (this.searchForm.com.id !== '') {
        if (this.searchForm.comBatch.id !== '') {
          if (this.dataListAllSelections.length > 0) {
            let comBatchName = ''
            this.batchList.forEach(item => {
              if (item.id === this.searchForm.comBatch.id) {
                comBatchName = item.batchName
              }
            })
            this.inputForm.selectIds = this.dataListAllSelections.map(item => item.id)
            this.$http({
              url: '/item/itemResult/generalInspectionSummary',
              method: 'post',
              params: {
                comId: this.searchForm.com.id,
                comBatchId: this.searchForm.comBatch.id
              },
              responseType: 'blob',
              data: this.inputForm
            }).then(({data}) => {
              this.$utils.downloadExcel(data, `${this.comName}单位-${comBatchName}批次-总检汇总导出`)
              // exportExcel(`${this.comName}单位-${comBatchName}批次-总检汇总导出`, data, 'aoa', [])
            })
          } else {
            this.$message.warning('请至少选择一项导出')
          }
        } else {
          this.$message.warning('请继续选择批次')
        }
      } else {
        this.$message.warning('请先选择单位，再选择批次')
      }
    },
    close () {
      this.$emit('closeDialog')
    },
    // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val || []
      this.$nextTick(() => {
        this.changePageCoreRecordData()
      })
    },
    resetSearch () {
      this.dialogVisible = false
      this.batchList = []
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    exportSign (type) {
      if (this.dataListAllSelections.length > 0) {
        let ids = this.dataListAllSelections.map((item) => item.id).join(',')
        this.$bus.$emit('EXPORT', ids, type, this.searchForm.tjResult)
        this.$emit('closeDialog')
      } else {
        this.$message.warning('请至少选择一个人员！')
      }
    },
    changePageCoreRecordData () {
      // 所有集合列表为空
      if (!this.dataListAllSelections.length) {
        this.dataListAllSelections = this.dataListSelections
        return
      }
      // 获取所有集合列表id
      let selectAllIds = this.dataListAllSelections.map((item) => {
        return item.id
      })

      let selectIds = []
      // 获取当前页选中的id
      this.dataListSelections.forEach(row => {
        selectIds.push(row.id)
        // 如果总选择里面不包含当前页选中的数据，那么就加入到总选择集合里
        if (selectAllIds.indexOf(row.id) < 0) {
          this.dataListAllSelections.push(row)
        }
      })
      let noSelectIds = []
      // 得到当前页没有选中的id
      this.dataList.forEach(row => {
        if (selectIds.indexOf(row.id) < 0) {
          noSelectIds.push(row.id)
        }
      })
      noSelectIds.forEach(id => {
        if (selectAllIds.indexOf(id) >= 0) {
          for (let i = 0; i < this.dataListAllSelections.length; i++) {
            if (this.dataListAllSelections[i].id === id) {
              // 如果总选择中有未被选中的，那么就删除这条
              this.dataListAllSelections.splice(i, 1)
              break
            }
          }
        }
      })
    },
    setSelectRow () {
      if (!this.dataListAllSelections.length) {
        this.$refs.tjRecordTable.clearSelection()
        return
      }
      let selectAllIds = this.dataListAllSelections.map((item) => {
        return item.id
      })
      this.$refs.tjRecordTable.clearSelection()
      for (let i = 0; i < this.dataList.length; i++) {
        if (selectAllIds.indexOf(this.dataList[i].id) >= 0) {
          // 设置选中，记住table组件需要使用ref="table"
          this.$refs.tjRecordTable.toggleRowSelection(this.dataList[i], true)
        }
      }
    }
  },
  mounted () {
  }
}
</script>
<style lang="less" scoped>
.pages1 {
  width: 100%;
  height: 100%;
  background-color: #fff;
  padding: 16px;
  overflow: auto;
  box-sizing: border-box;
  .search {
    padding: 8px 16px;
    background-color: #E6F0FF;
    margin-bottom: 16px;
    .el-form-item {
      margin-bottom: 10px;
    }
  }
  .table {
    height: 100%;
    .el-table {
      margin-bottom: 16px;
    }
  }
  .control {
    margin-top: 16px;
    text-align: center;
  }
}
.custom-button {
  background-color: #548AFF !important;
  color: #fff !important;
}
.custom-button1 {
  background-color: #3DD0FF !important;
  color: #fff !important;
}
</style>