// 科室录入-查看结果
<template>
  <div>
    <el-dialog
      :title="title"
      :close-on-click-modal="false"
      v-dialogDrag
      :visible.sync="visible"
      append-to-body
    >
      <div style="width: 100%;">
        <div class="height-100 scrollStyle">
          <!-- 基本信息 -->
          <div class="department-index-content width-100">
            <!-- 登记---在检中---总检---已完成 -->
            <step :checkStyleIndex="inputForm.step"></step>
            <!-- 基本信息 -->
            <div class="department-form">
              <el-form
                :model="inputForm"
                size="small"
                ref="inputForm"
                v-loading="loadingForm"
                class="readonly"
                disabled
                label-width="100px"
                :rules="dataRules"
              >
                <div class="flex">
                  <el-row class="department-form-form" :gutter="15">
                    <el-col :span="8">
                      <el-form-item
                        prop="com.name"
                        label="单位名称："
                      >
                        <el-input
                          v-model="inputForm.com.name"
                          placeholder="请填写单位名称"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        prop="comBatch.batchName"
                        label="批次名称："
                      >
                        <el-input
                          v-model="inputForm.comBatch.batchName"
                          placeholder="请填写批次名称"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        prop="comGroup.id"
                        label="体检分组："
                      >
                        <el-input
                          v-model="inputForm.comGroup.groupName"
                          placeholder="请填写批次名称"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        prop="archive.realName"
                        label="姓名："
                      >
                        <el-input
                          v-model="inputForm.archive.realName"
                          placeholder="请填写姓名"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        prop="archive.idCard"
                        label="身份证号："
                      >
                        <el-input
                          v-model="inputForm.archive.idCard"
                          placeholder="请填写身份证号"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        prop="archive.mobile"
                        label="电话号码："
                      >
                        <el-input
                          v-model="inputForm.archive.mobile"
                          placeholder="请填写电话号码"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        prop="archive.sex"
                        label="性别："
                      >
                        <el-select
                          v-model="inputForm.archive.sex"
                          placeholder="请选择"
                          style="width: 100%"
                        >
                          <el-option
                            v-for="item in $dictUtils.getDictList('DICT_SEX')"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                          </el-option>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        style="height: 32.8px"
                        prop="archive.birthday"
                        label="出生日期："
                      >
                        <div class="flex">
                          <el-date-picker
                            :style="{
                              width:
                                inputForm.age != '' ? 'calc(100% - 40px)' : '100%'
                            }"
                            v-model="inputForm.archive.birthday"
                            type="date"
                            value-format="yyyy-MM-dd"
                            placeholder="选择日期"
                          >
                          </el-date-picker>
                        </div>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item prop="age" label="年龄：">
                        <el-input
                          v-model="inputForm.age"
                          placeholder="请填写年龄"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </div>
              </el-form>
            </div>
          </div>
          <!-- 科室-检查项目列表 -->
          <div class="department-index-content width-100" style="border: 1px solid #548aff;" v-loading="loadingTable">
            <div class="department-table">
              <el-tabs v-model="activeName" v-if="deptList.length > 0">
                <el-tab-pane :label="item.deptName" :name="'index' + index" v-for="(item, index) in deptList" :key="index">
                  <div slot="label" @click="changeDept(index)">{{item.deptName}}</div>
                  <div v-if="item.isShow">
                    <el-table :data="item.newGroup" border size="mini" max-height="500" class="table1">
                      <el-table-column prop="itemName" label="项目名称" align="center" show-overflow-tooltip></el-table-column>
                      <el-table-column prop="isYang" label="阳性" align="center" width="50">
                        <template slot-scope="scope">
                          {{scope.row.isYang === '1' ? '是' : scope.row.isYang === '0' ? '否' : ''}}
                        </template>
                      </el-table-column>
                      <el-table-column prop="zanGua" label="暂挂状态" align="center" width="70">
                        <template slot-scope="scope">
                          {{scope.row.zanGua === '1' ? '是' : scope.row.zanGua === '0' ? '否' : ''}}
                        </template>
                      </el-table-column>
                      <el-table-column prop="isYq" label="延期状态" align="center" width="70">
                        <template slot-scope="scope">
                          {{scope.row.isYq === '1' ? '是' : scope.row.isYq === '0' ? '否' : ''}}
                        </template>
                      </el-table-column>
                      <el-table-column prop="dayNum" label="延期天数" align="center" width="70"></el-table-column>
                      <el-table-column prop="tjValue" label="结果" align="center" min-width="200" show-overflow-tooltip></el-table-column>
                      <el-table-column prop="tipsContent" label="提示" align="center" width="50">
                        <template slot-scope="scope">
                          <div style="width: 100%;height: 20px;" :style="{background: scope.row.tipsContent}">{{scope.row.tipsContent === 'rgb(255, 255, 43)' ? '阳性' : ''}}</div>
                        </template>
                      </el-table-column>
                      <el-table-column prop="referenceRange" label="参考范围" align="center" width="70" show-overflow-tooltip></el-table-column>
                      <el-table-column prop="itemUnit" label="单位" align="center" width="50">
                        <template slot-scope="scope">
                          {{ $dictUtils.getDictLabel("DICT_ITEM_UNIT", scope.row.itemUnit, "-") }}
                        </template>
                      </el-table-column>
                      <el-table-column label="图片" align="center" width="50">
                        <template slot-scope="scope">
                          <el-button @click="viewPicture('view', scope.row.id, scope.row.itemIdent)" type="text" size="mini">查看</el-button>
                        </template>
                      </el-table-column>
                    </el-table>
                  </div>
                  <el-empty v-else description="暂无权限" :image-size="100"></el-empty>
                </el-tab-pane>
              </el-tabs>
              <el-empty v-else description="暂无数据" :image-size="100"></el-empty>
            </div>
          </div>
          <!-- 科室小结 -->
          <div class="department-index-content width-100" style="border: 1px solid #548aff;background: #eef3ff;margin: 16px 0 0;">
            <div class="flex justify-between align-center summary" style="margin-bottom: 10px;">
              <div class="summary-title flex align-center">
                <img src="./img/summary.png" style="width: 24px;height: 24px;" alt="">
                <div>科室小结:</div>
              </div>
            </div>
            <el-input
              type="textarea"
              disabled
              :rows="3"
              placeholder="请输入内容"
              v-model="curResult">
            </el-input>
          </div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <!-- <el-button
          size="small"
          type="primary"
          v-if="method != 'view'"
          @click="doSubmit()"
          v-noMoreClick
          >确定</el-button
        > -->
      </span>
    </el-dialog>
    <!-- 图片 -->
    <DepartmentEntryPicture ref="departmentEntryPicture" />
  </div>
