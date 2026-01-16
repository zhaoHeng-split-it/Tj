<!-- 数据导出 -->
<template>
  <div class="pages">
    <!-- 侧边栏 -->
    <div class="slide" :style="{width: unitSidebarStatus ? '350px' : '92px'}">
      <SearchSide :showGet='false' @refreshDate="refreshDate" ref="searchSide">
        <template v-slot:extend>
          <span class="footer">
            <el-button style="width: 100%" size="mini" icon="el-icon-edit-outline" @click="exportAll">批量导出</el-button>
          </span>
        </template>
        <template v-slot:extend_shrink>
          <span class="footer">
            <el-button style="width: 100%" size="mini" icon="el-icon-edit-outline" @click="exportAll"></el-button>
          </span>
        </template>
      </SearchSide>
    </div>
    <!-- 主容器 -->
    <div class="main" :style="{marginLeft: unitSidebarStatus ? '350px' : '92px'}">
      <div class="progress">
        <Step :checkStyleIndex = "inputForm.step"></Step>
      </div>
      <div class="form" style="display: flex">
        <div class="individual-form-img">
          <img
                  v-if="!inputForm.archive.photo"
                  class="width-100 height-100"
                  src="@/assets/img/portrait_default1.png"
                  alt=""
          />
          <img
                  v-else
                  :src="inputForm.archive.photo"
                  alt=""
                  class="width-100 height-100"
          />
        </div>
        <el-form ref="inputForm" class="readonly" disabled size="small"  :model="inputForm" label-width="100px">
          <el-row :gutter="15">
            <el-col :span="8">
              <el-form-item label="单位名称" prop="com.name">
                <el-input v-model="inputForm.com.name"></el-input>
              </el-form-item>
            </el-col>
             <el-col :span="8">
              <el-form-item label="批次名称" prop="comBatch.batchName">
                <el-input v-model="inputForm.comBatch.batchName"></el-input>
              </el-form-item>
            </el-col>
             <el-col :span="8">
              <el-form-item label="体检分组" prop="comGroup.groupName">
                <el-input v-model="inputForm.comGroup.groupName"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="姓名" prop="archive.realName">
                <el-input v-model="inputForm.archive.realName"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="身份证" prop="archive.idCard">
                <el-input v-model="inputForm.archive.idCard"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="电话号码" prop="archive.mobile">
                <el-input v-model="inputForm.archive.mobile"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="性别" prop="archive.sex">
                <el-radio-group v-model="inputForm.archive.sex">
                  <el-radio v-for="item in $dictUtils.getDictList('DICT_SEX')" :key="item.value" :label="item.value">{{item.label}}</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="出生日期" prop="archive.birthday">
                <el-input v-model="inputForm.archive.birthday"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="年龄" prop="age">
                <el-input v-model="inputForm.age"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="体检类型" prop="tjType">
                <el-select v-model="inputForm.tjType" placeholder="">
                  <el-option
                    v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="体检日期" prop="tjDate">
                <el-input v-model="inputForm.tjDate"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="领取日期" prop="getReportDate">
                <el-input v-model="inputForm.getReportDate"></el-input>
              </el-form-item>
            </el-col>
			 <el-col :span="8">
			   <el-form-item label="体检编号">
			     <el-input v-model="inputForm.id"></el-input>
			   </el-form-item>
			 </el-col>
			 <el-col :span="8">
			   <el-form-item label="体检次数" prop="archive.tjCount">
			     <el-input v-model="inputForm.archive.tjCount"></el-input>
			   </el-form-item>
			 </el-col>
			 <el-col :span="8">
			   <el-form-item label="状态" prop="tjState">
			     <el-select v-model="inputForm.tjState" placeholder="">
			       <el-option
			         v-for="item in $dictUtils.getDictList('DICT_TJ_STATE')"
			         :key="item.value"
			         :label="item.label"
			         :value="item.value">
			       </el-option>
			     </el-select>
			   </el-form-item>
			 </el-col>
          </el-row>
        </el-form>
      </div>
      <div class="control">
        <el-button size="small" class="custom-button1" @click="exportSign(1)">人员信息导出</el-button>
        <el-button size="small" class="custom-button1" @click="exportSign(2)">体检结果导出</el-button>
        <el-button size="small" class="custom-button1" @click="exportSign(3)">项目明细导出</el-button>
        <el-button size="small" class="custom-button1" @click="exportSign(4)">小项导出</el-button>
        <!-- <el-button size="small" type="primary" @click="exportSign(5)">总检汇总</el-button> -->
      </div>
    </div>
    <!-- 人员选择 -->
    <el-dialog
      title="数据批量导出"
      :visible.sync="personVisible"
      width="70%">
      <DataExportPerson @closeDialog = "personVisible = false" ref="dataExportPerson"></DataExportPerson>
      <div slot="footer">
        <!-- <el-button size="small" @click="personVisible = false">取 消</el-button> -->
      </div>
    </el-dialog>
    <DataExportDialog ref="dataExportDialog"></DataExportDialog>
  </div>
