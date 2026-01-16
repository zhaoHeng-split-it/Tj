<!-- 批次登记 -->
<template>
    <div>
        <!-- 列表 -->
        <div class="table-cell border-primary">
            <!-- 条件查询 -->
            <div class="search border-primary">
                <div class="search--add">
                    <span>体检批次登记：
                    </span>
                    <el-button size="small" class="custom-button" @click="add">新建批次</el-button>
                    <el-button size="small" plain title="刷新" class="custom-button" icon="el-icon-refresh"
                        @click="refresh"></el-button>
                </div>
                <div class="search-input">
                    <el-input size="mini" clearable v-model="searchForm.batchName" placeholder="请输入批次名称">
                        <el-button slot="append" size="mini" icon="el-icon-search" class="custom-button"
                            @click="refreshList"></el-button>
                    </el-input>
                </div>
            </div>
            <el-table max-height="550" :data="dataList" border size="mini" @selection-change="selectionChangeHandle"
                v-loading="loading" class="table">
                <el-table-column type="selection" header-align="center" align="center" width="50">
                </el-table-column>
                <el-table-column type="index" label="序号" align="center" width="50"></el-table-column>
                <el-table-column prop="batchName" align="center" show-overflow-tooltip label="批次名称">
                </el-table-column>
								<el-table-column prop="comBatchRegisterId" align="center" show-overflow-tooltip label="HIS登记ID">
								</el-table-column>
                <!-- <el-table-column
          prop="comId"
          label="单位名称"
          align="center"
          show-overflow-tooltip>
        </el-table-column> -->
                <el-table-column prop="regPnum" label="正式登记人数" align="center">
                </el-table-column>
                <el-table-column prop="actualPnum" label="体检完成人数" align="center">
                </el-table-column>
                <el-table-column prop="jsNum" label="未检完人数" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.regPnum - scope.row.actualPnum}}</span>
<!--                        <span v-else>{{ scope.row.jsNum }}</span>-->
                    </template>
                </el-table-column>
                <el-table-column label="体检日期" align="center" show-overflow-tooltip width="280">
                    <template slot-scope="scope" v-if="scope.row.checkBeginDate && scope.row.checkEndDate">
                        {{ scope.row.checkBeginDate }} 至 {{ scope.row.checkEndDate }}
                    </template>
                </el-table-column>
                <el-table-column prop="recommender" label="健康顾问" align="center">
                </el-table-column>
                <el-table-column header-align="center" align="center" fixed="right" width="230" label="操作">
                    <template slot-scope="scope">
                        <el-button type="text" icon="el-icon-view" size="small"
                            @click="view(scope.row.id)">查看</el-button>
                        <el-button type="text" icon="el-icon-edit" size="small"
                            @click="edit(scope.row.id)">修改</el-button>
                        <el-button type="text" icon="el-icon-delete" size="small"
                            @click="del(scope.row.id)">删除</el-button>
                        <el-button v-if="scope.row.hisIsPay == '1'" type="text" icon="el-icon-document"
                            size="small" @click="his(scope.row.id)">his同步</el-button>
                        <el-upload
                                :action="`${$http.BASE_URL}/file/upload?uploadPath=company/companyBatch`"
                                :headers="{ token: $cookie.get('token') }"
                                :show-file-list="false"
                                :multiple="false"
                                :on-success="(response, file, fileList) => {onSuccess(response, file, fileList, scope.row)}">
                            <el-button type="text" icon="el-icon-upload" size="small">上传合同</el-button>
                        </el-upload>
                    </template>
                </el-table-column>
            </el-table>
            <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle" :current-page="pageNo"
                :page-sizes="[10, 20, 50, 100]" :page-size="pageSize" :total="total" background
                layout="->, total, prev, pager, next, sizes, jumper">
            </el-pagination>
        </div>
        <!-- 提示信息 -->
        <div class="notice border-primary">
            <p>操作说明</p>
            <p>第一步:
                左侧点击选择单位(选择新建批次单位)</p>
            <p>第二步:
                点击新建批次(填写自定义批次名称)</p>
            <p>第三步: 点击保存批次(保存单位批次信息)
            </p>
        </div>
        <BatchRegistrationForm ref="batchRegistrationForm" @refreshDataList="refreshList"></BatchRegistrationForm>
    </div>
</template>

