<template>
  <div
    :class="[departmentEntrySide ? 'close-style' : 'open-style']"
    class="height-100 color individualIndex-content"
    v-loading="pageLoading"
  >
    <div class="height-100 scrollStyle">
      <!-- 登记---在检中---总检---已完成 -->
<!--      <step :checkStyleIndex="inputForm.step"></step>-->
      <!-- 基本信息 + 操作按钮 -->
      <div class="individual-index-content width-100">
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
          :FJDJ="FJDJ"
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
		<!-- 危害因素关联结论 -->
		<div class="consultation-table margin-top-16 prompt-self card no-margin" style="margin-top: 16px">
		  <div class="flex justify-between">
		    <div class="card-left-top-title">
				<img
				  src="@/views/modules/DepartmentEntry/components/img/summary.png"
				  style="width: 24px;height: 24px;"
				  alt=""
				>
		      <span>危害因素关联结论</span>
		    </div>
		  </div>
		  <div style="height: calc(100% - 42px); margin-top: 10px">
          <el-form
                  :model="inputForm"
                  size="mini"
                  ref="inputForm2"
                  v-loading="loadingForm"
                  class="readonly"
                  label-width="100px"
          >
			<vxe-table border="full" auto-resize resizable height="auto" max-height="500px" size="small"
		      ref="badrsns" show-header-overflow show-overflow highlight-hover-row :menu-config="{}"
		      :print-config="{}" :import-config="{}" :export-config="{}" :sort-config="{ remote: true }"
		      :data="inputForm.badrsns" :checkbox-config="{ reserve: true }"  header-align="center" align="center">
		      <vxe-column type="checkbox" width="45px"></vxe-column>
		      <vxe-column type="seq" width="60" title="序号"></vxe-column>
		      <vxe-column field="hazardName" title="有害因素" min-width="160">
		        <template slot-scope="scope">
		           <el-form-item label-width="0" :rules="[
		             { required: true, message: '有害因素不能为空', trigger: 'blur' }
		           ]" :show-message="false" :prop="`badrsns[${scope.rowIndex}].hazardName`">
		            <el-input v-model="scope.row.hazardName" placeholder="请填写有害因素"></el-input>
		           </el-form-item>
		        </template>
		      </vxe-column>
			  <vxe-column field="examConclusionCode" title="体检结论" min-width="230">
			    <template slot-scope="scope">
              <el-form-item label-width="0" :test="scope.row.examConclusionCode" :index="`badrsns[${scope.rowIndex}].examConclusionCode`" :rules="[
                 { required: true, message: '体检结论不能为空', trigger: 'blur' }
                 ]" :prop="`badrsns[${scope.rowIndex}].examConclusionCode`">
			      <el-select filterable style="width: 100%;" v-model="scope.row.examConclusionCode"
                       @change="ttest(scope)"
                       placeholder="请选择">
			        <el-option v-for="item in $dictUtils.getDictList('MEDICAL_EXAMINATION_CONCLUSION_CODE')" :key="item.id" :label="item.label"
			          :value="item.value"></el-option>
			      </el-select>
              </el-form-item>

          </template>
			  </vxe-column>
			  <vxe-column field="yszybCode" title="疑似职业病" min-width="160">
			    <template slot-scope="scope">
              <el-form-item label-width="0" :rules="[
                 { required: scope.row.examConclusionCode === '12003', message: '疑似职业病不能为空', trigger: 'blur' }
                 ]" :prop="`badrsns[${scope.rowIndex}].yszybCode`">
			      <el-select filterable style="width: 80%;" v-model="scope.row.yszybCode" placeholder="请选择">
			        <el-option v-for="item in $dictUtils.getDictList('SUSPECTED_OCCUPATIONAL_DISEASE')" :key="item.id" :label="item.label"
			          :value="item.value"></el-option>
			      </el-select>
              </el-form-item>

			    </template>
			  </vxe-column>
			  <vxe-column field="zyjjzCode" title="职业禁忌证" min-width="160">
			    <template slot-scope="scope">
              <el-form-item label-width="0" :rules="[
                 { required: scope.row.examConclusionCode === '12004', message: '职业禁忌证不能为空', trigger: 'blur' }
                 ]" :prop="`badrsns[${scope.rowIndex}].zyjjzCode`">
			      <el-select filterable style="width: 80%;" v-model="scope.row.zyjjzCode" placeholder="请选择">
			        <el-option v-for="item in $dictUtils.getDictList('OCCUPATIONAL_CONTRAINDICATION')" :key="item.id" :label="item.label"
			          :value="item.value"></el-option>
			      </el-select>
              </el-form-item>

			    </template>
			  </vxe-column>
		      <vxe-column field="qtjbName" min-width="160" title="其他疾病或异常描述">
		        <template slot-scope="scope">
                 <el-form-item label-width="0" :rules="[
                 { required: scope.row.examConclusionCode === '12005', message: '其他疾病不能为空', trigger: 'blur' }
                 ]" :prop="`badrsns[${scope.rowIndex}].qtjbName`">
		          <el-input v-model="scope.row.qtjbName" placeholder="请填写"></el-input>
                 </el-form-item>
		        </template>
		      </vxe-column>
		    </vxe-table>
          </el-form>
		  </div>
		</div>
          <div class="consultation-table margin-top-16 prompt-self card no-margin" style="margin-top: 16px">
			<div class="flex justify-between">
			  <div class="card-left-top-title">
				  <img
				    src="@/views/modules/DepartmentEntry/components/img/summary.png"
				    style="width: 24px;height: 24px;"
				    alt=""
				  >
				<span color="red">*</span>主检结论
			  </div>
			</div>
            <div style="height: calc(100% - 42px); margin-top: 10px">
			<el-select
			  v-model="inputForm.mhkrst.conState"
			  placeholder="请选择"
			  style="width: 100%"
			>
			  <el-option
			    v-for="item in $dictUtils.getDictList('MEDICAL_EXAMINATION_CONCLUSION_CODE')"
			    :key="item.id"
			    :label="item.label"
			    :value="item.value"
			  >
			  </el-option>
			</el-select> 
			
			
			</div>
          </div>
          <div class="flex width-100  justify-between" style="margin-top: 16px">
            <div style="width: 47%;">
              <div
                class="card card-left-top"
                style="height: 340px"
              >
                <div class="flex justify-between">
                  <div class="card-left-top-title">
                    <img
                      src="@/views/modules/DepartmentEntry/components/img/summary.png"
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
                  >
                  </el-input>
                </div>
              </div>
              <div
                class="card-left-bottom card"
                style="height: 336px;margin-top: 16px"
              >
                <div class="flex justify-between">
                  <div class="card-left-top-title">
                    <img
                      src="@/views/modules/DepartmentEntry/components/img/summary.png"
                      style="width: 24px;height: 24px;"
                      alt=""
                    >
                    <span>总检建议:</span>
                  </div>
                  <div v-if="componentType !== 'zjsh'">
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
                  >
                  </el-input>
                </div>


              </div>
            </div>
            <div
              class="card-right card"
              style="width: 52%;height: 692px;"
            >
              <div class="flex justify-between">
                <div class="card-left-top-title">
                  <img
                    src="@/views/modules/DepartmentEntry/components/img/summary.png"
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
                  height="auto"
                  max-height="500px"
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
                    fixed="right"
                    width="100px"
                    title="操作"
                    v-if="componentType !== 'zjsh'"
                  >
                    <template slot-scope="scope">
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
              @click="editDiseaseList(scope)"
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
              <el-col style="height: 50px" :span="24">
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
    <FJDJDialog ref="FJDJDialog" @refreshDataList="$bus.$emit('REFRESHLIST')"></FJDJDialog>
  </div>
