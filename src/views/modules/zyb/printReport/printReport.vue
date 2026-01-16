<!-- 报告打印 -->
<template>
  <div class="pages">
    <div class="search border-primary">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm"
               @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="体检号/档案号" prop="recordOrArchive">
          <el-input v-model="searchForm.recordOrArchive" placeholder="请输入体检号/档案号" clearable></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="realName">
          <el-input v-model="searchForm.realName" placeholder="请输入姓名" clearable></el-input>
        </el-form-item>
        <el-form-item label="身份证号"  prop="idCard">
          <IdCardReader
              size="mini"
              v-model="searchForm.idCard"
              placeholder="请输入身份证号"
              read-btn-text="读取"
              @readSuccess="handleReadSuccess"
          />
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-select v-model="searchForm.sex" placeholder="请选择">
            <el-option
                v-for="item in $dictUtils.getDictList('DICT_SEX')"
                :key="item.value"
                :label="item.label"
                :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="团检单位" prop="com.id">
          <GridSelect
              size="mini"
              ref="customGridSelect"
              title="选择单位"
              placeholder="选择单位"
              labelName = 'name'
              labelValue = 'id'
              :value = "searchForm.com.id"
              :limit = '1'
              @getValue='conIdChange'
              :columns="[
                        {
                          prop: 'name',
                          label: '单位名称'
                        }, {
                          prop: 'code',
                          label: '单位编号'
                        }
                      ]"
              :searchs="[
                        {
                          prop: 'name',
                          label: '单位名称'
                        }
                      ]"
              dataListUrl="/company/company/list?zybComName=1"
              queryEntityUrl="/company/company/queryById">
          </GridSelect>
        </el-form-item>
        <el-form-item label="批次" prop="comBatch.id">
          <el-select
              clearable
              size="mini"
              v-model="searchForm.comBatch.id"
              placeholder="请选择"
              @change="getGroupList"
          >
            <el-option
                v-for="item in batchList"
                :key="item.id"
                :label="item.batchName"
                :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="分组" prop="comGroup.id">
          <el-select
              clearable
              size="mini"
              v-model="searchForm.comGroup.id"
              placeholder="请选择"
          >
            <el-option
                v-for="item in groupList"
                :key="item.id"
                :label="item.groupName"
                :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="部门" prop="comDept.id">
          <el-select
              clearable
              size="mini"
              v-model="searchForm.comDept.id"
              placeholder="请选择"
          >
            <el-option
                v-for="item in deptList"
                :key="item.id"
                :label="item.deptName"
                :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="状态" prop="tjState">
          <el-select v-model="searchForm.tjState" placeholder="请选择">
            <el-option
                v-for="item in $dictUtils.getDictList('DICT_TJ_STATE')"
                :key="item.value"
                :label="item.label"
                :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="确认到检" prop="isAdvance">
          <el-select v-model="searchForm.isAdvance" placeholder="请选择">
            <el-option
                v-for="item in $dictUtils.getDictList('yes_no')"
                :key="item.value"
                :label="item.label"
                :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="领取报告" prop="isGetReport">
          <el-select v-model="searchForm.isGetReport" placeholder="请选择">
            <el-option label="已领取" value="1"/>
            <el-option label="未领取" value="0"/>
          </el-select>
        </el-form-item>
        <el-form-item label="打印报告" prop="isPrintGuideZj">
          <el-select v-model="searchForm.isPrintGuideZj" placeholder="请选择">
            <el-option label="已打印" value="1"/>
            <el-option label="未打印" value="0"/>
          </el-select>
        </el-form-item>
        <el-form-item label="导检单" prop="isPrintGuide">
          <el-select v-model="searchForm.isPrintGuide" placeholder="请选择">
            <el-option label="未打印" value="0"/>
            <el-option label="待回收" value="1"/>
            <el-option label="已回收" value="2"/>
          </el-select>
        </el-form-item>
        <el-form-item label="总检" prop="isEndSummary">
          <el-select v-model="searchForm.isEndSummary" placeholder="请选择">
            <el-option label="已总检" value="1"/>
            <el-option label="已预总检" value="2"/>
            <el-option label="未总检" value="0"/>
          </el-select>
        </el-form-item>
        <el-form-item label="审核状态" prop="isSummaryApprove">
          <el-select v-model="searchForm.isSummaryApprove" placeholder="请选择">
            <el-option label="已审核" value="1"/>
            <el-option label="未审核" value="0"/>
          </el-select>
        </el-form-item>
        <el-form-item label="体检类型" prop="tjType">
          <el-select disabled
              v-model="searchForm.tjType"
              placeholder="请选择"
              style="width: 100%"
          >
            <el-option
                v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')"
                :key="item.value"
                :label="item.label"
                :value="item.value"
            ></el-option>
          </el-select>
          <!--          <el-select v-model="searchForm.isSummaryApprove" placeholder="请选择">-->
          <!--            <el-option label="已审核" value="1"/>-->
          <!--            <el-option label="未审核" value="0"/>-->
          <!--          </el-select>-->
        </el-form-item>
        <el-form-item label="体检时间" prop="date">
          <el-date-picker
              style="width: 240px;"
              v-model="searchForm.date"
              type="daterange"
              clearable
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="上传状态" prop="isUploadBhk">
          <el-select v-model="searchForm.isUploadBhk"  placeholder="请选择">
            <el-option label="全部"  value=""/>
            <el-option label="待上传"  value="1" />
            <el-option label="上传失败"  value="2" />
            <el-option label="上传成功"  value="3"/>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="mini">查询</el-button>
          <el-button @click="resetSearch()" size="mini">重置</el-button>
          <el-button type="success" @click="printAll()" :disabled="dataListSelections.length === 0" size="mini">批量打印</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格统计 -->
    <div class="table">
      <el-table height="calc(100% - 50px)" :data="dataList" border size="mini" @selection-change="selectionChangeHandle" v-loading="loading">
        <el-table-column fixed="left" type="selection" header-align="center" align="center" width="50"> </el-table-column>
        <el-table-column fixed="left" type="index" label="序号" align="center" width="50"></el-table-column>
        <el-table-column prop="id" align="center" show-overflow-tooltip label="体检号" width="100"></el-table-column>
        <el-table-column prop="archive.realName" label="姓名" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="archive.realName" label="照片" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            <img style="width: 100%" :src="scope.row.archive.photo" alt="">
          </template>
        </el-table-column>
        <el-table-column prop="tjState" label="状态" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.tjState === '0'" class="mark_darkgoldenrod">{{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')}}</span>
            <span v-else-if="scope.row.tjState === '2'" class="mark_gray">{{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')}}</span>
            <span v-else-if="scope.row.tjState === '3'" class="mark_crimson">{{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')}}</span>
            <span v-else-if="scope.row.tjState === '4'" class="mark_green">{{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')}}</span>
            <span v-else-if="scope.row.tjState === '5'" class="mark_red">{{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')}}</span>
            <span v-else-if="scope.row.tjState === '6'" class="mark_blue">{{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')}}</span>
            <span v-else>{{ $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="archive.sex" label="性别" align="center" width="50">
          <template slot-scope="scope">
            {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.archive && scope.row.archive.sex, '-')}}
          </template>
        </el-table-column>
        <el-table-column prop="age" label="年龄" align="center" width="50"> </el-table-column>
        <el-table-column prop="archive.mobile" label="电话" align="center" width="120"> </el-table-column>
        <!--        <el-table-column prop="remarks" label="备注" align="center" show-overflow-tooltip> </el-table-column>-->
        <el-table-column prop="isEndSummary" label="总检" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            <span :class="[scope.row.isEndSummary === '1' ? 'mark_green' : 'mark_red']">{{scope.row.isEndSummary === '0' ? '未总检' : scope.row.isEndSummary === '1' ? '已总检': '已预总检'}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="summaryDate" label="总检日期" align="center" show-overflow-tooltip> </el-table-column>
        <!--        <el-table-column prop="subscribeDate" label="预约日期" align="center" show-overflow-tooltip> </el-table-column>-->
        <el-table-column prop="tjDate" label="体检日期" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="regDate" label="登记日期" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="isPrintGuide" label="导检单" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            {{scope.row.isPrintGuide === '0' ? '未打印' : scope.row.isPrintGuide === '1' ? '待回收' : '已回收'}}
          </template>
        </el-table-column>
        <el-table-column prop="isCom" label="体检分类" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            {{ scope.row.isCom === '0' ? '个人' : '单位'}}
          </template>
        </el-table-column>
        <el-table-column prop="tjType" label="体检类型" align="center" width="100">
          <template slot-scope="scope">
            {{ $dictUtils.getDictLabel('DICT_TJ_TYPE', scope.row.tjType, '-') }}
          </template>
        </el-table-column>
        <!--        <el-table-column prop="archive.isvip" label="VIP" align="center" width="50">-->
        <!--          <template slot-scope="scope">-->
        <!--            <span :class="[scope.row.archive.isvip === '1' ? 'mark_green' : 'mark_red']">{{ $dictUtils.getDictLabel('yes_no', scope.row.archive.isvip, '-') }}</span>-->
        <!--          </template>-->
        <!--        </el-table-column>-->
        <el-table-column prop="isTjreplace" label="替检" align="center" width="50">
          <template slot-scope="scope">
            <span :class="[scope.row.isTjreplace === '1' ? 'mark_green' : 'mark_red']">{{ $dictUtils.getDictLabel('yes_no', scope.row.isTjreplace, '-') }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="isAdvance" label="到检" align="center" width="50">
          <template slot-scope="scope">
            <span :class="[scope.row.isAdvance === '1' ? 'mark_green' : 'mark_red']">{{ $dictUtils.getDictLabel('yes_no', scope.row.isAdvance, '-') }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="archive.id" label="档案号" align="center" width="120"> </el-table-column>
        <el-table-column prop="archive.birthday" label="出生日期" align="center" width="100"> </el-table-column>
        <el-table-column prop="com.name" label="单位" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="comBatch.batchName" label="批次" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="comGroup.groupName" label="分组" align="center" show-overflow-tooltip> </el-table-column>
        <!--        <el-table-column prop="isGetReport" label="领取报告" align="center" show-overflow-tooltip>-->
        <!--          <template slot-scope="scope">-->
        <!--            {{ scope.row.isGetReport === '0' ? '未领取' : '已领取'}}-->
        <!--          </template>-->
        <!--        </el-table-column>-->
        <!--        <el-table-column prop="getReportDate" label="领取时间" align="center" show-overflow-tooltip> </el-table-column>-->
        <el-table-column prop="isPrintGuideZj" label="报告打印" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            <span :class="[scope.row.isPrintGuideZj === '1' ? 'mark_green' : 'mark_red']">{{ scope.row.isPrintGuideZj === '0' ? '未打印' : '已打印'}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="isSummaryApprove" label="审核状态" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            <span :class="[scope.row.isSummaryApprove === '1' ? 'mark_green' : 'mark_red']">{{ scope.row.isSummaryApprove === '0' ? '未审核' : '已审核'}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="summaryApproveDate" label="审核时间" align="center" show-overflow-tooltip> </el-table-column>
        <!--        <el-table-column prop="summaryApproveMan" label="审核人" align="center" show-overflow-tooltip> </el-table-column>-->
        <el-table-column prop="amountPaid" label="金额" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="isPay" label="付费状态" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
          	<span>
          			<el-tag v-if="['0', '2', '5', '7'].includes(scope.row.isPay)" type="danger"> {{ $dictUtils.getDictLabel('tj_is_pay', scope.row.isPay, '-') }}</el-tag>
          			<el-tag v-if="['3', '4'].includes(scope.row.isPay)" > {{ $dictUtils.getDictLabel('tj_is_pay', scope.row.isPay, '-') }}</el-tag>
          			<el-tag v-if="['1', '6'].includes(scope.row.isPay)"  type="success" >{{ $dictUtils.getDictLabel('tj_is_pay', scope.row.isPay, '-') }}</el-tag>
          	</span>
          </template>
        </el-table-column>
        <el-table-column prop="isPay" label="上传状态" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
          	<span>
          			 <el-tag v-if="scope.row.isUploadBhk==='3'" type="primary">
              {{ '成功' }}
            </el-tag>
            <el-tag v-if="scope.row.isUploadBhk==='2'" type="danger">
              {{ '失败' }}
            </el-tag>
            <el-tag v-else type="danger">
              {{ '待上传' }}
            </el-tag>
          	</span>
          </template>
        </el-table-column>
        <el-table-column header-align="center"  align="left" fixed="right" width="220px" label="操作">
          <template slot-scope="scope">
            <el-button type="text"
                       :disabled="scope.row.step !== '3'"
                       icon="el-icon-view" size="small"
                       @click="printReport(scope.row.id)">打印报告</el-button>
            <el-button type="text" :disabled="scope.row.isUploadBhk !== '2'"
                       icon="el-icon-upload" size="small"
                       @click="uploadLog(scope.row.id)">查看原因
            </el-button>
            <el-button type="text" :disabled="scope.row.isUploadBhk === '3' || scope.row.isCom!=='1' "
                       icon="el-icon-upload" size="small"
                       @click="upload(scope.row.id,scope.row.isUploadBhk)">上传</el-button>
<!--            :disabled="scope.row.isUploadBhk === '2'"-->

            <!--            <el-button type="text" v-if="reviewCount === '0'" :disabled="scope.row.isEndSummary !== '1'" icon="el-icon-view" size="small" @click="printReport(scope.row.id)">打印报告</el-button>-->
            <!--            <el-button type="text" v-else :disabled="scope.row.isSummaryApprove === '0'" icon="el-icon-view" size="small" @click="printReport(scope.row.id)">打印报告</el-button>-->
          </template>
        </el-table-column>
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
    </div>
    <reportComponent ref="reportComponent"></reportComponent>
    <ListSelectDrawer ref="ListSelectDrawer"></ListSelectDrawer>
  </div>
</template>

<script>
import reportComponent from '@/components/reportComponent'
import GridSelect from '@/components/gridSelect/index.vue'
import IdCardReader from '@/components/readIdCard'
import ListSelectDrawer from './ListSelectDrawer'

export default {
  data () {
    return {
      reviewCount: '',
      loading: false,
      dataList: [],
      dataListSelections: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      searchForm: {
        recordOrArchive: '',
        sex: '',
        realName: '',
        idCard: '',
        date: [],
        tjState: '',
        isAdvance: '',
        isGetReport: '',
        isPrintGuide: '',
        isEndSummary: '',
        isSummaryApprove: '',
        isPrintGuideZj: '',
        isUploadBhk: '',
        tjType: this.$route.query.tj_type,
        com: {
          id: ''
        },
        comBatch: {
          id: ''
        },
        comGroup: {
          id: ''
        },
        comDept: {
          id: ''
        } // 单位部门ID
      },
      batchList: [],
      groupList: [],
      deptList: [],
      websocket: null
    }
  },
  components: {
    reportComponent,
    GridSelect,
    IdCardReader,
    ListSelectDrawer
  },
  computed: {
  },
  watch: {},
  activated () {
    if (this.searchForm.date.length === 0) {
      this.searchForm.date = [this.moment().subtract(1, 'months').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
    }
    this.refreshList()
    // console.log(this.$store.state.config)
    this.reviewCount = this.$store.state.config.reviewCount
  },
  deactivated () {
    if (this.websocket) {
      this.websocket.close(3003, '手动断开')
      this.websocket.onclose = () => { }
    }
  },
  methods: {
    // 上传
    upload (id, isUploadBhk) {
      let url = '/zybrecord/tjRecord/uploadBhkInfoAdd'
      if (isUploadBhk === '2') { // 失败后重新上传
        url = '/zybrecord/tjRecord/uploadBhkInfoUpdate'
      }
      let ids = id || this.$refs.tjRecordTable.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      this.$confirm(`确定上传所选项报告数据吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        this.$http({
          url: url,
          method: 'post',
          params: {
            id: ids
          }
        }).then(({data}) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    uploadLog (id) {
      this.$refs.ListSelectDrawer.init(id)
    },
    handleReadSuccess (info) {
      this.searchForm.realName = info.realName
      this.searchForm.sex = info.sex
    },
    printAll () {
      console.log(this.dataListSelections)
      let ids = this.dataListSelections.map(item => item.id).join(',')
      this.websocket = new WebSocket('ws://127.0.0.1:8081')
      this.websocket.onopen = () => {
        this.websocket.send('PLDYZYB|' + ids + '|7_职业病报告')
      }
      this.websocket.onmessage = (e) => {
        if (e.data === 'PrintSuccess') {
          // this.loading = false
          this.$message.success('打印完成')
        }
      }
    },
    conIdChange ({id}) {
      this.searchForm.com.id = id
      this.getBatchList()
    },
    // 获取批次列表
    getBatchList () {
      this.batchList = []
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
      this.getDeptList()
    },
    // 获取分组列表
    getGroupList () {
      this.groupList = []
      this.searchForm.groupId = ''
      this.$http({
        url: `/company/companyGroup/list`,
        method: 'get',
        params: {
          size: -1,
          comBatchId: this.searchForm.comBatch.id
        }
      }).then(({ data }) => {
        this.groupList = data.records
      })
    },
    // 获取部门列表
    getDeptList () {
      this.deptList = []
      this.$http({
        url: `/company/companyDept/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.searchForm.com.id
        }
      }).then(({ data }) => {
        this.deptList = data.records
      })
    },
    printReport (id) {
      // 7 zyb
      this.$refs.reportComponent.init({
        type: '7',
        recordId: id,
        title: '打印报告'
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
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    // 多选
    selectionChangeHandle (val) {
      this.dataListSelections = val
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      let searchForm = this.lodash.omit(this.searchForm, 'date')
      this.$http({
        url: `/record/tjRecord/reportList`,
        method: 'get',
        params: {
          'current': this.pageNo,
          'size': this.pageSize,
          'com.id': this.com && this.com.id,
          'beginTjDate': this.searchForm.date && this.searchForm.date[0],
          'endTjDate': this.searchForm.date && this.searchForm.date[1],
          ...searchForm
        }
      }).then(({ data }) => {
        this.dataList = data.records
        this.total = data.total
        this.loading = false
      })
    }
  }
}
</script>
<style lang="less" scoped>
.pages {
  width: 100%;
  height: 100%;
  background-color: #fff;
  padding: 16px;
  overflow: auto;
  .search {
    padding: 8px 16px;
    background-color: #E6F0FF;
    margin-bottom: 16px;
    max-height: 120px;
    ::v-deep .el-form-item {
      margin-bottom: 5px;
      .el-input__inner {
        width: 140px;
      }
    }
  }
  .table {
    height: calc(100% - 80px - 30px - 32px);
    margin-bottom: 16px;
    .el-table {
      margin-bottom: 16px;
    }
  }
  .control_btn {
    text-align: center;
    height: 30px;
    .el-button {
      margin-bottom: 10px;
    }
  }
}
.custom-button {
  background-color: #3DD0FF !important;
  color: #fff !important;
}
.mark_red {
  color: red !important;
}
.mark_green {
  color: green !important;
}
.mark_gray {
  color: gray !important;
}
.mark_blue {
  color: blue !important;
}
.mark_crimson {
  color: crimson !important;
}
.mark_darkgoldenrod{
  color: darkgoldenrod !important;
}
</style>