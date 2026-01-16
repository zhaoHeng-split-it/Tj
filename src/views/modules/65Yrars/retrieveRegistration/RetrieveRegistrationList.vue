<!-- 取本登记 -->
<template>
  <div class="pages">
    <!-- 侧边栏 -->
    <div class="slide" :style="{width: unitSidebarStatus ? '350px' : '92px'}">
      <SearchSide @refreshDate="refreshDate" ref="searchSide" :isEndSummary='true' :propsParams="propsParams">
        <!-- <template v-slot:extend>
          <span class="footer">
            <el-button size="mini" type="primary" @click="scanf">扫描样本</el-button>
          </span>
        </template>
        <template v-slot:extend_shrink>
          <span class="footer">
            <el-button size="mini" type="primary" @click="scanf">扫描</el-button>
          </span>
        </template> -->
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
        <el-form ref="inputForm" class="readonly" v-loading="loading" disabled size="small" :model="inputForm" label-width="100px">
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
                    :key="item.id"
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
      <div class="control" v-if="inputForm.id">
        <el-button :disabled="inputForm.isGetReport == 1" size="small" type="primary" @click="receive">确认领取</el-button>
        <el-button :disabled="inputForm.isGetReport != 1" size="small" type="danger" @click="disreceive">取消领取</el-button>
      </div>
      <div class="footer_tips border-primary">
        <div class="tips_title">
          <el-image
            style="width: 24px; height: 24px"
            :src="require('@/assets/img/icons/pharmacy.png')"
            fit="contain"></el-image>
          查看/备注：
        </div>
        <div class="tip_content">
          {{getReportDesc}}
        </div>
      </div>
    </div>
    <!-- 取本弹窗 -->
    <el-dialog
      title="取本描述，并确认"
      :visible.sync="visible"
      width="40%">
      <div>
        <el-input type="textarea" rows="5" v-model="inputForm.getReportDesc"></el-input>
      </div>
      <div slot="footer">
        <el-button @click="visible = false">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </div>
    </el-dialog>
    <!-- 扫描登记 -->
    <el-dialog
      title="取本登记"
      :visible.sync="visible1"
      width="30%">
      <div style="width: 100%; text-align: center;padding: 16px">
        <label for="tjcode" style="color: red">体检编号:
          <input id="tjcode" v-model="tjcode">
        </label>
      </div>
      <!-- <div slot="footer">
        <el-button @click="visible1 = false">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </div> -->
    </el-dialog>
  </div>
</template>

<script>
import Step from '@/components/tjStep/index.vue'
import SearchSide from '@/components/Sidebar.vue'
import retrieveRegistrationService from '@/api/retrieveRegistration/retrieveRegistrationService'

export default {
  data () {
    return {
      propsParams: {
        tjType: this.$route.query.tj_type
      },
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
        age: '',
        getReportDesc: ''
      },
      getReportDesc: '',
      tjcode: '',
      visible: false,
      visible1: false,
      loading: false,
      batchList: []
    }
  },
  components: {
    SearchSide,
    Step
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
          size: -1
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
    receive () {
      this.visible = true
      this.inputForm.describe = ''
    },
    scanf () {
      this.visible1 = true
      this.tjcode = ''
    },
    disreceive () {
      this.loading = true
      retrieveRegistrationService.save({
        'id': this.inputForm.id,
        'isGetReport': '0',
        'getReportDesc': ''
      }).then(({ data }) => {
        this.loading = false
        this.$message.success(data)
        this.$refs.searchSide.getPersonList()
        // this.refreshList()
      })
    },
    submit () {
      if (this.inputForm.getReportDesc.trim() !== '') {
        this.loading = true
        retrieveRegistrationService.save({
          'id': this.inputForm.id,
          'isGetReport': '1',
          'getReportDesc': this.inputForm.getReportDesc
        }).then(({ data }) => {
          this.loading = false
          this.visible = false
          this.$message.success(data)
          this.$refs.searchSide.getPersonList()
          // this.refreshList()
        })
      } else {
        this.$message.error('请输入描述信息后点击确认')
      }
    }
  },
  activated () {
    this.propsParams.tjType = this.$route.query.tj_type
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
      height: 40px;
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
    .footer_tips {
      height: 128px;
      padding: 16px;
      background-color: #EEF3FF;
      .tips_title {
        height: 32px;
        width: 110px;
        border-radius: 6px;
        font-size: 14px;
        background-color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #548AFF;
      }
      .tip_content {
        margin-top: 10px;
        padding: 0 16px;
        height: 54px;
        line-height: 54px;
        background-color: #fff;
        border-radius: 6px;
      }
    }
  }
}
.custom-button {
  background-color: #548AFF !important;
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