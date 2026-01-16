<template>
  <div
    :class="[departmentEntrySide ? 'close-style' : 'open-style']"
    class="height-100 color individualIndex-content"
    v-loading="pageLoading"
  >
    <div class="height-100 scrollStyle">
      <!-- 登记---在检中---总检---已完成 -->
      <step :checkStyleIndex="inputForm.step"></step>
      <!-- 基本信息 + 操作按钮 -->
      <div class="individual-index-content width-100" style="position: relative">
        <el-button @click="isShowInfo = !isShowInfo"
                   size="small"
                   class="change-show-status">{{ isShowInfo ?'收起': '展开' }}<i :class="isShowInfo ? 'el-icon-caret-top': 'el-icon-caret-bottom'"></i></el-button>

        <!-- 基本信息 -->
        <div
          class="individual-form"
          style="display: flex"
          :class=" isShowInfo ? 'show-info' : 'hide-info'"
        >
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
          <el-form
            :model="inputForm"
            size="small"
            ref="inputForm"
            v-loading="loadingForm"
            class="readonly"
            label-width="100px"
            disabled
          >
            <el-row
              class="individual-form-form"
              :gutter="15"
            >
              <el-col style="height: 50px" :span="8">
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
              <el-col style="height: 50px" :span="8">
                <el-form-item
                  prop="id"
                  label="体检编号："
                >
                  <el-input
                    v-model="inputForm.id"
                    placeholder="请填写体检编号"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
                <el-form-item
                  prop="tjState"
                  label="状态："
                >
                  <el-select
                    v-model="inputForm.tjState"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in $dictUtils.getDictList('DICT_TJ_STATE')"
                      :key="item.id"
                      :label="item.label"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
                <el-form-item
                  prop="archive.tjCount"
                  label="体检次数："
                >
                  <el-input
                    v-model="inputForm.archive.tjCount"
                    placeholder="请填写体检次数"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
                <el-form-item
                  prop="tjType"
                  label="体检类型："
                >
                  <el-select
                    v-model="inputForm.tjType"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')"
                      :key="item.id"
                      :label="item.label"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
                <el-form-item
                  prop="isCom"
                  label="体检分类："
                >
                  <el-select
                    v-model="inputForm.isCom"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      key="1"
                      label="单位体检"
                      value="1"
                    ></el-option>
                    <el-option
                      key="0"
                      label="非单位体检"
                      value="0"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
                <el-form-item
                  style="height: 32.8px"
                  prop="tjDate"
                  label="体检日期："
                >
                  <div class="flex">
                    <el-date-picker
                      style="width: 100%;"
                      v-model="inputForm.tjDate"
                      type="date"
                      value-format="yyyy-MM-dd"
                      placeholder="选择日期"
                    >
                    </el-date-picker>
                  </div>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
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
              <el-col style="height: 50px" :span="8">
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
              <el-col style="height: 50px" :span="8">
                <el-form-item
                  prop="comGroup.groupName"
                  label="体检分组："
                >
                  <el-select
                    v-model="inputForm.comGroup.groupName"
                    placeholder="请选择"
                    style="width: 100%"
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
              </el-col>

              <el-col style="height: 50px" :span="8">
                <el-form-item
                  prop="archive.idCard"
                  label="身份证号："
                  :rules="[{ validator: validator.isCardId, trigger: 'change' }]"
                >
                  <el-input
                    v-model="inputForm.archive.idCard"
                    placeholder="请填写身份证号"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
                <el-form-item
                  prop="archive.mobile"
                  label="电话号码："
                  :rules="[{ validator: validator.isTel, trigger: 'change' }]"
                >
                  <el-input
                    v-model="inputForm.archive.mobile"
                    placeholder="请填写电话号码"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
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
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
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
                    <!-- <div
                        v-if="inputForm.age != ''"
                        class="text-center"
                        style="width: 40px"
                      >
                        {{ inputForm.age }}岁
                      </div> -->
                  </div>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="8">
                <el-form-item
                  prop="age"
                  label="年龄："
                >
                  <el-input
                    v-model="inputForm.age"
                    placeholder="请填写年龄"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <!-- 操作按钮 -->
        <slot
          :save="saveZJ"
          :storageZj="storageZj"
          :Onekey="Onekey"
          :historyGeneralInspection="historyGeneralInspection"
          :cancel="cancel"
          :previewReport="previewReport"
          :previewImage="previewImage"
          :ApproveZj="ApproveZj"
          :yuSave="yuSave"
          :isEndSummary="inputForm.isEndSummary"
          :isSummaryApprove="inputForm.isSummaryApprove"
          :printReport="printReport"
        ></slot>
      </div>
      <el-tabs
        v-model="tabName"
        @tab-click="handleTabClick"
        type="border-card"
      >
        <el-tab-pane
          label="总检"
          name="1"
        >
          <div class="width-100 individual-index-content status-box">
            <template v-if="pageType === 'generalInspectionReview'">
              <label>审核时间：</label>
              <el-date-picker
                v-model="summaryApproveDate"
                type="date"
                size="mini"
                value-format="yyyy-MM-dd"
                placeholder="选择日期"
              >
              </el-date-picker>
            </template>
            <label>评估状态：</label>
            <el-radio-group v-model="tjConclusion">
              <el-radio
                v-for="item in $dictUtils.getDictList('DICT_TJ_CONCLUSION')"
                :label="item.value"
                :key="item.value"
              >
                {{ item.label }}
              </el-radio>
              <el-radio label="-1">
                其他
              </el-radio>
            </el-radio-group>
          </div>
          <div
            class="qita"
            style="margin-bottom: 16px;"
            v-if="tjConclusion==='-1'"
          >
            <el-input
              type="textarea"
              :rows="2"
              resize="none"
              placeholder="请输入评估内容"
              v-model="tjConclusionQt"
            >
            </el-input>
          </div>
          <div class="flex width-100 justify-between">
            <div style="width: 57%;">
              <div
                class="card card-left-top"
                style="height: 340px"
              >
                <div class="flex justify-between">
                  <div class="card-left-top-title">
                    <img
                      src="../../DepartmentEntry/components/img/summary.png"
                      style="width: 24px;height: 24px;"
                      alt=""
                    >
                    <span>科室小结:</span>
                  </div>
                  <div>
                    <el-button
                            v-if="componentType !== 'zjsh'"
                            class="btn-style"
                            type="primary"
                            size="small"
                            @click="refreshDeptSummaryResult"
                    >重新生成</el-button>
                    <el-button
                            v-if="componentType !== 'zjsh'"
                            class="btn-style"
                            type="primary"
                            size="small"
                            style="background: #FF7F61;"
                            @click="deptSummaryResult = ''"
                    >清空小结</el-button>
                  </div>
                </div>
                <div
                  style="height: calc(100% - 42px);margin-top: 10px"
                  class="textarea-style"
                  v-loading="deptSummaryResultLoading"
                >
                  <el-input
                    class="scrollStyle"
                    type="textarea"
                    placeholder="请输入内容"
                    resize="none"
                    v-model="deptSummaryResult"
                    :maxlength="inputForm.config.summaryDeptWords"
                    :show-word-limit="true"
                  >
                  </el-input>
                </div>
              </div>
              <div
                class="card-left-bottom card"
                style="height: 380px;margin-top: 16px"
              >
                <div class="flex justify-between">
                  <div class="card-left-top-title">
                    <img
                      src="../../DepartmentEntry/components/img/summary.png"
                      style="width: 24px;height: 24px;"
                      alt=""
                    >
                    <span>疾病诊断:</span>
                  </div>
                  <div v-if="componentType !== 'zjsh'">
                    <el-button
                      class="btn-style"
                      type="primary"
                      size="small"
                      style="background: #1ED49D;"
                      :disabled="inputForm.id == ''"
                      @click="createDisease()"
                    >生成</el-button>
                    <el-button
                      class="btn-style"
                      type="primary"
                      size="small"
                      style="background: #1890FF;"
                      @click="addDisease()"
                    >添加</el-button>
                  </div>
                </div>
                <div
                  class="mytable-style"
                  style="height: calc(100% - 42px);margin-top: 10px"
                >
                  <vxe-table
                    border="full"
                    auto-resize
                    resizable
                    height="100%"
                    :loading="diseaseloadingTable"
                    size="small"
                    ref="customerTable"
                    show-header-overflow
                    show-overflow
                    highlight-hover-row
                    :menu-config="{}"
                    :print-config="{}"
                    :import-config="{}"
                    :export-config="{}"
                    :sort-config="{ remote: true }"
                    :data="tableData"
                    :checkbox-config="{}"
                    header-align="center"
                    align="center"
                    header-cell-class-name="headerCellClassName"
                  >
                    <vxe-column
                      type="seq"
                      width="60"
                      title="序号"
                    ></vxe-column>
                    <vxe-column
                      field="diseaseName"
                      title="疾病"
                      min-width="180"
                    >
                    </vxe-column>
                    <vxe-column
                      field="deptName"
                      width="120"
                      title="所属门诊"
                    >
                    </vxe-column>
                    <vxe-column
                      field="dispOrder"
                      width="60"
                      title="排序"
                    >
                      <template slot-scope="scope">
                        <div v-if="componentType !== 'zjsh'">
                          <el-button
                            type="text"
                            size="small"
                            :disabled="scope.rowIndex === 0"
                            @click="move(scope.row, 'top', scope)"
                            title="上移"
                          >↑</el-button>
                          <el-button
                            type="text"
                            size="small"
                            :disabled="scope.rowIndex === tableData.length - 1"
                            @click="move(scope.row, 'down')"
                            title="下移"
                          >↓</el-button>
                        </div>
                        <div v-else>{{scope.row.sort}}</div>
                      </template>
                    </vxe-column>
                    <vxe-column
                      fixed="right"
                      width="120px"
                      title="操作"
                      v-if="componentType !== 'zjsh'"
                    >
                      <template slot-scope="scope">
                        <el-button
                            type="text"
                            size="small"
                            @click="editDiseaseList(scope.row.diseaseId)"
                        >修改</el-button>
                        <el-button
                          type="text"
                          icon="el-icon-delete"
                          size="small"
                          style="color: #FF4D4F"
                          @click="delDisease(scope.row)"
                        >删除</el-button>
                      </template>
                    </vxe-column>
                  </vxe-table>
                </div>
              </div>
            </div>
            <div
              class="card-right card"
              style="width: 42%;height: 736px;"
            >
              <div class="flex justify-between">
                <div class="card-left-top-title">
                  <img
                    src="../../DepartmentEntry/components/img/summary.png"
                    style="width: 24px;height: 24px;"
                    alt=""
                  >
                  <span>总检建议:</span>
                </div>
                <div v-if="componentType !== 'zjsh'">