</template>

<script>
import SearchSide from '@/components/Sidebar.vue'
import Step from '@/components/tjStep/index.vue'
import retrieveRegistrationService from '@/api/retrieveRegistration/retrieveRegistrationService'
import DataExportDialog from './dataExportDialog.vue'
import DataExportPerson from './dataExportPerson.vue'

export default {
  data () {
    return {
      inputForm: {
        step: '',
        id: '',
        name: '',
        com: {
          name: ''
        },
        comBatch: {
          comBatch: ''
        },
        comGroup: {
          groupName: ''
        },
        archive: {
          realName: '',
          idCard: '',
          sex: '',
          maritalStatus: '',
          isvip: '',
          mobile: '',
          birthday: '',
          photo: '',
		  tjCount: ''
        },
        tjType: '',
		tjState: '',
        tjDate: '',
        isGetReport: '',
        getReportDate: '',
        age: ''
      },
      visible: false,
      loading: false,
      personVisible: false,
      batchList: []
    }
  },
  components: {
    SearchSide,
    Step,
    DataExportDialog,
    DataExportPerson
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
    // 获取批次列表
    getBatchList () {
      this.$http({
        url: `/company/companyBatch/list`,
        method: 'get',
        params: {
          size: -1,
          id: this.searchForm.id
        }
      }).then(({ data }) => {
        this.batchList = data.records
      })
    },
     // 获取侧边栏选项值
    refreshDate (id) {
	    this.inputForm.id = ''
      this.inputForm.id = id
      // 将条件赋值
      if (id) {
        this.refreshList()
      } else {
        this.$nextTick(() => {
          this.$refs.inputForm.resetFields()
        })
      }
      // this.getBatchList()
    },
    // 获取数据列表
    refreshList () {
      this.loading = true
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        retrieveRegistrationService.queryById(this.inputForm.id).then(({ data }) => {
          this.inputForm = this.recover(this.inputForm, data)
          this.getReportDesc = this.inputForm.getReportDesc
          this.loading = false
        })
      })
    },
    // 导出
    exportSign (type) {
      this.$refs.dataExportDialog.init(this.inputForm.id, type)
    },
    // 批量导出
    exportAll () {
      this.personVisible = true
      this.$nextTick(() => {
        this.$refs.dataExportPerson.init()
      })
    }
  },
  created () {
    // this.getBatchList()
  },
  mounted () {
  }
}
</script>
<style lang="less" scoped>
.pages {
  height: 100%;
  position: relative;
  background-color: #F8FAFF;
  .slide {
    position: absolute;
    top: 0;
    left: 0;
    height: calc(100% - 16px);
    width: 300px;
    background-color: #fff;
    transition: all 0.5s ease;
  }
  .main {
    margin-left: 300px;
    height: 100%;
    padding: 16px;
    overflow: auto;
    transition: all 0.5s ease;
    .progress {
      height: 46px;
      margin-bottom: 16px;
    }
    .form {
      // height: 259px;
      width: 100%;
      padding: 24px 16px;
      background-color: #fff;
    }
    .control {
      padding: 16px 0;
      width: 100%;
      text-align: center;
    }
  }
}

.custom-button1 {
  background-color: #3DD0FF !important;
  color: #fff !important;
}
.individual-form-img {
  width: 160px;
  height: 160px;
  flex-shrink: 0;
  background-color: #fafafa;
  border-radius: 8px;
  cursor: pointer;
}
.individual-form-form {
  width: calc(100% - 160px);
  flex-shrink: 0;
}
</style>