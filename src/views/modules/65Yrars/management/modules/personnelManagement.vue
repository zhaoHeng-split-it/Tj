<!-- 体检人员管理 -->
<template>
  <div class="pages border-primary">
    <!-- 条件按查询 -->
    <div class="search border-primary">
      <el-form :inline="true" class="query-form" ref="searchForm" size="mini" :model="searchForm" @keyup.enter.native="refreshList()" @submit.native.prevent>
        <el-form-item label="体检号/档案号" prop="recordOrArchive">
          <el-input v-model="searchForm.recordOrArchive" placeholder="请输入体检号/档案号" clearable></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="realName">
          <el-input v-model="searchForm.realName" placeholder="请输入姓名" clearable></el-input>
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
<!--		<el-form-item label="弃检" prop="qiJian">-->
<!--		  <el-select v-model="searchForm.qiJian" placeholder="请选择">-->
<!--		    <el-option-->
<!--		        v-for="item in $dictUtils.getDictList('yes_no')"-->
<!--		        :key="item.value"-->
<!--		        :label="item.label"-->
<!--		        :value="item.value">-->
<!--		    </el-option>-->
<!--		  </el-select>-->
<!--		</el-form-item>-->
<!--        <el-form-item label="领取报告" prop="isGetReport">-->
<!--          <el-select v-model="searchForm.isGetReport" placeholder="请选择">-->
<!--            <el-option label="已领取" value="1"/>-->
<!--            <el-option label="未领取" value="0"/>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
<!--        <el-form-item label="导检单" prop="isPrintGuide">-->
<!--          <el-select v-model="searchForm.isPrintGuide" placeholder="请选择">-->
<!--            <el-option label="未打印" value="0"/>-->
<!--            <el-option label="待回收" value="1"/>-->
<!--            <el-option label="已回收" value="2"/>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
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
       <el-form-item label="体检分类" prop="isCom">
         <el-select v-model="searchForm.isCom" placeholder="请选择">
           <el-option label="个人" value="0"/>
           <el-option label="单位" value="1"/>
         </el-select>
       </el-form-item>
