<template>
  <div class="height-100 page-style">
    <div class="form-style" ref="form-style">
      <el-form
        size="small"
        :inline="true"
        class="query-form"
        ref="searchForm"
        :model="searchForm"
        @keyup.enter.native="refreshList()"
        @submit.native.prevent
      >
        <!-- 搜索框-->
        <el-form-item prop="id" label="档案号">
          <el-input
            size="small"
            v-model="searchForm.id"
            placeholder="档案号"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item prop="realName" label="姓名">
          <el-input
            size="small"
            v-model="searchForm.realName"
            placeholder="姓名"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item prop="com.id" label="单位名称">
          <el-select
            v-model="searchForm.com.id"
            @change="getDepList"
            clearable
            placeholder="单位名称"
          >
            <el-option
              v-for="item in comList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="comDept.id" label="部门">
          <el-select
            v-model="searchForm.comDept.id"
            clearable
            placeholder="部门名称"
          >
            <el-option
              v-for="item in depList"
              :key="item.id"
              :label="item.deptName"
              :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="sex" label="性别">
          <el-select
            v-model="searchForm.sex"
            placeholder="性别"
            size="small"
            style="width: 100%"
            clearable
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
        <el-form-item prop="consultationTime" label="建档时间">
          <el-date-picker
            v-model="consultationTime"
            type="daterange"
            size="small"
            align="right"
            value-format="yyyy-MM-dd"
            unlink-panels
            clearable
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item prop="idCard" label="身份证">
          <el-input
            size="small"
            v-model="searchForm.idCard"
            placeholder="身份证"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            @click="refreshList()"
            size="small"
            icon="el-icon-search"
            >查询</el-button
          >
          <el-button
            @click="resetSearch()"
            size="small"
            icon="el-icon-refresh-right"
            >重置</el-button
          >
        </el-form-item>
      </el-form>
    </div>
    <div class="table-style" :style="cssVars">
      <!--  :refresh="{ query: refreshList }" export print custom -->
      <vxe-toolbar :refresh="{ query: refreshList }">
        <template #buttons>
          <el-button
            type="primary"
            size="small"
            icon="el-icon-plus"
            @click="add()"
            >新建档案</el-button
          >
          <el-button
            type="success"
            size="small"
            icon="el-icon-copy-document"
            @click="merge()"
            >档案合并</el-button
          >
        </template>
      </vxe-toolbar>
      <div style="height: calc(100% - 80px)">
        <vxe-table
          border="full"
          auto-resize
          resizable
          height="auto"
          :loading="loading"
          size="small"
          ref="table"
          show-header-overflow
          highlight-hover-row
          :menu-config="{}"
          :print-config="{}"
          :import-config="{}"
          :export-config="{}"
          @sort-change="sortChangeHandle"
          :sort-config="{ remote: true }"
          :data="dataList"
          :checkbox-config="{}"
          header-align="center"
          align="center"
        >
          <vxe-column type="seq" width="40"></vxe-column>
          <vxe-column field="id" title="档案编号"> </vxe-column>
          <vxe-column field="realName" title="真实姓名"> </vxe-column>
          <vxe-column field="sex" title="性别">
            <template slot-scope="scope">
              {{ $dictUtils.getDictLabel('DICT_SEX', scope.row.sex, '-') }}
            </template>
          </vxe-column>
          <vxe-column field="birthday" title="出生日期"> </vxe-column>
          <vxe-column field="com.name" title="单位"> </vxe-column>
          <vxe-column field="comDept.deptName" title="部门"> </vxe-column>
          <vxe-column field="mobile" title="联系方式"> </vxe-column>
          <vxe-column field="createDate" title="建档时间"> </vxe-column>
          <vxe-column fixed="right" align="center" width="200" title="操作">
            <template slot-scope="scope">
              <el-button
                type="text"
                icon="el-icon-document-checked"
                size="small"
                @click="registration(scope.row.id)"
                >登记体检</el-button
              >
              <el-button
                type="text"
                icon="el-icon-view"
                size="small"
                @click="view(scope.row.id)"
                >查看</el-button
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
                icon="el-icon-tickets"
                size="small"
                @click="recordPhysical(scope.row.id)"
                >查看体检记录</el-button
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
        <vxe-pager
          background
          size="small"
          :current-page="tablePage.currentPage"
          :page-size="tablePage.pageSize"
          :total="tablePage.total"
          :page-sizes="[
            10,
            20,
            100,
            1000,
            { label: '全量数据', value: 1000000 }
          ]"
          :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total'
          ]"
          @page-change="currentChangeHandle"
        >
        </vxe-pager>
      </div>
    </div>
    <personnelRecordForm
      ref="personnelRecordForm"
      @refreshDataList="refreshList"
    />
    <!-- 登记体检抽屉 -->
    <registerPhysical ref="registerPhysical" />
    <!-- 体检记录抽屉 -->
    <physicalRecord ref="physicalRecord" />
    <!-- 体检合并 -->
    <archivesMerge ref="archivesMerge" @refreshDataList="refreshList" />
  </div>