<script>
import BatchRegistrationForm from './BatchRegistrationForm'
import batchRegistrationService from '@/api/groupInspection/batchRegistrationService'
export default {
  data () {
    return {
      searchForm: {
        batchName: '',
        comId: ''
      },
      dataList: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      dataListSelections: [],
      loading: false,
            // 表格样式
      headerCellStyleObject: {
        style: {
          backgroundColor: '#A6C8FF',
          color: '#868686'
        }
      }
    }
  },
  components: {
    BatchRegistrationForm
  },
  activated () {
    this.$bus.$on('TRANSFERUNIT', (data) => {
      Object.assign(this.searchForm, data)
      this.refreshList()
    })
  },
  computed: {
    unitSidebarStatus: {
      get () {
        return this.$store.state.common.unitSidebarStatus
      },
      set (val) {
        this.$store.commit('common/UPDATE_UNITSIDEBAR', val)
      }
    }
  },
  watch: {},
  methods: {
    // 上传
    onSuccess (response, file, fileList, row) {
      console.log(row, file)
      this.$http({
        url: '/filemanagement/fileManagement/save',
        method: 'post',
        data: {
          tableName: 'tj_company_batch',
          company: row.comId,
          batch: row.id,
          filePath: file.response
        }
      }).then(({data}) => {
        this.$message.success(data)
      })
    },
        // 获取数据列表
    refreshList () {
      this.loading = true
      batchRegistrationService.list({
        'current': this.pageNo,
        'size': this.pageSize,
        ...this.searchForm
      }
            ).then(({ data }) => {
                // if (data && data.success) {
              this.dataList = data.records
              this.total = data.total
              this.loading = false
                // }
            })
    },
    refresh () {
      this.loading = true
      this.$http({
        url: '/company/companyBatch/refresh?id=' + this.searchForm.comId,
        method: 'post',
      }).then(({ data }) => {
        this.loading = false
        this.refreshList()
      })
    },
        // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageNo = 1
      this.refreshList()
    },
        // 当前页
    currentChangeHandle (val) {
      this.pageNo = val
      this.refreshList()
    },
        // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val
    },
        // 新增
    add () {
      this.$refs.batchRegistrationForm.init('add', '', this.searchForm.comId)
    },
        // 修改
    edit (id) {
      id =
                id ||
                this.dataListSelections.map((item) => {
                  return item.id
                })[0]
      this.$refs.batchRegistrationForm.init('edit', id)
    },
        // 查看
    view (id) {
      this.$refs.batchRegistrationForm.init('view', id)
    },
        // 删除
    del (id) {
      let ids =
                id ||
                this.dataListSelections
                    .map((item) => {
                      return item.id
                    })
                    .join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        batchRegistrationService.delete(ids).then(({ data }) => {
                    // if (data && data.success) {
          this.$message.success(data)
          this.refreshList()
                    // }
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      })
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    his (id) {
        // scope.row.payTeamType = '1' && scope.row.hisRegisterId
      this.loading = true
      this.$http({
        url: `/company/companyBatch/companyBathToHisReg?id=${id}`,
        method: 'post'
      }).then(({ data }) => {
        if (!data) {
          this.$message.success('同步成功')
        } else {
          this.$message.error('同步失败')
        }
        this.loading = false
        this.refreshList()
      })
    }
  },
  deactivated () {
    this.$bus.$off('TRANSFERUNIT')
  }
}
</script>
<style lang="less" scoped>
.table-cell {
    margin: 16px;
    display: inline-block;
    background-color: #fff;
    width: calc(100% - 32px - 2px);
    padding: 16px;

    .search {
        height: 48px;
        padding: 0 16px;
        margin-bottom: 16px;
        background-color: #eef3ff;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .search--add {
            &>span {
                color: #548aff;
                font-size: 14px;
            }
        }

        // ::v-deep .search-input{
        //   .el-input__inner {
        //     height: 30px !important;
        //     line-height: 30px !important;
        //   }
        // }
    }

    .el-table {
        margin-bottom: 10px;
    }
}

.notice {
    // height: calc(168px - 16px * 2);
    margin: 0 16px 16px;
    padding: 16px 16px 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background-color: #eef3ff;

    p {
        color: #868686;
        font-size: 14px;
        font-family: Source Han Sans CN;
        margin: 0;
        margin-bottom: 16px;
    }
}

.custom-button {
    background-color: #548aff !important;
    color: #fff !important;
}
</style>