<!--                    <el-button-->
<!--                            class="btn-style"-->
<!--                            type="primary"-->
<!--                            size="small"-->
<!--                            style="background: #1890FF;"-->
<!--                            :disabled="inputForm.id == ''"-->
<!--                            @click="AIcreateSuggest2()"-->
<!--                    >AI建议流</el-button>-->
<!--                    <el-button-->
<!--                            class="btn-style"-->
<!--                            type="primary"-->
<!--                            size="small"-->
<!--                            style="background: #1890FF;"-->
<!--                            :disabled="inputForm.id == ''"-->
<!--                            @click="AIcreateSuggest()"-->
<!--                    >AI建议</el-button>-->
                  <el-button
                    class="btn-style"
                    type="primary"
                    size="small"
                    style="background: #3DD1FF;"
                    :disabled="inputForm.id == ''"
                    @click="historyRecord"
                    v-if="hasPermission('common:tjZjLog:list')"
                  >历史</el-button>
                  <el-button
                    class="btn-style"
                    type="primary"
                    size="small"
                    style="background: #1890FF;"
                    :disabled="inputForm.id == ''"
                    @click="createSuggest()"
                  >建议</el-button>
                  <el-button
                    class="btn-style"
                    type="primary"
                    size="small"
                    style="background: #FF7F61;"
                    @click="createSuggestText = ''"
                  >清空</el-button>
                </div>
              </div>
              <div
                style="height: calc(100% - 42px);margin-top: 10px"
                class="textarea-style"
                v-loading="suggestLoading"
              >
                <el-input
                  type="textarea"
                  placeholder="请输入内容"
                  resize="none"
                  v-model="createSuggestText"
                  :maxlength="inputForm.config.summarySuggestWords"
                  :show-word-limit="true"
                >
                </el-input>
              </div>
            </div>
            <!--        <div style="width: 57%;border: 1px solid #548aff; height: 100px"></div>-->
            <!--        <div style="width: 42%;border: 1px solid #548aff;height: 100px"></div>-->
          </div>
        </el-tab-pane>
        <el-tab-pane label="科室结果" name="2">
          <ExaminationDetails ref="deptResultRef" :recordId="inputForm.id"></ExaminationDetails>
        </el-tab-pane>
      </el-tabs>
    </div>
    <gridSelectDialog
      ref="selectDisease"
      title="选择疾病"
      placeholder="选择疾病"
      labelName="diseaseName"
      labelValue="id"
      :value="diseaseIds"
      size="small"
      @getValue="getValue"
      :columns="[
        {
          prop: 'diseaseName',
          label: '疾病名称'
        },
        {
          prop: 'diseaseIdent',
          label: '疾病标识'
        }
      ]"
      :searchs="[
        {
          prop: 'diseaseName',
          label: '疾病名称'
        }
      ]"
      dataListUrl="/diesease/tjDisease/list"
      queryEntityUrl="/diesease/tjDisease/queryById"
    >
      <template v-slot:button>
        <el-button
          type="primary"
          @click="addDiseaseList"
          size="small"
          icon="el-icon-plus"
        >
          新增
        </el-button>
      </template>
      <template v-slot:colum>
        <el-table-column
          label="操作"
          width="100"
        >
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click.stop="editDiseaseList(scope.row.id)"
            >修改</el-button>
            <el-button
              type="text"
              size="small"
              @click="delDiseaseList(scope)"
            >删除</el-button>
          </template>
        </el-table-column>
      </template>
    </gridSelectDialog>
    <el-dialog
      title="历次总检"
      :close-on-click-modal="false"
      :append-to-body="true"
      v-dialogDrag
      width="900px"
      class="gridDialog"
      :visible.sync="historyDialogVisible"
    >
      <div v-loading="historyDialogLoading">
        <div>
          <el-form
            size="small"
            ref="inputForm"
            v-loading="loadingForm"
            :class="method === 'view' ? 'readonly' : ''"
            label-width="100px"
            :inline="true"
          >
            <el-row>
              <el-col style="height: 50px" :span="12">
                <el-form-item
                  label="体检编号:"
                  style="width: 100%;"
                >
                  <el-select
                    v-model="curSelectHistoryId"
                    placeholder="请选择"
                    @change="curSelectHistoryChange"
                  >
                    <el-option
                      v-for="item in historyList"
                      :key="item.id"
                      :label="item.id"
                      :value="item.id"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="5">
                <el-form-item label="总检医生:">
                  <span>{{curSelectHistory ? (curSelectHistory.summaryMan &&curSelectHistory.summaryMan.workerName) : '--'}}</span>
                </el-form-item>
              </el-col>
              <el-col style="height: 50px" :span="7">
                <el-form-item label="总检日期:">
                  <span>{{curSelectHistory?curSelectHistory.summaryDate : '--'}}</span>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="体检结论:">
                  <span>{{(curSelectHistory&&curSelectHistory.summarySuggest) || '--'}}</span>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <el-tabs
          v-model="activeName"
          @tab-click="handleClick"
        >
          <el-tab-pane
            label="总检建议"
            name="1"
          >
            <el-card
              class="box-card"
              style="min-height: 300px;"
            >
              <span style="white-space: pre-wrap">{{(curSelectHistory&&curSelectHistory.summarySuggest) || '暂无数据'}}</span>
            </el-card>
          </el-tab-pane>
          <el-tab-pane
            label="科室小结"
            name="2"
          >
            <el-card
              class="box-card"
              style="min-height: 300px;"
            >
              <span style="white-space: pre-wrap">{{(curSelectHistory&&curSelectHistory.deptSummaryResult) || '暂无数据'}}</span>
            </el-card>
          </el-tab-pane>
          <el-tab-pane
            label="诊断记录"
            name="3"
          >
            <el-card
              class="box-card"
              style="min-height: 300px;"
            >
              <vxe-table
                border="full"
                auto-resize
                resizable
                height="auto"
                max-height="500px"
                size="small"
                ref="customerTable"
                show-header-overflow
                show-overflow
                highlight-hover-row
                :menu-config="{}"
                :print-config="{}"
                :import-config="{}"
                :export-config="{}"
                :sort-config="{ remote: true }"
                :data="curSelectHistory?curSelectHistory.diseaseList : []"
                :checkbox-config="{}"
                header-align="center"
                align="center"
                header-cell-class-name="headerCellClassName"
              >
                <vxe-column
                  type="seq"
                  width="60"
                  title="序号"
                ></vxe-column>
                <vxe-column
                  field="diseaseName"
                  title="疾病"
                  min-width="80"
                >
                </vxe-column>
                <vxe-column
                  field="deptName"
                  min-width="180"
                  title="所属门诊"
                >
                </vxe-column>
                <vxe-column
                  field="dispOrder"
                  min-width="180"
                  title="排序"
                >
                </vxe-column>
              </vxe-table>
            </el-card>
          </el-tab-pane>
        </el-tabs>
      </div>

      <span
        slot="footer"
        class="dialog-footer"
      >
        <el-button
          size="small"
          type="primary"
          @click="historyDialogVisible = false"
        >
          确定
        </el-button>
      </span>
    </el-dialog>
    <!--    报告预览-->
    <el-dialog
      title="预览报告"
      :close-on-click-modal="false"
      :append-to-body="true"
      v-dialogDrag
      width="90%"
      class="gridDialog"
      :visible.sync="preViewReportDialog"
    >
      <embed
        :src="pdfurl"
        type="application/pdf"
        width="100%"
        height="700px"
        internalinstanceid="81"
      />
      <span
        slot="footer"
        class="dialog-footer"
      >
        <el-button
          size="small"
          type="primary"
          @click="preViewReportDialog = false"
        >
          确定
        </el-button>
      </span>
    </el-dialog>
    <!--    图片浏览-->
    <el-dialog
      title="图片浏览"
      :close-on-click-modal="false"
      :append-to-body="true"
      v-dialogDrag
      width="45%"
      class="gridDialog"
      :visible.sync="preViewImageDialog"
    >
      <el-image
        v-for="(item, index) in srcList"
        :key="index"
        style="width: 200px; height: 200px;margin: 8px"
        :src="item.reportPath"
        :preview-src-list="srcList.map((item) => {return item.reportPath})"
      >
      </el-image>
      <span
        slot="footer"
        class="dialog-footer"
      >
        <el-button
          size="small"
          type="primary"
          @click="preViewImageDialog = false"
        >
          确定
        </el-button>
      </span>
    </el-dialog>
    <!--    人体信息图-->
    <div
      class="tab_bk2"
      style="position: absolute; left: -1000px;top: 10px;background: #fff;"
      id="hiddenContent"
    >
      <div class="left">
        <div
          class="item"
          v-for="item in getWomanLeft"
        >
          <div style="width: 15px; height: 15px;">
            <img
              v-if="HBParts.zdYangParts.indexOf(item.value) != -1"
              src="./image/zdwarning.jpg"
              width="15px"
              height="15px"
              alt=""
            >
            <img
              v-else-if="HBParts.yangParts.indexOf(item.value) != -1"
              src="./image/warning.jpg"
              width="15px"
              height="15px"
              alt=""
            >
          </div>
          <div><span>{{ item.label }}</span></div>
        </div>
        <div class="item">
          <div></div>
          <div></div>
        </div>
      </div>
      <div class="center-img">
        <img
          v-if="inputForm.archive.sex === '0'"
          src="./image/body_woman.jpg"
          width="214"
          height="274"
          alt=""
        >
        <img
          v-else
          src="./image/body_man.jpg"
          width="214"
          height="274"
          alt=""
        >
      </div>
      <div class="right">
        <div
          class="right-item"
          v-for="item in getWomanRight"
        >
          <div><span>{{item.label}}</span></div>
          <div style="width: 15px; height: 15px;">
            <img
              v-if="HBParts.zdYangParts.indexOf(item.value) != -1"
              src="./image/zdwarning.jpg"
              width="15px"
              height="15px"
              alt=""
            >
            <img
              v-else-if="HBParts.yangParts.indexOf(item.value) != -1"
              src="./image/warning.jpg"
              width="15px"
              height="15px"
              alt=""
            >
          </div>
          <!--          <div><img src="./image/zdwarning.jpg" width="15px" height="15px" alt=""></div>-->
        </div>
        <div
          class="item"
          v-if="inputForm.archive.sex !== '0'"
        >
          <div></div>
          <div></div>
        </div>
        <div
          class="item"
          v-if="inputForm.archive.sex !== '0'"
        >
          <div></div>
          <div></div>
        </div>
      </div>
    </div>
    <!--    新增疾病弹框-->
    <TjDiseaseForm
      ref="TjDiseaseForm"
      @refreshDataList="$refs.selectDisease.refreshList()"
    ></TjDiseaseForm>
    <reportComponent ref="reportComponent"></reportComponent>
      <el-dialog
              title="AI建议"
              :close-on-click-modal="false"
              :append-to-body="true"
              v-dialogDrag
              width="45%"
              class="gridDialog"
              :visible.sync="AISuggestVisable"
      >
          <div style="height: 350px" v-loading="AIloading"
               element-loading-text="思考中">
              <div v-if="!AIloading" style="border: 1px solid #548aff;background: #eef3ff;border-radius: 6px;
    padding: 16px;" >
                  <div class="aiBox" @click.stop="thinkShow = !thinkShow">
                      <div>
                          <span :class="thinkShow ? 'el-icon-arrow-down' : 'el-icon-arrow-right'"></span>
                          <span class="el-icon-s-opportunity" style="color: #eef3ff"></span>
                          <span>已深度思考，用时{{AIcreateTime}}秒</span>
                      </div>
                      <div>
                          <el-button @click.prevent="AIRequest" size="mini" icon="el-icon-refresh" title="重新生成" circle></el-button>
                      </div>
                  </div>
                  <div  v-show="thinkShow" >