</template>

<script>
import departmentService from '@/api/groupInspection/departmentService'
import personnelRecordService from '@/api/personnelRecord/personnelRecordService'

import personnelRecordForm from './personnelRecordForm'

import registerPhysical from './component/physicalRegister.vue'
import physicalRecord from './component/physicalRecord.vue'
import archivesMerge from './component/archivesMerge.vue'

export default {
  components: {
    personnelRecordForm,
    registerPhysical, // 登记体检
    physicalRecord, // 体检记录
    archivesMerge
  },
  data () {
    return {
      consultationTime: [],
      searchForm: {
        id: '',
        realName: '',
        idCard: '',
        com: { id: '' }, // 单位ID
        comDept: { id: '' }, // 单位部门ID
        sex: ''
      },
      dataList: [],
      tablePage: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        orders: []
      },
      loading: false,
      cssVars: {},

      comList: [],
      depList: []
    }
  },
  computed: {
  },
  created () {
    this.getComList()
    this.getDepList()
  },
  mounted () {
    this.$nextTick(() => {
      this.cssVars = { '--formHeight': this.$refs['form-style'].clientHeight + 'px' }
    })
    this.refreshList()
  },
  methods: {
    refreshList () {
      this.loading = true
      personnelRecordService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        ...this.searchForm,
        beginCreateDate: this.consultationTime &&
          this.consultationTime.length !== 0
          ? this.consultationTime[0] + ' 00:00:00'
          : '',
        endCreateDate: this.consultationTime &&
          this.consultationTime.length !== 0
          ? this.consultationTime[1] + ' 23:59:59'
          : ''
      }).then(({ data }) => {
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      })
    },
    // 当前页
    currentChangeHandle ({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
    // 排序
    sortChangeHandle (column) {
      this.tablePage.orders = []
      if (column.order != null) {
        this.tablePage.orders.push({ column: this.$utils.toLine(column.property), asc: column.order === 'asc' })
      }
      this.refreshList()
    },
    add () {
      this.$refs.personnelRecordForm.init('add', '')
    },
    view (id) {
      this.$refs.personnelRecordForm.init('view', id)
    },
    edit (id) {
      this.$refs.personnelRecordForm.init('edit', id)
    },
    del (id) {
      let ids = id || this.$refs.table.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        personnelRecordService.delete({ ids }).then(({ data }) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },

    // 档案合并
    merge () {
      /* if (this.$refs.table.getCheckboxRecords().length <= 0) {
        this.$message.warning('请选择两条及以上档案进行合并！')
      } else {
        let ids = this.$refs.table.getCheckboxRecords().map(item => {
          return item.id
        }).join(',')
        this.$refs.archivesMerge.init(ids)
      } */
      this.$refs.archivesMerge.init()
    },

    // 登记体检
    registration (id) {
      this.$refs.registerPhysical.init(id, 'FILELIST')
    },

    // 体检记录
    recordPhysical (id) {
      this.$refs.physicalRecord.init(id)
    },

    resetSearch () {
      this.consultationTime = []
      this.$refs.searchForm.resetFields()
      this.refreshList()
    },
    // 获取单位
    getComList () {
      personnelRecordService.comList({
        'size': '-1'
      }).then(({ data }) => {
        this.comList = data.records
      })
    },
    // 获取部门
    getDepList () {
      departmentService.list({
        'size': '-1',
        comId: this.searchForm.com.id
      }).then(({ data }) => {
        this.depList = data.records
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.form-style {
  padding: 10px 16px 6px 16px;
}
.page-style {
  padding: 16px;
}

.table-style {
  height: calc(100% - var(--formHeight));
  padding: 16px;
  background-color: #fff;
  border: 1px solid #548aff;
  border-radius: 8px;
  overflow: hidden;
}
</style>