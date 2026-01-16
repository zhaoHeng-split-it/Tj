<!-- 团检登记 -->
<template>
  <div>
    <!-- 条件查询 -->
    <el-form
      :inline="true"
      class="query-form"
      ref="searchForm"
      :model="searchForm"
      @keyup.enter.native="refreshList()"
      @submit.native.prevent
    >
      <!-- 搜索框-->
      <el-form-item label="体检号" prop="recordDTO.id">
        <el-input v-model="searchForm.recordDTO.id" size="mini"></el-input>       
      </el-form-item>
      <!-- <el-form-item label="档案号" prop="name">
        <el-input v-model="searchForm.name" size="mini"></el-input>       
      </el-form-item> -->
      <el-form-item label="模糊查询" prop="fuzzy">
        <el-checkbox style="margin-bottom: 10px;" true-label="1" v-model="searchForm.fuzzy"  ></el-checkbox>
      </el-form-item>

      <el-form-item label="姓名" prop="name">
        <el-input v-model="searchForm.name" size="mini"></el-input>
      </el-form-item>
      <el-form-item label="身份证号" prop="idCard">
        <IdCardReader
            size="mini"
            v-model="searchForm.idCard"
            placeholder="请输入身份证号"
            read-btn-text="读取"
            @readSuccess="handleReadSuccess"
        />
      </el-form-item>
      <el-form-item label="性别" prop="sex">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.sex"
          placeholder="请选择"
        >
          <el-option
            v-for="item in $dictUtils.getDictList('DICT_SEX')"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="体检状态" prop="tjState">
        <el-select clearable size="mini" v-model="searchForm.tjState" placeholder="请选择">
          <el-option
            v-for="item in $dictUtils.getDictList('DICT_TJ_STATE')"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="导检单打印" prop="isPrint">
        <el-select clearable size="mini" v-model="searchForm.isPrint" placeholder="请选择">
          <el-option
            label="已打印"
            value="1">
          </el-option>
          <el-option
            label="未打印"
            value="0">
          </el-option>
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="总检" prop="name">
        <el-select clearable size="mini" v-model="searchForm.name" placeholder="请选择">
          <el-option
            v-for="item in $dictUtils.getDictList('generalInspection')"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </el-form-item> -->
      <el-form-item label="批次" prop="batchId">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.batchId"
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
      <el-form-item label="分组" prop="groupId">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.groupId"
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
      <el-form-item label="部门" prop="deptId">
        <el-select
          clearable
          size="mini"
          v-model="searchForm.deptId"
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
      <el-form-item label="体检时间" prop="date">
        <el-date-picker
            size="mini"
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
      <el-form-item label="登记时间" prop="regDate">
        <el-date-picker
          size="mini"

            style="width: 240px;"
            v-model="searchForm.regDate"
            type="daterange"
            clearable
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
        </el-date-picker>
      </el-form-item>

        <!--<el-form-item
        label="身份证"
        prop="archiveDTO.idCard"
        class="idCard-input"
      >
        <el-input v-model="searchForm.archiveDTO.idCard" size="mini" clearable>
         <el-button slot="append" @click="handleRead">读取</el-button>-->
        <!-- </el-input>
      </el-form-item> -->
      <el-form-item>
        <el-button @click="refreshList()" type="primary" size="mini"
          >查询</el-button
        >
        <el-button @click="resetSearch()" size="mini">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 列表 -->
    <div class="table-cell border-primary">
      <div class="table-content">
        <vxe-table
          border="full"
          auto-resize
          resizable
          height="500px"
          size="medium"
          ref="packageTable"
          show-header-overflow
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
          @checkbox-change="handleCheckboxChange"
          @checkbox-all="handleCheckAll"
        >
          <vxe-column type="checkbox" width="50"></vxe-column>
          <vxe-column type="seq" width="50" title="序号"></vxe-column>
          <vxe-column field="id" width="120" title="体检编号">
          </vxe-column>
          <vxe-column field="archive.id" width="120" title="档案编号">
          </vxe-column>
          <vxe-column field="archive.realName" width="120" title="真实姓名">
          </vxe-column>
          <vxe-column field="sex.realName" width="80" title="性别">
            <template slot-scope="scope">
              {{$dictUtils.getDictLabel('DICT_SEX', scope.row.archive.sex, '-')}}
            </template>
          </vxe-column>
          <vxe-column field="age" width="80" title="年龄">
          </vxe-column>
          <vxe-column field="archive.mobile" width="80" title="电话号码">
          </vxe-column>
          <vxe-column field="comBatch.batchName" width="80" title="批次名称">
          </vxe-column>
          <vxe-column field="comGroup.groupName" width="80" title="分组名称">
          </vxe-column>
          <vxe-column field="comDept.deptName" width="80" title="部门名称">
          </vxe-column>
          <vxe-column field="tjType" width="80" title="体检类型">
            <template slot-scope="scope">
              {{$dictUtils.getDictLabel('DICT_TJ_TYPE', scope.row.tjType, '-')}}
            </template>
          </vxe-column>
          <vxe-column field="tjState" width="80" title="体检状态">
            <template slot-scope="scope">
                <span
                  v-if="scope.row.tjState === '0'"
                  class="mark_darkgoldenrod"
                >{{
                    $dictUtils.getDictLabel(
                      'DICT_TJ_STATE',
                      scope.row.tjState,
                      '-'
                    )
                  }}</span
                >
              <span v-else-if="scope.row.tjState === '2'" class="mark_gray">{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
              <span
                v-else-if="scope.row.tjState === '3'"
                class="mark_crimson"
              >{{
                  $dictUtils.getDictLabel(
                    'DICT_TJ_STATE',
                    scope.row.tjState,
                    '-'
                  )
                }}</span
              >
              <span v-else-if="scope.row.tjState === '4'" class="mark_green">{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
              <span v-else-if="scope.row.tjState === '5'" class="mark_red">{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
              <span v-else-if="scope.row.tjState === '6'" class="mark_blue">{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
              <span v-else>{{
                  $dictUtils.getDictLabel('DICT_TJ_STATE', scope.row.tjState, '-')
                }}</span>
            </template>
          </vxe-column>
          <vxe-column field="isPrintGuide" width="100" title="导检单打印">
            <template slot-scope="scope">
              {{ scope.row.isPrintGuide === '1' ? '已打印' : '未打印' }}
            </template>
          </vxe-column>
          <vxe-column field="isEndSummary" width="80" title="总检状态">
            <template slot-scope="scope">
              <span
                :class="[
                  scope.row.isEndSummary === '1' ? 'mark_green' : 'mark_red'
                ]"
              >{{
                  scope.row.isEndSummary === '0'
                    ? '未总检'
                    : scope.row.isEndSummary === '1'
                      ? '已总检'
                      : '已预总检'
                }}</span
              >
            </template>
          </vxe-column>
          <vxe-column field="isPay" width="80" title="收费状态">
            <template slot-scope="scope">
              <span>
                  <el-tag v-if="['0', '2', '5', '7'].includes(scope.row.isPay)" type="danger"> {{ $dictUtils.getDictLabel('tj_is_pay', scope.row.isPay, '-') }}</el-tag>
                  <el-tag v-if="['3', '4'].includes(scope.row.isPay)" > {{ $dictUtils.getDictLabel('tj_is_pay', scope.row.isPay, '-') }}</el-tag>
                  <el-tag v-if="['1', '6'].includes(scope.row.isPay)"  type="success" >{{ $dictUtils.getDictLabel('tj_is_pay', scope.row.isPay, '-') }}</el-tag>
              </span>
            </template>
          </vxe-column>
          <vxe-column field="regDate" width="80" title="登记时间">
          </vxe-column>
          <vxe-column field="tjDate" width="80" title="体检时间">
          </vxe-column>
          <vxe-column width="200" title="操作" fixed="right">
            <template slot-scope="scope">
              <el-button
                type="text"
                icon="el-icon-view"
                size="small"
                @click="view(scope.row)"
              >项目详情</el-button
              >
              <el-button
                type="text"
                icon="el-icon-edit"
                size="small"
                @click="edit(scope.row.id)"
              >修改</el-button
              >
              <el-button
                type="text"
                icon="el-icon-delete"
                size="small"
                @click="del(scope.row.id)"
              >删除</el-button
              >
            </template>
          </vxe-column>
        </vxe-table>
        <el-pagination
          @size-change="sizeChangeHandle"
          @current-change="currentChangeHandle"
          :current-page="pageNo"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="pageSize"
          :total="total"
          background
          layout="->, total, prev, pager, next, sizes, jumper"
        >
        </el-pagination>
        <!-- 功能按钮 -->
        <div
          style="width: 100%; text-align: center; color: red; font-size: 12px"
        >
          注意：预登记状态的记录不开放打印功能
        </div>
        <div class="btn-group">
          <el-button
            type="success"
            :disabled="dataListSelections.length === 0"
            size="mini"
            @click="checktjType"
            >正式登记</el-button
          >
          <el-button type="primary" size="mini" @click="add()"
            >单个增加</el-button
          >
          <el-button type="primary" size="mini" @click="addAll()"
            >批量增加</el-button
          >
          <el-button
            type="primary"
            :disabled="dataListSelections.length === 0"
            size="mini"
            @click="update()"
            >更新项目</el-button
          >
          <el-button
            class="custom-button"
            size="mini"
            :disabled="printState"
            @click="print(1)"
            >打印条码</el-button
          >
          <el-button
            class="custom-button"
            size="mini"
            :disabled="printState"
            @click="print(2)"
            >打印标签条码</el-button
          >
          <el-button
            class="custom-button"
            size="mini"
            :disabled="printState"
            @click="printZCQ(3)"
            >打印早餐券</el-button
          >
          <el-button
            class="custom-button"
            size="mini"
            :disabled="printState"
            @click="printDJD(4)"
            >打印导检单</el-button
          >
          <el-button
            class="custom-button"
            size="mini"
            :disabled="printState"
            @click="print(5)"
            >打印收费单</el-button
          >
          <el-button
            class="custom-button"
            size="mini"
            :disabled="printState"
            @click="print(6)"
          >打印申请单</el-button
          >
          <el-popover
            style="margin: 0 12px;"
            :disabled="dataListSelections.length == 0"
            width="50px"
            placement="top"
            trigger="hover">
            <el-button-group>
              <el-button size="mini" type="success" plain @click="buttonHandels('1')">标记已收费</el-button>
              <el-button size="mini" type="danger " plain @click="buttonHandels('0')">标记未收费</el-button>
            </el-button-group>
            <el-button slot="reference" :disabled="dataListSelections.length == 0" type="primary" size="mini">标记收费</el-button>
          </el-popover>
          <el-button :disabled="dataListSelections.length == 0" type="danger" size="mini" @click="del()"
            >批量删除</el-button
          >
        </div>
      </div>
    </div>
    <!-- 提示信息 -->
    <div class="notice border-primary">
      <p>操作说明</p>
      <p>第一步: 左侧点击选择单位（选团检人员单位）</p>
      <p>第二步: 点击单个增加添加团检人员信息（手动点击填写团检人员信息）</p>
      <p>
        第三步:
        点击批量增加，下载团检导入模板，批量增加团检人员信息，导入体检系统（下载团检模板，根据提示录入团检人员信息，填写完毕上传表单）
      </p>
      <p>第四步: 点击正式登记，完成团检人员录入（点击正式登记，开始体检）</p>
      <p>
        注意事项: 预登记状态的记录不开放打印功能（点击正式登记开放打印功能）
      </p>
    </div>
    <SingleRegistrationForm
      ref="singleRegistrationForm"
      @refreshDataList="refreshList"
    ></SingleRegistrationForm>
    <EditRegistrationForm
      ref="editRegistrationForm"
      @refreshDataList="refreshList"
    ></EditRegistrationForm>
    <MultipleRegistrationForm
      ref="multipleRegistrationForm"
      @refreshDataList="refreshList"
    ></MultipleRegistrationForm>
    <el-dialog title="正式登记" :visible.sync="visible" width="30%">
      <el-form
        ref="inputForm"
        :model="inputForm"
        label-width="120px"
        v-loading="loading1"
      >
        <el-row :gutter="15">
          <el-col :span="24">
            <el-form-item
              label="体检日期"
              prop="tjDate"
              :rules="[
                { required: true, message: '登记日期不能为空', trigger: 'blur' }
              ]"
            >
              <el-date-picker
                v-model="inputForm.tjDate"
                type="date"
                format="yyyy年MM月dd日"
                value-format="yyyy-MM-dd"
                placeholder="选择日期"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="visible = false">取 消</el-button>
        <el-button type="primary" @click="register">登记</el-button>
      </div>
    </el-dialog>
    <reportComponent ref="reportComponent"></reportComponent>
    <TeamGroupItemsDetails ref="teamGroupItemsDetails"></TeamGroupItemsDetails>
  </div>
</template>

<script>
import SearchSide from './SearchSide'
import SingleRegistrationForm from './SingleRegistrationForm'
import EditRegistrationForm from './EditRegistrationForm'
import MultipleRegistrationForm from './MultipleRegistrationForm'
import reportComponent from '@/components/reportComponent'
import TeamGroupItemsDetails from './TeamGroupItemsDetails.vue'
import teamInspectionPersonnelService from '@/api/groupInspection/teamInspectionPersonnelService'
import IdCardReader from '@/components/readIdCard'
export default {
  data () {
    return {
      searchForm: {
        name: '',
        batchId: '',
        deptId: '',
        groupId: '',
        idCard: '',
        sex: '',
        tjState: '',
        archiveDTO: {
          idCard: ''
        },
        recordDTO: {
          id: ''
        },
        isPrint: '',
        fuzzy: '1',
        date: [],
        regDate: []
      },
      inputForm: {
        tjDate: '',
        ids: ''
      },
      dataList: [],
      pageNo: 1,
      pageSize: 10,
      total: 0,
      orderBy: '',
      comId: '',
      dataListSelections: [],
      loading: false,
      loading1: false,
      visible: false,
      batchList: [],
      groupList: [],
      deptList: []
    }
  },
  components: {
    SearchSide,
    SingleRegistrationForm,
    MultipleRegistrationForm,
    EditRegistrationForm,
    reportComponent,
    TeamGroupItemsDetails,
    IdCardReader
  },
  computed: {
    unitSidebarStatus: {
      get () {
        return this.$store.state.common.unitSidebarStatus
      },
      set (val) {
        this.$store.commit('common/UPDATE_UNITSIDEBAR', val)
      }
    },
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
  activated () {
    this.$bus.$on('TRANSFERUNIT', (data) => {
      this.comId = data.comId
      this.$refs.searchForm.resetFields()
      this.getBatchList()
      // this.getGroupList()
      this.getDeptList()
      this.refreshList()
    })
  },
  methods: {
    handleReadSuccess (info) {
      this.searchForm.realName = info.realName
      this.searchForm.sex = info.sex
    },
    // 获取批次列表
    getBatchList () {
      this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.comId
        }
      }).then(({ data }) => {
        this.batchList = data.records
      })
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
          comBatchId: this.searchForm.batchId
        }
      }).then(({ data }) => {
        this.groupList = data.records
      })
    },
    // 获取部门列表
    getDeptList () {
      this.$http({
        url: `/company/companyDept/list`,
        method: 'get',
        params: {
          size: -1,
          comId: this.comId
        }
      }).then(({ data }) => {
        this.deptList = data.records
      })
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      let searchForm = this.lodash.omit(this.searchForm, 'date')
      teamInspectionPersonnelService.list(
        {
          'current': this.pageNo,
          'size': this.pageSize,
          ...searchForm,
          'id': this.comId,
          'beginTjDate': this.searchForm.date && this.searchForm.date[0],
          'endTjDate': this.searchForm.date && this.searchForm.date[1],
          'startDateReg': this.searchForm.regDate && this.searchForm.regDate[0],
          'endDateReg': this.searchForm.regDate && this.searchForm.regDate[1]
        }
      ).then(({ data }) => {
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
    handleCheckboxChange ({records}) {
      this.dataListSelections = records
    },
    handleCheckAll ({records}) {
      this.dataListSelections = records
    },
    // 检查人员体检状态
    checktjType () {
      let state = this.dataListSelections.some(item => item.tjState !== '0')
      let name = []
      let gruopState = this.dataListSelections.some((item) => {
        if (!item.comGroup) {
          name.push(item.archive.realName)
          return true
        } else if (item.comGroup && item.comGroup.id === '') {
          name.push(item.archive.realName)
          return true
        } else {
          return false
        }
      })
      if (state) {
        this.$message.warning('所操作人员当中包含不是预登记状态的人员，请选择预登记人员！')
      } else if (gruopState) {
        this.$message({
          type: 'warning',
          dangerouslyUseHTMLString: true,
          message: `<p>患者（<span style="color: red">${name.join(',')}</span>）没有分组信息，请完善人员信息</p>`
        })
      } else {
        this.visible = true
      }
    },
    // 正式登记
    register () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading1 = true
          this.inputForm.ids = this.dataListSelections.map((item) => {
            return item.id
          }).join(',')
          teamInspectionPersonnelService.register(this.inputForm).then(({ data }) => {
            this.loading1 = false
            this.visible = false
            this.$message.success(data)
            this.refreshList()
          })
        }
      })
    },
    update () {
      let ids = this.dataListSelections.map(item => item.id).join(',')
      teamInspectionPersonnelService.update(ids).then(({ data }) => {
        this.$message.success(data)
        this.refreshList()
      })
    },
    // 标记收费
    buttonHandels (type) {
      let id = this.dataListSelections.map(item => item.id).join(',')
      this.$http({
        url: '/record/tjRecord/batchModifyChargingStatus',
        method: 'get',
        params: {
          recordIds: id,
          type
        }
      }).then(({ data}) => {
        this.$message.success(data)
      }).finally(() => {
        this.refreshList()
      })
    },
    // 新增
    add () {
      this.$refs.singleRegistrationForm.init(this.comId)
    },
    addAll () {
      this.$refs.multipleRegistrationForm.init(this.comId)
    },
    // 修改
    edit (id) {
      id =
        id ||
        this.dataListSelections.map((item) => {
          return item.id
        })[0]
      this.$refs.editRegistrationForm.init('edit', id)
    },
    // 查看
    view (item) {
      let id = item.comGroup.id
      if (id) {
        this.$refs.teamGroupItemsDetails.init(id)
      } else {
        this.$message.error('该人员没有分组信息！')
      }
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
        this.$http({
          url: '/record/tjRecord/batchDel',
          method: 'get',
          params: { recordIds: ids }
        }).then(({ data }) => {
          // this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    resetSearch () {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    printZCQ () {
      let ids = this.dataListSelections.map((item) => { return item.id }).join(',')
      const ws = new WebSocket('ws://127.0.0.1:8081')
      console.log('PLDYZCQ|' + ids + '|1_早餐券')
      ws.onopen = () => {
        ws.send('PLDYZCQ|' + ids + '|1_早餐券')
      }
      ws.onmessage = (e) => {
        if (e.data === 'PrintSuccess') {
          this.loading = false
          this.$message.success('打印完成')
          ws.close()
        }
      }
      ws.onclose = () => {}
    },
    printDJD () {
      let ids = this.dataListSelections.map((item) => { return item.id }).join(',')
      const ws = new WebSocket('ws://127.0.0.1:8081')
      console.log('PLDYDJD|' + ids + '|1_导检单')
      ws.onopen = () => {
        ws.send('PLDYDJD|' + ids + '|1_导检单')
      }
      ws.onmessage = (e) => {
        if (e.data === 'PrintSuccess') {
          this.loading = false
          this.$message.success('打印完成')
          ws.close()
        }
      }
      ws.onclose = () => {}
    },
    print (flag) {
      let ids = this.dataListSelections.map((item) => { return item.id }).join(',')
      switch (flag) {
        case 1:
          console.log('打印条码')
          break
        case 2:
          console.log('打印标签条码')
          break
        case 3:
          console.log('打印早餐券')
          break
        case 4:
          this.$http({
            url: '/record/tjRecord/updatePrintGuide',
            method: 'get',
            params: {
              ids: ids
            }
          }).then(({ data }) => {
            this.$nextTick(() => {
              this.$refs.reportComponent.init({
                type: '1',
                recordId: ids,
                title: '打印导检单'
              })
            })
          })
          break
        case 5:
          console.log('55555555打印收费单')
          this.$refs.reportComponent.init({
            type: flag,
            recordId: ids,
            title: '打印收费单'
          })
          break
        case 6:
          console.log('6， 申请')
          this.$refs.reportComponent.init({
            type: flag,
            recordId: ids,
            title: '打印申请单'
          })
          break
        default:
          console.log('其他')
      }
    }
  },
  deactivated () {
    this.$bus.$off('TRANSFERUNIT')
  },
  // 读取身份证事件
  handleRead () {}
}
</script>
<style lang="less" scoped>
.query-form {
  // height: 56px;
  padding-top: 0px;
  background-color: transparent;
  padding-left: 5px;
  ::v-deep .el-form-item {
    margin-bottom: 0px;
  }
}
.table-cell {
  margin-bottom: 16px;
  border-radius: 4px;
  display: inline-block;
  background-color: #fff;
  width: 100%;
  padding: 16px;
  .table-content {
    width: 100%;
    .el-table {
      margin-bottom: 10px;
    }
  }
  .btn-group {
    margin-top: 10px;
    text-align: center;
  }
}
.notice {
  // height: calc(358px - 16px * 2);
  margin-bottom: 16px;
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
  background-color: #3dd0ff !important;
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
.mark_darkgoldenrod {
  color: darkgoldenrod !important;
}
</style>
<style lang="scss">
.idCard-input {
  .el-button {
    padding: 0 20px;
  }
}
.el-form-item__content .el-input-group {
  vertical-align: middle !important;
}
</style>