</template>

<script>
import step from '@/components/tjStep'
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
import DepartmentEntryPicture from './DepartmentEntry-picture'
export default {
  components: {
    step,
    DepartmentEntryPicture
  },
  data () {
    return {
      stepList: [
        {
          stepName: '登记'
        },
        {
          stepName: '在检中'
        },
        {
          stepName: '总检'
        },
        {
          stepName: '已完成'
        }
      ],
      title: '查看结果',
      // 展示当前弹窗
      visible: false,
      loadingForm: false, // 个人信息的loading
      loadingTable: false, // 科室信息的loading
      loading: false,
      // 个人信息
      inputForm: {
        id: '',
        com: {
          name: '' // 单位名称
        },
        comBatch: {
          batchName: '' // 批次
        },
        comGroup: {
          groupName: '',
          id: '' // 体检分组
        },
        archive: {
          realName: '', // 姓名
          idCard: '', // 身份证号
          mobile: '', // 电话号码
          sex: '', // 性别
          birthday: '' // 出生日期
        },
        age: '', // 年龄
        step: ''
      },
      deptList: [], // 科室信息数据
      activeName: 'index0', // 当前科室name
      curResult: '', // 当前科室小结
      isShow: true, // 是否展示当前科室小结
      dataRules: {}
    }
  },
  methods: {
    init (id) {
      this.visible = true
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        this.getData(id)
        this.getDeptData(id)
      })
    },
    // 请求当前人员信息
    getData (id) {
      this.loadingForm = true
      departmentEntryService.queryById(id).then(({ data }) => {
        this.inputForm = this.recover(this.inputForm, data)
        this.loadingForm = false
      }).catch(() => {
        this.loadingForm = false
      })
    },
    // 请求当前人员科室-检查项目列表
    getDeptData (id) {
      this.loadingTable = true
      departmentEntryService.getDeptList(id).then(({ data }) => {
        data.map((item, index) => {
          item.isShow = true
          item.newGroup = []
          var count = 0
          item.groups.map((item2, index2) => {
            if (item2.view === '1') {
              count++
              item.newGroup.push(item2.itemResultDTOList)
            }
          })
          if (count === 0) {
            item.isShow = false
          }
          item.newGroup = item.newGroup.flat(Infinity)
        })
        this.deptList = data
        this.curResult = this.deptList[0].deptSummary // 当前科室小结
        this.isShow = this.deptList[0].isShow // 是否展示科室小结
        this.loadingTable = false
      }).catch(() => {
        this.loadingTable = false
      })
    },
    // 图片
    viewPicture (method, id, ident) {
      this.$refs.departmentEntryPicture.init(method, id, ident)
    },
    // 切换科室 （获取当前科室小结以及是否展示）
    changeDept (index) {
      this.curResult = this.deptList[index].deptSummary
      this.isShow = this.deptList[index].isShow
    },
    handleClose () {
      this.visible = false
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-dialog {
  width: 1200px;
}
::v-deep .el-tabs__nav-wrap::after {
  background-color: transparent;
}
.department-index-content {
  background-color: #fff;
  padding: 16px;
  border-radius: 6px;
  margin-bottom: 16px;
}
::v-deep .el-textarea.is-disabled .el-textarea__inner {
  background: #ffffff;
  color: #606266;
}
</style>