<!--        <el-form-item label="替检" prop="isTjreplace">-->
<!--          <el-select v-model="searchForm.isTjreplace" placeholder="请选择">-->
<!--            <el-option-->
<!--                v-for="item in $dictUtils.getDictList('yes_no')"-->
<!--                :key="item.value"-->
<!--                :label="item.label"-->
<!--                :value="item.value">-->
<!--            </el-option>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
<!--        <el-form-item label="VIP" prop="isvip">-->
<!--          <el-select v-model="searchForm.isvip" placeholder="请选择">-->
<!--            <el-option-->
<!--                v-for="item in $dictUtils.getDictList('yes_no')"-->
<!--                :key="item.value"-->
<!--                :label="item.label"-->
<!--                :value="item.value">-->
<!--            </el-option>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
<!--        <el-form-item label="付费" prop="isPay">-->
<!--          <el-select v-model="searchForm.isPay" placeholder="请选择">-->
<!--            <el-option label="未付费" value="0"/>-->
<!--            <el-option label="已付费" value="1"/>-->
<!--            <el-option label="免费" value="3"/>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
        <el-form-item label="体检时间" prop="data">
          <el-date-picker
            style="width: 240px;"
            v-model="searchForm.data" 
            type="daterange"
            clearable
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="refreshList()" size="mini">查询</el-button>
          <el-button @click="resetSearch()" size="mini">重置</el-button>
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
        <el-table-column prop="remarks" label="备注" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="isEndSummary" label="总检" align="center" show-overflow-tooltip>
           <template slot-scope="scope">
             <span :class="[scope.row.isEndSummary === '1' ? 'mark_green' : 'mark_red']">{{scope.row.isEndSummary === '0' ? '未总检' : scope.row.isEndSummary === '1' ? '已总检': '已预总检'}}</span>
           </template>
        </el-table-column>
         <el-table-column prop="summaryDate" label="总检日期" align="center" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="subscribeDate" label="预约日期" align="center" show-overflow-tooltip> </el-table-column>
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
        <el-table-column prop="archive.isvip" label="VIP" align="center" width="50">
          <template slot-scope="scope">
            <span :class="[scope.row.archive.isvip === '1' ? 'mark_green' : 'mark_red']">{{ $dictUtils.getDictLabel('yes_no', scope.row.archive.isvip, '-') }}</span>
            </template>
        </el-table-column>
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
        <el-table-column prop="isGetReport" label="领取报告" align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            {{ scope.row.isGetReport === '0' ? '未领取' : '已领取'}}
          </template>
        </el-table-column>
        <el-table-column prop="getReportDate" label="领取时间" align="center" show-overflow-tooltip> </el-table-column>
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
		 <el-table-column prop="qiJian" label="弃检" align="center" show-overflow-tooltip>
		   <template slot-scope="scope">
		     <span :class="[scope.row.qiJian === '1' ? 'mark_green' : 'mark_red']">{{$dictUtils.getDictLabel('yes_no', scope.row.qiJian, '-')}}</span>
		   </template>
		 </el-table-column>
         <el-table-column prop="summaryApproveDate" label="审核时间" align="center" show-overflow-tooltip> </el-table-column>
         <el-table-column prop="summaryApproveMan" label="审核人" align="center" show-overflow-tooltip> </el-table-column>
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
        <el-table-column header-align="center" align="left" fixed="right" width="260" label="操作">
          <template slot-scope="scope">
            <el-button type="text" icon="el-icon-view" size="small" @click="view(scope.row.id, scope.row.tjState)">查看</el-button>
            <el-button type="text" icon="el-icon-edit" size="small" @click="edit(scope.row.id)">修改</el-button>
            <el-button type="text" icon="el-icon-delete" size="small" @click="del(scope.row.id)">删除</el-button>
<!--            scope.row.isPrintGuide == 0 ? '未打印' : scope.row.isPrintGuide == 1 ? '待回收' : '已回收'-->
            <el-button v-if="scope.row.isPrintGuide === '1'" type="text" icon="el-icon-delete" size="small" @click="recover(scope.row.id)">回收导检单</el-button>
            <el-button v-if="scope.row.hisIsPay == '1' && (scope.row.hisRegisterId== '' || scope.row.hisRegisterId==null)" type="text" icon="el-icon-document" size="small" @click="his(scope.row.id)">his同步</el-button>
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
    <div class="control_btn">
      <el-button size="mini" type="primary" @click="handleAdd">个人登记</el-button>
      <el-button size="mini" type="success" :disabled="printState">打印条码</el-button>
      <el-button size="mini" type="success" @click="printBarCode" :disabled="printState">打印标签条码</el-button>
      <el-button size="mini" type="success" :disabled="printState">打印早餐券</el-button>
      <el-button size="mini" type="success" @click="printInspectionChecklist" :disabled="printState">打印导检单</el-button>
      <el-button size="mini" type="success" :disabled="printState">打印收费单</el-button>
      <el-button size="mini" type="primary" @click="recovery">体检人员回收</el-button>
      <el-popover
        style="margin: 0 12px;"
        width="50px"
        placement="top"
        trigger="hover">
        <el-button-group>
          <el-button size="mini" type="success" @click="buttonHandels(1)">标记替检</el-button>
          <el-button size="mini" type="success" @click="buttonHandels(2)">取消替检</el-button>
        </el-button-group>
        <el-button slot="reference" type="primary" size="mini">替检</el-button>
      </el-popover>
       <el-popover
        style="margin: 0 12px 0 0;"
        width="50px"
        placement="top"
        trigger="hover">
        <el-button-group>
          <el-button size="mini" type="success" @click="buttonHandels(3)">标记领取</el-button>
          <el-button size="mini" type="success" @click="buttonHandels(4)">标记未取</el-button>
        </el-button-group>
        <el-button slot="reference" type="primary" size="mini">标记报告</el-button>
      </el-popover>
      <el-button size="mini" type="primary" @click="buttonHandels(5)">标记延检</el-button>
       <el-popover
        style="margin: 0 12px;"
        width="50px"
        placement="top"
        trigger="hover">
        <el-button-group>
          <el-button size="mini" type="success" @click="buttonHandels(6)">到检确认</el-button>
          <el-button size="mini" type="success" @click="buttonHandels(7)">到检取消</el-button>
        </el-button-group>
        <el-button slot="reference" type="primary" size="mini">到检确认</el-button>
      </el-popover>
      <el-button size="mini" type="danger" :disabled="dataListSelections.length === 0"  @click="del()">批量删除</el-button>
       <el-popover
        style="margin: 0 12px;"
        width="50px"
        placement="top"
        trigger="hover">
        <el-button-group>
          <el-button size="mini" type="success" @click="buttonHandels(8)">补检确认</el-button>
          <el-button size="mini" type="success" @click="buttonHandels(9)">弃检</el-button>
        </el-button-group>
        <el-button slot="reference" type="primary" size="mini">补检确认</el-button>
      </el-popover>
      <el-button size="mini" type="primary" @click="submit1()">批量导检单回收</el-button>
    </div>
    <PersonnelRecycling ref="personnelRecycling" @refreshDataList="refreshList"></PersonnelRecycling>
    <!-- 个人登记 -->
    <el-dialog
      title="信息编辑"
      :visible.sync="dialogVisible"
      width="70%">
      <div>
        <IndividualIndex @refreshDataList="resetSearch" :hiddenDel="false" :progress="false" :width="true" ref="individualIndex"></IndividualIndex>
      </div>
      <div slot="footer">
        <el-button size="mini" @click="dialogVisible = false">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 导检单回收 -->
    <el-dialog
      title="满意度调查"
      :visible.sync="visible1"
      width="50%">