<!--                      {{thiskAIcreateSuggestText}}-->
                      <vue-markdown :source="thinkAIcreateSuggestText"></vue-markdown>
                  </div>
              </div>
              <div >
<!--                  {{ AIcreateSuggestText }}-->
<!--                  <vue-markdown :source="AIcreateSuggestText"></vue-markdown>-->

              </div>
          </div>
          <span
                  slot="footer"
                  class="dialog-footer"
          >
        <el-button
                size="small"
                type="primary"
                @click="AISuggestVisable = false"
        >
          确定
        </el-button>
      </span>
      </el-dialog>
    <historyRecord ref="historyRecord" @useHistory="useHistory"></historyRecord>
  </div>
</template>

<script>
import generalInspectionContent from './generalInspectionContent.js'
import { hasPermission } from "@/utils";
export default {
  methods: { hasPermission },
  mixins: [generalInspectionContent]
}
</script>
<!--底部card-->
<style lang="scss" scoped>
.card {
  background: #eef3ff;
  border: 1px solid #548aff;
  border-radius: 6px;
  padding: 16px;
}
.card-left-top-title {
  background-color: #ffffff;
  color: #548aff;
  border-radius: 6px;
  font-size: 14px;
  display: flex;
  align-items: center;
  padding: 4px 6px;
}
.mytable-style ::v-deep .vxe-table .headerCellClassName {
  background-color: #e6f0ff !important;
  color: #868686 !important;
}
</style>
<style lang="scss" scoped>
.btn-style {
  border: none;
}
.close-style {
  width: calc(100% - 90px - 16px);
}
.open-style {
  width: calc(100% - 300px - 16px);
}
.color {
  padding: 16px 16px 0 0;
  transition: all 0.5s ease;
}
.individual-index-content {
  background-color: #fff;
  padding: 16px;
  border-radius: 6px;
  margin-bottom: 16px;
}
.scrollStyle {
  overflow: auto;
  scrollbar-color: #c7d1da;
  scrollbar-width: none;
  /* 更改chrom当前模块滚动条样式 */
  &::-webkit-scrollbar {
    /*滚动条整体样式*/
    width: 4px; /*高宽分别对应横竖滚动条的尺寸*/
    height: 3px;
  }
  &::-webkit-scrollbar-thumb {
    /*滚动条里面小方块*/
    border-radius: 10px;
    -webkit-box-shadow: inset 0 0 4px #c7d1da;
    /* background: #535353; */
  }
  &::-webkit-scrollbar-track {
    /*滚动条里面轨道*/
    /* -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2); */
    border-radius: 4px;
    /* background: #EDEDED; */
  }
}
</style>
// 表单
<style lang="scss" scoped>
.individual-form {
  padding: 16px 0;
}
.individual-form-form {
  width: 100%;
  flex-shrink: 0;
}
</style>
// 按钮
<style lang="scss">
.textarea-style {
  .el-textarea {
    height: 100%;
    textarea {
      height: 100%;
      border: none;
      border-radius: 6px;
    }

    .el-textarea__inner::-webkit-scrollbar {
      /*滚动条整体样式*/
      width: 4px; /*高宽分别对应横竖滚动条的尺寸*/
      height: 3px;
    }

    .el-textarea__inner::-webkit-scrollbar-thumb {
      /*滚动条里面小方块*/
      border-radius: 10px;
      -webkit-box-shadow: inset 0 0 4px #c7d1da;
      /* background: #535353; */
    }

    .el-textarea__inner::-webkit-scrollbar-track {
      /*滚动条里面轨道*/
      /* -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2); */
      border-radius: 4px;
      /* background: #EDEDED; */
    }
  }
}
.status-box {
  font-size: 14px;
  color: #868686;
  .el-radio__label {
    color: #868686;
  }
}
.tab_bk2 {
  display: flex;
  height: 274px;
  .left,
  .right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .item > div:nth-child(2),
  .right-item > div:nth-child(1) {
    line-height: 15px;
  }
  .item,
  .right-item {
    display: flex;
    justify-content: space-between;
    align-content: center;
    div {
      height: 15px;
    }
    span {
      font-size: 10px;
      font-weight: bold;
      vertical-align: middle;
    }
  }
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
.aiBox {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}
.change-show-status{
  position: absolute;
  right: 14px;
  bottom: 24px;
}
.hide-info{
  height: 65px;
  overflow: hidden;
  margin-bottom: 16px;
}
</style>