</template>

<script>
import gridSelectDialog from '@/components/gridSelectDialog/index'
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
import step from '@/components/tjStep'
import generalInspection from '@/api/generalInspection/generalInspection.js'
import ExaminationDetails from '@/views/modules/generalInspection/components/deptResuleTable.vue'
import html2canvas from 'html2canvas'
import TjDiseaseForm from '@/views/modules/generalInspection/components/TjDiseaseForm'
import tjDiseaseService from '@/api/diesease/tjDiseaseService'
import reportComponent from '@/components/reportComponent'
import FJDJDialog from './FJDJDialog'
export default {
  components: {
    step,
    gridSelectDialog,
    ExaminationDetails,
    TjDiseaseForm,
    reportComponent,
    FJDJDialog
  },
  props: {
    componentType: String
  },
  data () {
    return {
      urlType: this.$route.query.tj_type,
      unCheckDept: '',
      isEndSummary: '',     // 是否已完成总检  1 已完成
      HBParts: {
        zdYangParts: '',
        yangParts: ''
      },
      tjConclusion: '', // 评估状态
      tjConclusionQt: '',  // 评估其他内容
      pageType: '',
      tableData: [],
      textarea: '',
      radio: '',
      comDeptId: '', // 部门id
      comBatchId: '', // 批次id
      // 个人
      inputForm: {
        discount: '',
        id: '',
        com: {
          name: '' // 单位名称
        },
        comBatch: {
          batchName: '' // 批次
        },
        comGroup: {
          id: '', // 体检分组
          groupName: ''
        },
        archive: {
          realName: '', // 姓名
          idCard: '', // 身份证号
          mobile: '', // 电话号码
          sex: '', // 性别
          birthday: '', // 出生日期
          tjCount: '', // 体检次数
          photo: ''
        },
        age: '', // 年龄
        tjState: '',
        tjType: '',
        isCom: '',
        tjDate: '',
        step: '',
        isEndSummary: '',
        isSummaryApprove: '',
        badrsns: [],
        mhkrst: {
          id: '',
          conState: ''
        }
      },
      deptSummaryResult: '',   // 科室小结
      createSuggestText: '',  // 总检建议
      groupList: [], // 分组数据
      dataList: [],
      loadingForm: false,
      diseaseloadingTable: false,
      // 弹窗相关
      method: '',
      diseaseIds: '',    // 疾病ids
      historyDialogVisible: false,
      activeName: '1',
      historyList: [],
      curSelectHistoryId: '',
      curSelectHistory: {
        summaryMan: {},
        id: '',
        diseaseList: []
      },
      historyDialogLoading: false,
      suggestLoading: false,
      deptSummaryResultLoading: false,
      pageLoading: false,
      preViewReportDialog: false,
      preViewImageDialog: false,
      srcList: [],
      pdfurl: 'https://sxqtyxoa.com/userfiles/共享文档/2021年6月7日培训资料-杭州、南昌/信息化政策文件/陕卫医发〔2019〕87号关于印发陕西省进一步改善医疗服务行动计划重点工作方案的通知.pdf',
      tabName: '1',
      tjStatus: ''
    }
  },
  activated () {
    this.$bus.$on('DEPARTQUERY', (payload = '', type) => {
      this.pageType = type
      if (type === 'generalInspection' || type === 'generalInspectionReview') {
        this.tabName = '1'
        this.selectUser(payload)
      }
    })
  },
  computed: {
    departmentEntrySide: {
      get () {
        return this.$store.state.common.departmentEntrySide
      },
      set (val) {
        this.$store.commit('common/updateDepartmentEntrySide', val)
      }
    },
    getWomanLeft () {
      if (this.inputForm.archive.sex === '0') {
        return this.$dictUtils.getDictList('BODY_PARTS_WOMAN').slice(0, 13)
      } else {
        return this.$dictUtils.getDictList('BODY_PARTS_MAN').slice(0, 13)
      }
    },
    getWomanRight () {
      if (this.inputForm.archive.sex === '0') {
        return this.$dictUtils.getDictList('BODY_PARTS_WOMAN').slice(13)
      } else {
        return this.$dictUtils.getDictList('BODY_PARTS_MAN').slice(13)
      }
    }
  },
  methods: {
    FJDJ () {
      this.$refs.FJDJDialog.init(this.inputForm.id)
    },
    ttest (scope) {
      console.log(scope)
    },
    /**
     * 2025/7/23 17:14
     * 作者：赵小赵先生
     * 报告打印
     **/
    printReport () {
      // 7 职业病报告
      this.$refs.reportComponent.init({
        type: 7,
        recordId: this.inputForm.id,
        title: '预览报告'
      })
    },
    /**
     * 2025/6/23 10:22
     * 作者：赵小赵先生
     * 上移 下移
     **/
    move (row, type) {
      // 找到与当前行的疾病ID相匹配的项的索引
      let index = this.tableData.findIndex(item => item.diseaseId === row.diseaseId)
      const item = this.tableData.splice(index, 1)[0]
      if (type === 'top') {
        this.tableData.splice(index - 1, 0, item)
      } else {
        this.tableData.splice(index + 1, 0, item)
      }
      this.resetSort()
    },
    resetSort () {
      this.tableData.forEach((item, index) => {
        item.sort = index
      })
    },
    /**
     * 2024/4/29 14:02
     * 作者：赵小赵先生
     * 获取base64通篇
     **/
    getBase64Image () {
      const hiddenContent = document.getElementById('hiddenContent')
      html2canvas(hiddenContent).then((canvas) => {
        let imageSrc = canvas.toDataURL('image/png')
        let fileObject = this.base64ToFile(imageSrc, '2404160003.png')
        const data = new FormData()
        data.append('file', fileObject)
        // 然后掉接口存储
        // this.$http({
        //   url: '/file/saveBody',
        //   method: 'post',
        //   data: {
        //     base64ImageString: imageSrc,
        //     recordId: '2404160003'
        //   }
        // })
        // 将file对象上传到服务器tjResult目录下
        this.$http({
          url: '/file/upload?uploadPath=tjResult&bodyImage=钵钵鸡',
          method: 'post',
          headers: { 'Content-Type': 'multipart/form-data' },
          data: data
        })
      })
    },
    /**
     * 2024/4/29 14:01
     * 作者：赵小赵先生
     * 根据base64获取file对象
     **/
    base64ToFile (base64Data, fileName) {
      // 将base64数据分割为头部信息和真正的base64编码
      const arr = base64Data.split(';base64,')
      const contentType = arr[0].split(':')[1]
      const raw = window.atob(arr[1])
      const rawLength = raw.length
      const uInt8Array = new Uint8Array(rawLength)

      // 将base64编码转换为Uint8Array
      for (let i = 0; i < rawLength; ++i) {
        uInt8Array[i] = raw.charCodeAt(i)
      }
      // 创建Blob对象
      const blob = new Blob([uInt8Array], { type: contentType })
      // 使用URL.createObjectURL创建File对象
      const file = new File([blob], fileName, { type: contentType })
      return file
    },
    /**
     * 2024/4/29 14:01
     * 作者：赵小赵先生
     * 获取人员异常信息
     **/
    getHBParts () {
      this.$http({
        url: '/item/itemResult/findIsYangHBParts',
        method: 'get',
        params: {
          recordId: this.inputForm.id
        }
      }).then(({ data }) => {
        this.HBParts.yangParts = data.yangParts || ''
        this.HBParts.zdYangParts = data.zdYangParts || ''
      })
    },
    /**
     * 2024/3/19 10:54
     * 作者：赵小赵先生
     * 预总检
     **/
    yuSave () {
      if (!this.inputForm.id) {
        this.$message.error('请选择人员')
        return
      }
      this.pageLoading = true
      // 调用generalInspection对象的saveZJ方法，传入一个对象作为参数
      generalInspection.saveZybZj({
        tjConclusion: this.tjConclusion === '-1' ? '其他：' + this.tjConclusionQt : this.tjConclusion,
        isEndSummary: '2',
        deptSummaryResult: this.deptSummaryResult, // 科室结果
        summarySuggest: this.createSuggestText, // 总检建议
        id: this.inputForm.id, // 体检编号
        diseaseList: this.tableData.map((item, index) => { // 疾病集合，使用map方法对tableData数组进行遍历
          return {
            id: item.diseaseId, // 疾病ID
            deptId: item.deptId, // 科室ID
            dispOrder: index, // 显示顺序
            diseaseName: item.diseaseName,
            record: {
              id: this.inputForm.id // 体检编号
            }
          }
        }),
        badrsns: this.inputForm.badrsns.map((item) => { // 疾病集合，使用map方法对tableData数组进行遍历
          return {
            recordId: this.inputForm.id, // 体检编号
            badrsnCode: item.badrsnCode, // 有害因素编码
            examConclusionCode: item.examConclusionCode, //  体检结论代码
            yszybCode: item.yszybCode,  //  疑似职业病代码
            zyjjzCode: item.zyjjzCode,  // 职业禁忌证代码
            qtjbName: item.qtjbName, // 其他疾病或异常描述
            otherBadrsn: item.otherBadrsn // 其他危害因素名称
          }
        }),
        mhkrst: {
          recordId: this.inputForm.id, // 体检编号
          conState: this.inputForm.mhkrst.conState // 主检结论
        }
      }).then(({ data }) => { // 调用then方法，处理saveZJ方法返回的Promise对象的结果
        this.$emit('getData')
        this.pageLoading = false
        this.$message.success(data)
      }).catch(() => {
        this.pageLoading = false
      })
    },
    handleTabClick () {
      if (this.tabName === '2') {
        this.$nextTick(() => {
          this.$refs.deptResultRef.initiate()
        })
      }
    },
    previewReport () {
      if (!this.inputForm.id) {
        this.$message.error('请选择人员')
        return
      }
      if (this.isEndSummary === '0') {
        this.$message.error('当前人员未完成总检')
        return
      }
      this.$refs.reportComponent.init({
        type: '7',
        recordId: this.inputForm.id,
        title: '报告预览'

      })
    },
    previewImage () {
      if (!this.inputForm.id) {
        this.$message.error('请选择人员')
        return
      }
      this.$http({
        url: '/workstation/tjItemWorkstationReport/list',
        method: 'get',
        params: {
          'record.id': this.inputForm.id   // '2404190007'
        }
      }).then(({ data }) => {
        if (data.records.length) {
          this.srcList = data.records
          this.preViewImageDialog = true
        } else {
          this.$message.error('暂无图片')
        }
      })
    },
    handleClick () { },
    /**
     * 2024/3/6 14:06
     * 作者：赵小赵先生
     * 总检审核  审核通过或者取消总检
     **/
    ApproveZj (isSummaryApprove) {
      if (!this.inputForm.id) {
        this.$message.error('请选择人员')
        return
      }
      this.pageLoading = true
      // 调用generalInspection对象的ApproveZj方法，传入一个对象作为参数
      generalInspection.ApproveZj({
        tjConclusion: this.tjConclusion === '-1' ? '其他：' + this.tjConclusionQt : this.tjConclusion,
        isSummaryApprove: isSummaryApprove,
        deptSummaryResult: this.deptSummaryResult, // 科室结果
        summarySuggest: this.createSuggestText, // 总检建议
        id: this.inputForm.id, // 体检编号
        diseaseList: this.tableData.map((item, index) => { // 疾病集合，使用map方法对tableData数组进行遍历
          return {
            id: item.diseaseId, // 疾病ID
            deptId: item.deptId, // 科室ID
            dispOrder: index, // 显示顺序
            record: {
              id: this.inputForm.id // 体检编号
            }
          }
        })
      }).then(({ data }) => { // 调用then方法，处理saveZJ方法返回的Promise对象的结果
        this.pageLoading = false
        this.getData(this.inputForm.id)
        this.$message.success(data)
      }).catch(() => {
        this.pageLoading = false
      })
    },
    /**
     * 2024/2/20 11:00
     * 作者：赵小赵先生
     * 历次对比切换
     **/
    curSelectHistoryChange () {
      this.curSelectHistory = this.historyList.find(item => item.id === this.curSelectHistoryId)
    },
    /**
     * 2024/2/19 15:10
     * 作者：赵小赵先生
     * 历次总检
     **/
    historyGeneralInspection () {
      if (!this.inputForm.id) {
        this.$message.error('请选择人员')
        return
      }
      this.historyDialogVisible = true
      this.historyDialogLoading = true
      generalInspection.findZj({
        recordId: this.inputForm.id
      }).then(({ data }) => {
        this.historyDialogLoading = false
        this.historyList = data
        this.curSelectHistory = data[0]
        this.curSelectHistoryId = data[0].id
      })
    },
    /**
     * 2024/2/19 14:35
     * 作者：赵小赵先生
     * 一键总检
     **/
    Onekey () {
      if (!this.inputForm.id) {
        this.$message.error('请选择人员')
        return
      }
      this.createSuggest(() => {
        this.createDisease(() => {
          this.saveZJ()
        })
      })
    },
    /**
     * 2024/2/20 11:39
     * 作者：赵小赵先生
     * 总检保存
     **/
    saveZJ () {
      if (!this.inputForm.id) {
        this.$message.error('请选择人员')
        return
      }
      this.$refs['inputForm2'].validate((valid) => {
        if (valid) {
          if (this.unCheckDept && this.pageType === 'generalInspection') {
            const h = this.$createElement
            this.$msgbox({
              title: '提示',
              message: h('p', null, [
                h('span', null, '当前人员未完成科室录入,未录入科室【'),
                h('strong', null, this.unCheckDept),
                h('span', null, '】')
              ]),
              showCancelButton: true,
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              beforeClose: (action, instance, done) => {
                if (action === 'confirm') {
                  done()
                  this.zjSubmit()
                } else {
                  done()
                }
              }
            })
          } else {
            this.zjSubmit()
          }
        }
      })
    },
    /**
     * 2024/4/10 10:13
     * 作者：赵小赵先生
     * 总检保存请求
     **/
    zjSubmit () {
      this.pageLoading = true
      // 调用generalInspection对象的saveZJ方法，传入一个对象作为参数
      generalInspection.saveZybZj({
        tjConclusion: this.tjConclusion === '-1' ? '其他：' + this.tjConclusionQt : this.tjConclusion,
        isEndSummary: '1',
        deptSummaryResult: this.deptSummaryResult, // 科室结果
        summarySuggest: this.createSuggestText, // 总检建议
        id: this.inputForm.id, // 体检编号
        diseaseList: this.tableData.map((item, index) => { // 疾病集合，使用map方法对tableData数组进行遍历
          return {
            id: item.diseaseId, // 疾病ID
            deptId: item.deptId, // 科室ID
            dispOrder: index, // 显示顺序
            diseaseName: item.diseaseName,
            record: {
              id: this.inputForm.id // 体检编号
            }
          }
        }),
        badrsns: this.inputForm.badrsns.map((item) => { // 疾病集合，使用map方法对tableData数组进行遍历
          return {
            recordId: this.inputForm.id, // 体检编号
            badrsnCode: item.badrsnCode, // 有害因素编码
            examConclusionCode: item.examConclusionCode, //  体检结论代码
            yszybCode: item.yszybCode,  //  疑似职业病代码
            zyjjzCode: item.zyjjzCode,  // 职业禁忌证代码
            qtjbName: item.qtjbName, // 其他疾病或异常描述
            otherBadrsn: item.otherBadrsn  // 其他危害因素名称
          }
        }),
        mhkrst: {
          recordId: this.inputForm.id, // 体检编号
          conState: this.inputForm.mhkrst.conState // 主检结论
        }
      }).then(({ data }) => { // 调用then方法，处理saveZJ方法返回的Promise对象的结果
        this.pageLoading = false
        this.getBase64Image()
        this.getData(this.inputForm.id)
        this.$message.success(data)
        this.$bus.$emit('REFRESHLIST')
        // 调用生成图片的接口
      }).catch(() => {
        this.pageLoading = false
      })
    },
    /**
     * 2024/2/19 10:39
     * 作者：赵小赵先生
     * 暂存
     **/
    storageZj () {
      if (!this.inputForm.id) {
        this.$message.error('请选择人员')
        return
      }
      this.pageLoading = true
      generalInspection.storageZybZj({
        tjConclusion: this.tjConclusion === '-1' ? '其他：' + this.tjConclusionQt : this.tjConclusion,
        deptSummaryResult: this.deptSummaryResult, // 科室结果
        summarySuggest: this.createSuggestText, // 总检建议
        id: this.inputForm.id, // 体检编号
        diseaseList: this.tableData.map((item, index) => { // 疾病集合，使用map方法对tableData数组进行遍历
          return {
            id: item.diseaseId, // 疾病ID
            deptId: item.deptId, // 科室ID
            dispOrder: index, // 显示顺序
            record: {
              id: this.inputForm.id // 体检编号
            }
          }
        }),
        badrsns: this.inputForm.badrsns.map((item) => { // 疾病集合，使用map方法对tableData数组进行遍历
          return {
            recordId: this.inputForm.id, // 体检编号
            badrsnCode: item.badrsnCode, // 有害因素编码
            examConclusionCode: item.examConclusionCode, //  体检结论代码
            yszybCode: item.yszybCode,  //  疑似职业病代码
            zyjjzCode: item.zyjjzCode,  // 职业禁忌证代码
            qtjbName: item.qtjbName, // 其他疾病或异常描述
            otherBadrsn: item.otherBadrsn // 其他危害因素名称
          }
        }),
        mhkrst: {
          recordId: this.inputForm.id, // 体检编号
          conState: this.inputForm.mhkrst.conState // 主检结论
        }
      }).then(({ data }) => { // 调用then方法，处理saveZJ方法返回的Promise对象的结果
        this.$message.success(data)
        this.pageLoading = false
      }).catch(() => {
        this.pageLoading = false
      })
    },
    /**
     * 2024/1/31 11:03
     * 作者：赵小赵先生
     * 删除疾病诊断
     **/
    delDisease (row) {
      // 找到与当前行的疾病ID相匹配的项的索引
      let index = this.tableData.findIndex(item => item.diseaseId === row.diseaseId)
      // 从tableData数组中删除找到的项
      this.tableData.splice(index, 1)
      // 将剩余项的疾病ID组成一个新的数组，并用逗号连接成字符串
      this.diseaseIds = this.tableData.map((item) => {
        return item.diseaseId
      }).join(',')
    },
    /**
     * 2024/1/29 14:54
     * 作者：赵小赵先生
     * 选择疾病
     **/
    addDisease () {
      this.$refs.selectDisease.init()
    },
    /**
     * 2024/4/28 16:35
     * 作者：赵小赵先生
     * 选择疾病弹框新增疾病
     **/
    addDiseaseList () {
      this.$refs.TjDiseaseForm.init()
    },
    /**
     * 2024/4/28 17:48
     * 作者：赵小赵先生
     * 修改疾病列表
     **/
    editDiseaseList ({ row }) {
      this.$refs.TjDiseaseForm.init('edit', row.id)
    },
    /**
     * 2024/4/28 17:48
     * 作者：赵小赵先生
     * 删除疾病列表
     **/
    delDiseaseList ({ row }) {
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        tjDiseaseService.delete(row.id).then(({ data }) => {
          this.$message.success(data)
          this.$refs.selectDisease.refreshList()
          this.loading = false
        })
      })
    },
    /**
     * 2024/1/29 14:52
     * 作者：赵小赵先生
     * 获取选择的疾病
     **/
    getValue (data) {
      data.forEach((item) => {
        // 判断tableData数组中是否存在diseaseId等于当前元素的id的元素
        if (!this.tableData.find(items => items.diseaseId === item.id)) {
          // console.log(item)
          let itemDept = item.deptDTOList && item.deptDTOList[0] && item.deptDTOList[0]
          let lastInex = this.tableData.findLastIndex(items => items.deptId === itemDept.id)
          this.tableData.splice(lastInex + 1, 0, {
            deptId: item.deptDTOList && item.deptDTOList[0] && item.deptDTOList[0].id,
            deptName: item.deptDTOList && item.deptDTOList[0] && item.deptDTOList[0].deptName,
            diseaseId: item.id,
            diseaseName: item.diseaseName,
            dispOrder: item.dispOrder
          })
        }
      })
      // 将tableData数组中的每个元素的diseaseId提取出来，并用逗号连接成字符串
      this.diseaseIds = this.tableData.map((item) => {
        return item.diseaseId
      }).join(',')
    },
    /**
     * 2024/1/25 11:01
     * 作者：赵小赵先生
     * 左侧列表切换人员
     **/
    selectUser (val) {
      this.loadingForm = true
      this.createSuggestText = ''
      this.tableData = []
      // this.$refs.inputForm.resetFields()
      if (val) {
        this.getData(val)
      } else {
        setTimeout(() => {
          this.loadingForm = false
        }, 1000)
      }
    },
    /**
     * 2024/1/19 10:38
     * 作者：赵小赵先生
     * 取消总检
     **/
    cancel () {
      if (!this.inputForm.id) {
        this.$message.error('请选择人员')
        return
      }
      this.pageLoading = true
      generalInspection.cancelZJ({
        recordId: this.inputForm.id
      }).then(({ data }) => {
        this.pageLoading = false
        this.$message.success(data)
      })
    },
    // 请求当前人员信息
    getData (id) {
      departmentEntryService.queryById(id).then(({ data }) => {
        this.inputForm = this.recover(this.lodash.omit(this.inputForm, 'badrsns'), data)
        this.inputForm.badrsns = data.badrsns || []
        console.log(this.inputForm, data, '--------1')
        this.comDeptId = data.comDeptId && data.comDeptId.id ? data.comDeptId.id : ''
        this.comBatch = data.comBatch && data.comBatch.id ? data.comBatch.id : ''
        this.getZybZj()
        this.getHBParts()
        this.loadingForm = false
      }).catch(() => {
        this.loadingForm = false
      })
    },
    /**
     * 2024/8/15 15:57
     * 作者：赵小赵先生
     * 重新生成课时小结
     **/
    refreshDeptSummaryResult () {
      this.deptSummaryResultLoading = true
      generalInspection.refreshDeptSummaryResult({
        recordId: this.inputForm.id
      }).then(({data}) => {
        this.deptSummaryResultLoading = false
        this.deptSummaryResult = data
      })
    },
    /**
     * 2024/1/29 11:43
     * 作者：赵小赵先生
     * 生成科室小结
     **/
    getZybZj () {
      this.deptSummaryResultLoading = false
      generalInspection.getZybZj({
        recordId: this.inputForm.id
      }).then(({ data }) => {
        if (data.unCheckDept && this.pageType === 'generalInspection') {
          this.$alert(`当前人员未完成科室录入,未录入科室：【<strong>${data.unCheckDept}</strong>】`, '提示', {
            dangerouslyUseHTMLString: true,
            confirmButtonText: '确定'
          })
          this.unCheckDept = data.unCheckDept
        }
        this.createSuggestText = data.summarySuggest
        this.deptSummaryResultLoading = false
        this.deptSummaryResult = data.deptSummaryResult
        this.tableData = data.diseaseList
        this.tjStatus = data.tjState
        this.isEndSummary = data.isEndSummary
        this.inputForm = this.recover(this.lodash.omit(this.inputForm, 'badrsns'), data)
        this.inputForm.badrsns = data.badrsns || []
        this.inputForm.badrsns.forEach((item) => {
          item.examConclusionCode = item.examConclusionCode || ''
          item.yszybCode = item.yszybCode || ''
          item.zyjjzCode = item.zyjjzCode || ''
          item.qtjbName = item.qtjbName || ''

        })
        console.log(this.inputForm.badrsns)
        console.log(this.inputForm, data, '======')
        data.tjConclusion = data.tjConclusion || ''
        if (data.tjConclusion.indexOf('其他：') === -1) {
          this.tjConclusion = data.tjConclusion
        } else {
          this.tjConclusion = '-1'
          this.tjConclusionQt = data.tjConclusion.substring(3)
        }
        this.diseaseIds = this.tableData.map((item) => {
          return item.diseaseId
        }).join(',')
      })
    },
    /**
     * 2024/1/25 10:31
     * 作者：赵小赵先生
     * 生成总检建议
     **/
    createSuggest (cb) {
      if (this.inputForm.id) {
        this.suggestLoading = true
        generalInspection.storageZj({
          tjConclusion: this.tjConclusion === '-1' ? '其他：' + this.tjConclusionQt : this.tjConclusion,
          deptSummaryResult: this.deptSummaryResult, // 科室结果
          summarySuggest: this.createSuggestText, // 总检建议
          id: this.inputForm.id, // 体检编号
          diseaseList: this.tableData.map((item, index) => { // 疾病集合，使用map方法对tableData数组进行遍历
            return {
              id: item.diseaseId, // 疾病ID
              deptId: item.deptId, // 科室ID
              dispOrder: index, // 显示顺序
              record: {
                id: this.inputForm.id // 体检编号
              }
            }
          })
        }).then(() => {
          generalInspection.createSuggest({
            recordId: this.inputForm.id
            // this.inputForm.id
          }).then(({ data }) => {
            this.suggestLoading = false
            this.createSuggestText = data
            cb()
          })
        })
      }
    },
    /**
     * 2024/1/25 11:30
     * 作者：赵小赵先生
     * 生成疾病诊断
     **/
    createDisease (cb) {
      if (this.inputForm.id) {
        this.diseaseloadingTable = true
        generalInspection.createDisease({
          recordId: this.inputForm.id
        }).then(({ data }) => {
          this.diseaseloadingTable = false
          this.tableData = data
          this.diseaseIds = this.tableData.map((item) => {
            return item.diseaseId
          }).join(',')
          cb()
        })
      }
    }
  },
  deactivated () {
    // 清除（销毁）bus事件
    this.$bus.$off('DEPARTQUERY')
  }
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
</style>