<!--      <div>待开发</div>-->
      <el-form ref="inputForm" :model="inputForm" v-loading="loading1">
        <el-row :gutter="15">
          <el-col :span="24">
             <el-form-item label-width="200px" label="您对我们提供的服务总体评价:" prop="degreeDTO.grade">
              <el-radio-group v-model="inputForm.degreeDTO.grade">
                <el-radio label="1">非常满意</el-radio>
                <el-radio label="2">满意</el-radio>
                <el-radio label="3">一般</el-radio>
                <el-radio label="0">不满意</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="欢迎您对我们的服务提出具体意见及建议:" prop="degreeDTO.remarks">
            <el-input resize="none" type="textarea" :autosize="{minRows: 2, maxRows: 6}" v-model="inputForm.degreeDTO.remarks"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="visible1 = false">取 消</el-button>
        <el-button type="primary" @click="submitGrade">保存</el-button>
      </div>
    </el-dialog>
    <PersonnelMageDialog @open= "dialogVisible = true" @editPerson="edit" ref="personnelMageDialog"></PersonnelMageDialog>
    <reportComponent ref="reportComponent"></reportComponent>
  </div>
</template>

<script>
import PersonnelRecycling from '@/views/modules/management/modules/personnelRecycling.vue'
import IndividualIndex from '@/views/modules/IndividualRegistration/components/individualIndex-content.vue'
import personnelManagementService from '@/api/management/personnelManagementService'
import PersonnelMageDialog from '@/views/modules/management/modules/personnelMageDialog.vue'
import reportComponent from '@/components/reportComponent'
import GridSelect from '@/components/gridSelect/index.vue'
import customGridSelect from '@/components/gridSelectDialog/index.vue'
export default {
  data () {
    return {
      selecteDevice: null,
      searchForm: {
        recordOrArchive: '',
        sex: '',
        realName: '',
        data: [],
        tjState: '',
        isAdvance: '',
		    qiJian: '',
        isGetReport: '',
        isPrintGuide: '',
        isEndSummary: '',
        isSummaryApprove: '',
        isCom: '',
        com: {
          id: ''
        }
      },
      pageNo: 1,
      pageSize: 10,
      total: 0,
      dataListSelections: [],
      loading: false,
      loading1: false,
      dataList: [],
      dialogVisible: false,
      visible1: false,
      inputForm: {
        recordIds: '',
        degreeDTO: {
          grade: '2',
          remarks: ''
        }
      }
    }
  },
  components: {
    customGridSelect,
    GridSelect,
    PersonnelRecycling,
    IndividualIndex,
    PersonnelMageDialog,
    reportComponent
  },
  computed: {
    printState () {
      // 体检状态合集DICT_TJ_STATE(预登记、弃检)
      const list = ['0', '5']
      if (this.dataListSelections.length > 0) {
        let state = this.dataListSelections.some((item) => {
          return list.includes(item.tjState)
        })
        return state
      }
      return true
    }
  },
  watch: {},
  activated () {
  },
  methods: {
    init () {
      // eslint-disable-next-line no-undef
      BrowserPrint.getDefaultDevice('printer', (device) => {
        this.selecteDevice = device
      })
      this.refreshList()
    },
    /**
     * 2024/4/1 13:58
     * 作者：赵小赵先生
     * 打印标签条码
     **/
    printBarCode () {
      let ids = this.dataListSelections.map((item) => { return item.id }).join(',')
      this.$http({
        url: '/record/tjRecord/findRecordId',
        method: 'get',
        params: {
          recordId: ids
        }
      }).then(({data}) => {
        console.log(data)
        let prn = ''
        for (let i = 0; i < data.length; i++) {
          let item = data[i]
          prn += `CT~~CD,~CC^~CT~
^XA
~TA000
~JSN
^LT0
^MNW
^MTT
^PON
^PMN
^LH0,0
^JMA
^PR5,5
~SD30
^JUS
^LRN
^CI27
^PA0,1,1,0
^XZ
^XA
^MMT
^PW480
^LL320
^LS0
^FT35,52^A@N,27,26,57858755.FNT^FH\\^CI28^FD${item['姓名']}^FS^CI27
^FT34,90^A@N,27,26,57858755.FNT^FH\\^CI28^FD${item['年龄']}岁^FS^CI27
^FT122,52^A@N,27,26,57858755.FNT^FH\\^CI28^FD^FS^CI27
^BY4,3,122^FT35,229^BCN,,Y,N
^FH\\^FD>;${item['条码号']}^FS
^FT235,52^A@N,27,26,57858755.FNT^FH\\^CI28^FD${item['体检号']}^FS^CI27
^FT122,92^A@N,27,26,57858755.FNT^FH\\^CI28^FD${item['性别']}^FS^CI27
^FT213,90^A@N,27,26,57858755.FNT^FH\\^CI28^FD^FS^CI27
^FT154,297^A@N,27,26,57858755.FNT^FH\\^CI28^FD${item['项目名称']}^FS^CI27
^PQ1,,,Y
^XZ`
        }
        this.selecteDevice.send(prn, undefined, (err) => {
          console.log(err)
        })
      })
    },
    /**
     * 2024/3/5 10:31
     * 作者：赵小赵先生
     * 打印导检单
     **/
    printInspectionChecklist () {
      let ids = this.dataListSelections.map((item) => { return item.id }).join(',')
      this.$http({
        url: '/record/tjRecord/updatePrintGuide',
        method: 'get',
        params: {
          ids: ids
        }
      }).then(() => {
        this.$nextTick(() => {
          this.$refs.reportComponent.init({
            type: '1',
            recordId: ids,
            title: '打印导检单'
          })
        })
      })
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      let searchForm = this.lodash.omit(this.searchForm, 'data')
      this.$http({
        url: `/record/tjRecord/list`,
        method: 'get',
        params: {
          'current': this.pageNo,
          'size': this.pageSize,
          'com.id': this.com && this.com.id,
          'beginTjDate': this.searchForm.data && this.searchForm.data[0],
          'endTjDate': this.searchForm.data && this.searchForm.data[1],
		  'tjType': this.$route.query.tj_type,
          ...searchForm
        }
      }).then(({ data }) => {
        this.dataList = data.records
        this.total = data.total
        this.loading = false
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
    // 个人登记
    handleAdd () {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$bus.$emit('QUERYBYID', {id: '', method: 'add'})
      })
    },
    // 修改
    edit (id) {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$bus.$emit('QUERYBYID', {id: id, method: 'edit'})
      })
    },
    // 查看
    view (id, state) {
      this.$refs.personnelMageDialog.init(id, state)
    },
    // 删除
    del (id) {
      let ids = id || this.dataListSelections.map((item) => { return item.id }).join(',')
      console.log(ids)
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        personnelManagementService.delete({'recordIds': ids}).then(({ data }) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
      setTimeout(() => {
        this.loading = false
      }, 2000).bind(this)
    },
    // 回收导检单
    recover (id) {
      this.inputForm.recordIds = id
      this.visible1 = true
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
      })
    },
    submitGrade () {
      this.loading1 = true
      personnelManagementService.recycleCheckList(this.inputForm.recordIds, this.inputForm.degreeDTO).then(({ data }) => {
        this.$message.success(data)
        this.refreshList()
        this.loading1 = false
        this.visible1 = false
      })
    },
    // 批量回收
    submit1 () {
      if (this.dataListSelections.length < 1) {
        return this.$message.warning('请先勾选需要导出人员')
      }
      let id = []
      this.dataListSelections.forEach((item) => {
        if (item.isPrintGuide === '1') {
          id.push(item.id)
        }
      })
      if (id.length === 0) {
        return this.$message.warning('已勾选人员没有可回收的导检单')
      }
      this.recover(id.join(','))
    },
    // 人员回收
    recovery () {
      this.$refs.personnelRecycling.init()
    },
    // 操作组合
    buttonHandels (type) {
      if (this.dataListSelections.length < 1) {
        return this.$message.warning('请先勾选至少一个人员')
      }
      let ids = this.dataListSelections.map((item) => { return item.id }).join(',')
      this.loading = true
      switch (type) {
        case 1:
          // 标记替检
          personnelManagementService.signRecord(ids).then(({ data }) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
          break
        case 2:
          // 取消替检
          personnelManagementService.cancelSignRecord(ids).then(({ data }) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
          break
        case 3:
          // 标记领取报告
          personnelManagementService.getReport(ids).then(({ data }) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
          break
        case 4:
          // 标记未取报告
          personnelManagementService.unclaimedReport(ids).then(({ data }) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
          break
        case 5:
          // 标记延检
          personnelManagementService.delayedCheck(ids).then(({ data }) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
          break
        case 6:
          // 到检确认
          personnelManagementService.arriveCheckNotarize(ids).then(({ data }) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
          break
        case 7:
          // 到检取消
          personnelManagementService.arriveCheckCancel(ids).then(({ data }) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
          break
        case 8:
          // 补检确认
          personnelManagementService.repairCheck(ids).then(({ data }) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
          break
        case 9:
          // 弃检
          personnelManagementService.giveUpCheck(ids).then(({ data }) => {
            this.$message.success(data)
            this.refreshList()
            this.loading = false
          })
          break
        default:
          this.$message.info('该功能未上线')
      }
    },
    resetSearch () {
      this.dialogVisible = false
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    his (id) {
        // scope.row.hisIsPay = '1' && scope.row.hisRegisterId
      this.loading = true
      this.$http({
        url: `/record/tjRecord/sendRecordTohis?recordId=${id}`,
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
  mounted () {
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
    height: 120px;
    ::v-deep .el-form-item {
      margin-bottom: 5px;
      .el-input__inner {
        width: 140px;
      }
    }
  }
  .table {
    height: calc(100% - 120px - 30px - 32px);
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