<template>
  <div style="--width: 300px" :class="[
    consultationStatus ? 'close-style' : 'open-style'
  ]" class="height-100 transition padding-style">
    <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loadingForm"
      :class="method === 'view' || step != 0 ? 'readonly' : ''" :disabled="method === 'view' || step != 0"
      label-width="110px">
      <div class="consultation-index-content width-100">
        <tjStep :checkStyleIndex="step" />
        <div class="consultation-form">
          <!-- <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loadingForm"
          :class="method === 'view' || step != 0 ? 'readonly' : ''" :disabled="method === 'view' || step != 0"
          label-width="110px"> -->
          <div class="flex">
            <div class="consultation-form-img" @click="getUserPhoto">
              <img v-if="!inputForm.relatedRecord.photo" class="width-100 height-100"
                src="@/assets/img/portrait_default.png" alt="" />
              <img v-else :src="inputForm.relatedRecord.photo" alt="" class="width-100 height-100" />
            </div>
            <el-row class="consultation-form-form" :gutter="15">
              <el-col :span="8">
                <el-form-item prop="relatedRecord.realName" label="姓名" :rules="[
                  {
                    required: true,
                    message: '姓名不能为空',
                    trigger: 'change'
                  }
                ]">
                  <el-input readonly v-model="inputForm.relatedRecord.realName" placeholder="请填写真实姓名"></el-input>
                </el-form-item>
              </el-col>
              <el-col
                  :span="8"
                  class="readonly"
                  v-show="inputForm.relatedRecord.recordId"
              >
                <el-form-item
                    prop="relatedRecord.recordId"
                    label="体检编号"
                >
                  <el-input
                      disabled
                      v-model="inputForm.relatedRecord.recordId"
                      placeholder="请填写体检编号"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="relatedRecord.maritalStatus" label="婚姻状况">
                  <el-select disabled v-model="inputForm.relatedRecord.maritalStatus" placeholder="请选择"
                    style="width: 100%">
                    <el-option v-for="item in $dictUtils.getDictList(
                      'DICT_MARITAL_STATUS'
                    )" :key="item.value" :label="item.label" :value="item.value"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="relatedRecord.sex" label="性别" :rules="[
                  {
                    required: true,
                    message: '性别不能为空',
                    trigger: 'change'
                  }
                ]">
                  <el-select disabled v-model="inputForm.relatedRecord.sex" placeholder="请选择" style="width: 100%">
                    <el-option v-for="item in $dictUtils.getDictList('DICT_SEX')" :key="item.value" :label="item.label"
                               :value="item.value"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8" class="readonly">
                <el-form-item prop="relatedRecord.idCard" label="身份证号" :rules="[
                  {
                    required: true,
                    message: '身份证号不能为空',
                    trigger: 'change'
                  },
                  { validator: validator.isCardId, trigger: 'blur' }
                ]">
                  <el-input disabled v-model="inputForm.relatedRecord.idCard" placeholder="请填写身份证号">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="relatedRecord.age" label="年龄" :rules="[
                  {
                    required: true,
                    message: '年龄不能为空',
                    trigger: 'change'
                  }
                ]">
                  <el-input readonly v-model="inputForm.relatedRecord.age" placeholder="请填写年龄"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="relatedRecord.birthday" label="出生日期" :rules="[
                  {
                    required: true,
                    message: '出生日期不能为空',
                    trigger: 'change'
                  }
                ]">
                  <el-date-picker disabled style="width: 100%;" v-model="inputForm.relatedRecord.birthday" type="date"
                    value-format="yyyy-MM-dd" placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="relatedRecord.indusTypeName" label="行业">
                  <el-input v-model="inputForm.relatedRecord.indusTypeName" disabled placeholder=""></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="relatedRecord.dpt" label="部门">
                  <el-input v-model="inputForm.relatedRecord.dpt" placeholder="请填写地址"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="relatedRecord.workTypeCode" label="工种" :rules="[
                ]">
                  <GridSelect ref="gridSelect"
                              title="选择工种"
                              placeholder="选择工种"
                              labelName='professionName'
                              labelValue='id'
                              :value="inputForm.relatedRecord.workTypeCode"
                              size="medium"
                              :limit='1'
                              @getValue='(val) => inputForm.relatedRecord.workTypeCode = val.id'
                              :columns="[
                      {
                        prop: 'professionName',
                        label: '名称'
                      }, {
                        prop: 'singleCode',
                        label: '拼音码'
                      }
                    ]" :searchs="[
                      {
                        prop: 'professionName',
                        label: '名称'
                      }
                    ]" dataListUrl="/tjprofession/tjProfession/list"
                              queryEntityUrl="/tjprofession/tjProfession/queryById"></GridSelect>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="relatedRecord.wrknum" label="人员工号">
                  <el-input v-model="inputForm.relatedRecord.wrknum" placeholder=""></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
          <el-row class="consultation-form-bottom">
			<el-col :span="10">
        <div style="display: flex">
          <el-form-item prop="relatedRecord.workYears" label="总工龄" :rules="[
			    { required: true, message: '总工龄（年）不能为空', trigger: 'blur' },
			    { validator: validator.isNum, trigger: 'blur' }
			  ]">
            <div class="flex align-center" style="height: 33px;">
              <el-input v-model="inputForm.relatedRecord.workYears" placeholder="请输入总工龄（年）"
                        suffix-icon="el-icon-date">
                <template slot="append">年</template>
              </el-input>
            </div>
          </el-form-item>
          <el-form-item prop="relatedRecord.wrklntmonth" label-width="5px" label="" :rules="[
                { required: true, message: '工龄总月数不能为空', trigger: 'blur' },
                { validator: validator.isNum, trigger: 'blur' }
              ]">
            <div class="flex align-center" style="height: 33px;">
              <el-input v-model="inputForm.relatedRecord.wrklntmonth" placeholder="请输入工龄总月数"
                        suffix-icon="el-icon-date">
                <template slot="append">月</template>
              </el-input>
            </div>
          </el-form-item>
        </div>

			</el-col>  
<!--            <el-col :span="4">-->

<!--            </el-col>-->
			<el-col :span="10">
        <div style="display: flex">
          <el-form-item prop="relatedRecord.jhWorkingYears" label="接害工龄" label-width="150px"  :rules="[
			    { required: true, message: '接害工龄（年）不能为空', trigger: 'blur' },
			    { validator: validator.isNum, trigger: 'blur' }
			  ]">
            <div class="flex align-center" style="height: 33px;">
              <el-input v-model="inputForm.relatedRecord.jhWorkingYears" placeholder="请输入接害工龄（年）"
                        suffix-icon="el-icon-date">
                <template slot="append">年</template>
              </el-input>
            </div>
          </el-form-item>
          <el-form-item prop="relatedRecord.tchbadrsnmonth" label-width="5px" label="" :rules="[
                { required: true, message: '接害工龄月数不能为空', trigger: 'blur' },
                { validator: validator.isNum, trigger: 'blur' }
              ]">
            <div class="flex align-center" style="height: 33px;">
              <el-input v-model="inputForm.relatedRecord.tchbadrsnmonth" placeholder="请输入工龄总月数"
                        suffix-icon="el-icon-date"><template slot="append">月</template>
              </el-input>
            </div>
          </el-form-item>
        </div>

			</el-col>
            <el-col :span="8">
              <el-form-item prop="relatedRecord.onguardState" label="在岗状态编码">
                <el-select v-model="inputForm.relatedRecord.onguardState" placeholder="请选择" style="width: 100%">
                  <el-option v-for="item in $dictUtils.getDictList('DICT_TJ_ONGUARD')" :key="item.value"
                    :label="item.label" :value="item.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item prop="relatedRecord.harmStartDate" label="接害时间" :rules="[
                { required: true, message: '接害时间不能为空', trigger: 'blur' }
              ]">
                <el-date-picker style="width: 100%;" v-model="inputForm.relatedRecord.harmStartDate" type="date"
                  value-format="yyyy-MM-dd" placeholder="选择接害时间">
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item prop="relatedRecord.jcType" label="监测类型" :rules="[
                { required: true, message: '监测类型不能为空', trigger: 'blur' }
              ]">
                <el-select v-model="inputForm.relatedRecord.jcType" placeholder="请选择" style="width: 100%">
                  <el-option v-for="item in $dictUtils.getDictList('jcType')" :key="item.value" :label="item.label"
                    :value="item.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item prop="relatedRecord.ifRhk" label="是否复检" :rules="[
                { required: true, message: '复检不能为空', trigger: 'blur' }
              ]">
                <el-select v-model="inputForm.relatedRecord.ifRhk" placeholder="请选择" style="width: 100%">
                  <el-option v-for="item in $dictUtils.getDictList(
                    'yes_no'
                  )" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item prop="relatedRecord.lastBhkCode" label-width="200px" label="复检对应上次体检编号">
                <el-input v-model="inputForm.relatedRecord.lastBhkCode" placeholder="(是否复检为“是”时，该项必填)"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <!-- </el-form> -->
        </div>
        <div class="consultation-content-btns flex justify-end">
          <div v-show="step == 0">
            <el-button class="btn-style" v-noMoreClick type="primary" size="small" v-if="method != 'view'"
              style="background: #548AFF; border-color: #1ed49d" @click="doSubmit()">保存问诊室信息
            </el-button>
          </div>
        </div>
      </div>
      <!-- 职业史 -->
      <div class="consultation-table prompt-self card no-margin" style="height: 500px;">
        <div class="flex justify-between">
          <div class="card-left-top-title">
            <img src="../../DepartmentEntry/components/img/summary.png" style="width: 24px;height: 24px;" alt="">
            <span>职业史</span>
          </div>
          <div>
            <el-button class="btn-style" type="primary" size="small" style="background: #1890FF;"
              @click="addRow('zybEmhistorys')">增行</el-button>
            <el-button class="btn-style" type="primary" size="small" style="background: #FF7F61;"
              @click="delRow('zybEmhistorys')">删行</el-button>
          </div>
        </div>
        <div style="height: calc(100% - 42px); margin-top: 10px">
          <vxe-table border="full" auto-resize resizable height="auto" size="small" ref="zybEmhistorys" show-overflow
            highlight-hover-row :menu-config="{}" :print-config="{}" :import-config="{}" :export-config="{}"
            :sort-config="{ remote: true }" :data="inputForm.zybEmhistorys" :checkbox-config="{ reserve: true }"
            header-align="center" align="center">
            <vxe-column fixed="left" type="checkbox" width="45"></vxe-column>
            <vxe-column fixed="left" type="seq" width="40" title="#"></vxe-column>
            <vxe-column field="stastpDate" title="起止时间" width="240">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '起止时间不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].stastpDate'">
                  <el-date-picker start-placeholder="开始时间" end-placeholder="开始时间" style="width: 100%;"
                    value-format="yyyy.MM" v-model="scope.row.stastpDate" type="monthrange" placeholder="起止时间">
                  </el-date-picker>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="startDate" width="160" title="开始日期">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '开始日期不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].startDate'">
                  <el-date-picker style="width: 100%;" value-format="yyyy-MM-dd" v-model="scope.row.startDate"
                    type="date" placeholder="开始时间">
                  </el-date-picker>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="stopDate" width="160" title="结束日期">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '结束日期不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].stopDate'">
                  <el-date-picker style="width: 100%;" value-format="yyyy-MM-dd" v-model="scope.row.stopDate"
                    type="date" placeholder="结束时间">
                  </el-date-picker>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="unitName" min-width="120" title="工作单位">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '工作单位不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].unitName'">
                  <el-input v-model="scope.row.unitName" placeholder="请输入"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="department" min-width="120" title="车间部门">
              <template slot-scope="scope">
                <el-form-item label-width="0" :show-message="false"
                  :prop="'zybEmhistorys[' + scope.$rowIndex + '].department'">
                  <el-input v-model="scope.row.department" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="workType" min-width="200" title="工种">
              <template slot-scope="scope">
                <el-form-item label-width="0" :show-message="false"
                              :prop="'zybEmhistorys[' + scope.$rowIndex + '].workType'">
                  <GridSelect ref="gridSelect"
                              title="选择工种"
                              placeholder="选择工种"
                              labelName='professionName'
                              labelValue='id'
                              :value="scope.row.workType"
                              size="medium"
                              :limit='1'
                              @getValue='(val) => scope.row.workType = val.id'
                              :columns="[
                      {
                        prop: 'professionName',
                        label: '名称'
                      }, {
                        prop: 'singleCode',
                        label: '拼音码'
                      }
                    ]" :searchs="[
                      {
                        prop: 'professionName',
                        label: '名称'
                      }
                    ]" dataListUrl="/tjprofession/tjProfession/list"
                              queryEntityUrl="/tjprofession/tjProfession/queryById"></GridSelect>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="hisType" min-width="100" title="类型">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '类型不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].hisType'">
                  <el-select v-model="scope.row.hisType" placeholder="请选择" style="width: 100%">
                    <el-option v-for="item in $dictUtils.getDictList('hisType')" :key="item.value" :label="item.label"
                      :value="item.value"></el-option>
                  </el-select>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="prfraysrt" min-width="120" title="接触有害因素">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '起止时间不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].prfraysrt'">
                  <el-input v-model="scope.row.prfraysrt" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="prfwrklod" min-width="120" title="(放射)每日工作时数或工作量">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: scope.row.hisType == '1', message: '不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].prfwrklod'">
                  <el-input v-model="scope.row.prfwrklod" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="prfshnvlu" min-width="120" title="(放射)职业史累积受照剂量">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: scope.row.hisType == '1', message: '不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].prfshnvlu'">
                  <el-input v-model="scope.row.prfshnvlu" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="prfexcshn" min-width="120" title="(放射)职业史过量照射史">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: scope.row.hisType == '1', message: '不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].prfexcshn'">
                  <el-input v-model="scope.row.prfexcshn" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="prfraysrt2" min-width="120" title="(放射)职业照射种类">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: scope.row.hisType == '1', message: '不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].prfraysrt2'">
                  <el-input v-model="scope.row.prfraysrt2" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="prfraysrtcods" min-width="120" title="(放射)职业照射种类代码">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: scope.row.hisType == '1', message: '不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].prfraysrtcods'">
                  <el-input v-model="scope.row.prfraysrtcods" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="fsszl" min-width="120" title="(放射)放射线种类">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: scope.row.hisType == '1', message: '不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].fsszl'">
                  <el-input v-model="scope.row.fsszl" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="defendStep" min-width="120" title="(非放射)防护措施">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: scope.row.hisType == '2', message: '不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].defendStep'">
                  <el-input v-model="scope.row.defendStep" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="chkdat" min-width="120" title="检查日期">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '检查日期不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].chkdat'">
                  <el-date-picker style="width: 100%;" value-format="yyyy-MM-dd" v-model="scope.row.chkdat" type="date"
                    placeholder="检查日期">
                  </el-date-picker>-
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="chkdoct" min-width="100" title="检查医生">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '检查医生不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybEmhistorys[' + scope.$rowIndex + '].chkdoct'">
                  <el-input v-model="scope.row.chkdoct" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
          </vxe-table>
        </div>
      </div>
      <!-- 既往史 -->
      <div class="consultation-table margin-top-16 prompt-self card no-margin">
        <div class="flex justify-between">
          <div class="card-left-top-title">
            <img src="../../DepartmentEntry/components/img/summary.png" style="width: 24px;height: 24px;" alt="">
            <span>既往史（包括职业病史）</span>
          </div>
          <div>
            <el-button class="btn-style" type="primary" size="small" style="background: #1890FF;"
              @click="addRow('zybBhkAnamnesis')">增行</el-button>
            <el-button class="btn-style" type="primary" size="small" style="background: #FF7F61;"
              @click="delRow('zybBhkAnamnesis')">删行</el-button>
          </div>
        </div>
        <div style="height: calc(100% - 42px); margin-top: 10px">
          <vxe-table border="full" auto-resize resizable height="auto" max-height="500px" size="small"
            ref="zybBhkAnamnesis" show-header-overflow show-overflow highlight-hover-row :menu-config="{}"
            :print-config="{}" :import-config="{}" :export-config="{}" :sort-config="{ remote: true }"
            :data="inputForm.zybBhkAnamnesis" :checkbox-config="{ reserve: true }" checkbox-selection
            @checkbox-change="handleCheckboxChange" @checkbox-all="handleCheckAll" header-align="center" align="center">
            <vxe-column type="checkbox" width="45px"></vxe-column>
            <vxe-column type="seq" width="60" title="序号"></vxe-column>
            <vxe-column field="hstnam" title="疾病名称" min-width="160">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '疾病名称不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="`zybBhkAnamnesis[${scope.$rowIndex}].hstnam`">
                  <el-input v-model="scope.row.hstnam" placeholder="请填写车间部门"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="hstdat" min-width="200" title="诊断日期">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                ]" :show-message="false" :prop="`zybBhkAnamnesis[${scope.$rowIndex}].hstdat`">
                  <el-date-picker style="width: 100%;" value-format="yyyy-MM-dd" v-model="scope.row.hstdat" type="date"
                    placeholder="诊断日期">
                  </el-date-picker>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="hstunt" min-width="160" title="诊断单位">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                ]" :show-message="false" :prop="`zybBhkAnamnesis[${scope.$rowIndex}].hstunt`">
                  <el-input v-model="scope.row.hstunt" placeholder="请填写"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="hstcruprc" min-width="160" title="治疗过程">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                ]" :show-message="false" :prop="`zybBhkAnamnesis[${scope.$rowIndex}].hstcruprc`">
                  <el-input v-model="scope.row.hstcruprc" placeholder="请输入"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="groupName" min-width="160" title="转归">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                ]" :show-message="false" :prop="`zybBhkAnamnesis[${scope.$rowIndex}].hstlps`">
                  <el-input v-model="scope.row.hstlps" placeholder="请输入"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
          </vxe-table>
        </div>
      </div>
      <!-- 个人史、子女健康、配偶 -->
      <div class="flex justify-between">
        <!-- 个人 -->
        <div ref="person" class="consultation-table margin-top-16 prompt-self card" style="width: 57.6%;">
          <div class="flex justify-between">
            <div class="card-left-top-title">
              <img src="../../DepartmentEntry/components/img/summary.png" style="width: 24px;height: 24px;" alt="">
              <span>个人史</span>
            </div>
          </div>
          <div style="height: calc(100% - 42px);margin-top: 10px" class="textarea-style">
            <el-row :gutter="15" class="no-margin">
              <el-col :span="24">
                <el-form-item class="full-height" label-width="0" :show-message="false" prop="grs">
                  <el-input type="textarea" :rows="4" placeholder="请输入内容" resize="none" v-model="inputForm.grs">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="15" style="width: 100%;margin: 16px 0 0 0;" class="prompt-self">
              <el-col :span="8">
                <el-form-item label-width="80px" label="初潮年龄" prop="mnrage" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.mnrage">
                    <template slot="append">岁</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="80px" label="经期" prop="mns" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.mns">
                    <template slot="append">天</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="80px" label="周期" prop="cyc" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.cyc">
                    <template slot="append">天</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="80px" label="停经年龄" prop="mnlage" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.mnlage">
                    <template slot="append">岁</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="80px" label="是否经期" prop="isxmns">
                  <el-select v-model="inputForm.isxmns" style="width: 100%;" clearable>
                    <el-option v-for="item in $dictUtils.getDictList('yes_no')" :key="item.id" :value="item.value"
                      :label="item.label"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="80px" label="子女个数" prop="chldqty" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.chldqty">
                    <template slot="append">个</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="80px" label="流产" prop="abrqty" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.abrqty">
                    <template slot="append">次</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="80px" label="早产" prop="slnkqty" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.slnkqty">
                    <template slot="append">次</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="80px" label="死产" prop="stlqty" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.stlqty">
                    <template slot="append">次</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label-width="80px" label="畸胎" prop="trsqty" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.trsqty">
                    <template slot="append">次</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label-width="80px" label="结婚日期" prop="mrydat">
                  <el-date-picker v-model="inputForm.mrydat" style="width: 100%;" type="date" value-format="yyyy-MM-dd"
                    placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
        </div>
        <div class="flex flex-direction justify-between margin-top-16" style="width: calc(42.4% - 16px);"
          :style="{ 'height': topHeight + 'px' }">
          <!-- 子女健康 -->
          <div class="consultation-table prompt-self card" style="height: calc(50% - 8px);">
            <div class="flex justify-between">
              <div class="card-left-top-title">
                <img src="../../DepartmentEntry/components/img/summary.png" style="width: 24px;height: 24px;" alt="">
                <span>子女健康情况</span>
              </div>
            </div>
            <div style="height: calc(100% - 42px);margin-top: 10px" class="textarea-style">
              <el-form-item class="full-height" label-width="0" :show-message="false" prop="chldhthcnd">
                <el-input type="textarea" placeholder="请输入内容" resize="none" v-model="inputForm.chldhthcnd">
                </el-input>
              </el-form-item>
            </div>
          </div>
          <!-- 配偶 -->
          <div class="consultation-table prompt-self card" style="height: calc(50% - 8px);;">
            <div class="flex justify-between">
              <div class="card-left-top-title">
                <img src="../../DepartmentEntry/components/img/summary.png" style="width: 24px;height: 24px;" alt="">
                <span>配偶接触放射线情况</span>
              </div>
            </div>
            <div style="height: calc(100% - 42px);margin-top: 10px" class="textarea-style">
              <el-form-item class="full-height" label-width="0" :show-message="false" prop="cplrdtcnd">
                <el-input type="textarea" placeholder="请输入内容" resize="none" v-model="inputForm.cplrdtcnd">
                </el-input>
              </el-form-item>
            </div>
          </div>
        </div>
      </div>
      <!-- 配偶职业、家族史、其它 -->
      <div class="flex justify-between">
        <!-- 个人 -->
        <div ref="job" class="consultation-table margin-top-16 prompt-self card" style="width: 57.6%;">
          <div class="flex justify-between">
            <div class="card-left-top-title">
              <img src="../../DepartmentEntry/components/img/summary.png" style="width: 24px;height: 24px;" alt="">
              <span>配偶职业及健康状况</span>
            </div>
          </div>
          <div style="height: calc(100% - 42px);margin-top: 10px" class="textarea-style">
            <el-row :gutter="15" class="no-margin">
              <el-col :span="24">
                <el-form-item class="full-height" label-width="0" :show-message="false" prop="cplprfhthcnd">
                  <el-input type="textarea" :rows="4" placeholder="请输入内容" resize="none"
                    v-model="inputForm.cplprfhthcnd">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="15" style="width: 100%;margin: 16px 0 0 0;" class="prompt-self">
              <el-col :span="8">
                <el-form-item prop="smksta" label-width="80px" label="吸烟情况" :rules="[
                  { required: true, message: '吸烟情况不能为空', trigger: 'blur' }
                ]">
                  <el-select @change="smokingChange" v-model="inputForm.smksta" style="width: 100%;" clearable>
                    <el-option v-for="item in $dictUtils.getDictList('SMKSTA_CODE')" :key="item.id" :value="item.value"
                      :label="item.label"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="smkdayble" label-width="80px" label="吸烟量" :rules="[
                  { required: true, message: '吸烟量不能为空', trigger: 'blur' }
                ]">
                  <el-input @change="checkSmoke" v-model="inputForm.smkdayble">
                    <template slot="append">支/天</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24" style="height: 50px">
                <el-form-item prop="smkmthqty" label-width="80px" label="烟龄" :rules="[
                  { required: true, message: '烟龄年、月不能为空',validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <div class="flex align-center" style="height: 33px;width: 50%">
                    <el-input v-model="inputForm.smkyerqty">
                      <template slot="append">年</template>
                    </el-input>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <el-input v-model="inputForm.smkmthqty">
                      <template slot="append">月</template>
                    </el-input>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="winsta" label-width="80px" label="饮酒情况">
                  <el-select v-model="inputForm.winsta" style="width: 100%;" clearable>
                    <el-option v-for="item in $dictUtils.getDictList('drinkState')" :key="item.id" :value="item.value"
                               :label="item.label"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="windaymlx" label-width="80px" label="饮酒量" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.windaymlx">
                    <template slot="append">升/天</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="winyerqty" label-width="80px" label="酒龄" :rules="[
                  { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input v-model="inputForm.winyerqty" placeholder="年">
                    <template slot="append">年</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
        </div>
        <div class="flex flex-direction justify-between margin-top-16" style="width: calc(42.4% - 16px);"
          :style="{ 'height': bottomHeight + 'px' }">
          <!-- 子女健康 -->
          <div class="consultation-table prompt-self card" style="height: calc(50% - 8px);">
            <div class="flex justify-between">
              <div class="card-left-top-title">
                <img src="../../DepartmentEntry/components/img/summary.png" style="width: 24px;height: 24px;" alt="">
                <span>家族史</span>
              </div>
            </div>
            <div style="height: calc(100% - 42px);margin-top: 10px" class="textarea-style">
              <el-form-item class="full-height" label-width="0" :show-message="false" prop="jzs">
                <el-input type="textarea" placeholder="请输入内容" resize="none" v-model="inputForm.jzs">
                </el-input>
              </el-form-item>
            </div>
          </div>
          <!-- 配偶 -->
          <div class="consultation-table prompt-self card" style="height: calc(50% - 8px);;">
            <div class="flex justify-between">
              <div class="card-left-top-title">
                <img src="../../DepartmentEntry/components/img/summary.png" style="width: 24px;height: 24px;" alt="">
                <span>其它</span>
              </div>
            </div>
            <div style="height: calc(100% - 42px);margin-top: 10px" class="textarea-style">
              <el-form-item class="full-height" label-width="0" :show-message="false" prop="oth">
                <el-input type="textarea" placeholder="请输入内容" resize="none" v-model="inputForm.oth">
                </el-input>
              </el-form-item>
            </div>
          </div>
        </div>
      </div>
      <!-- 症状 -->
      <div class="consultation-table margin-top-16 prompt-self card no-margin" style="margin-bottom: 16px;">
        <div class="flex justify-between">
          <div class="card-left-top-title">
            <img src="../../DepartmentEntry/components/img/summary.png" style="width: 24px;height: 24px;" alt="">
            <span>既往史（包括职业病史）</span>
          </div>
          <div>
            <!--            <el-button class="btn-style" type="primary" size="small" style="background: #1890FF;"-->
            <!--              @click="addRow('zybSymptoms')">增行</el-button>-->
            <el-button class="btn-style" type="primary" size="small" style="background: #1890FF;"
                       @click="addRowZybSymptoms">增行</el-button>
            <el-button class="btn-style" type="primary" size="small" style="background: #FF7F61;"
                       @click="delRowZybSymptoms()">删行</el-button>
          </div>
        </div>
        <div style="height: calc(100% - 42px); margin-top: 10px">
          <vxe-table border="full" auto-resize resizable height="auto" max-height="500px" size="small" ref="zybSymptoms"
                     show-header-overflow show-overflow highlight-hover-row :menu-config="{}" :print-config="{}"
                     :import-config="{}" :export-config="{}" :sort-config="{ remote: true }" :data="inputForm.zybSymptoms"
                     :checkbox-config="{ reserve: true }" checkbox-selection @checkbox-change="handleCheckboxChange"
                     @checkbox-all="handleCheckAll" header-align="center" align="center">
            <vxe-column type="checkbox" width="45px"></vxe-column>
            <vxe-column type="seq" width="60" title="序号"></vxe-column>
            <vxe-column field="symptomCode" title="症状" min-width="160">
              <template slot-scope="scope">
                {{ $dictUtils.getDictLabel('SYMPTOM_CODE', scope.row.symptomCode, '-') }}
                <!--                <el-form-item label-width="0" :rules="[-->
                <!--                  { required: true, message: '症状不能为空', trigger: 'blur' }-->
                <!--                ]" :show-message="false" :prop="'zybSymptoms[' + scope.$rowIndex + '].symptomCode'">-->
                <!--                  <el-select filterable style="width: 100%;" v-model="scope.row.symptomCode" placeholder="请选择">-->
                <!--                    <el-option v-for="item in $dictUtils.getDictList('SYMPTOM_CODE')" :key="item.id" :label="item.label"-->
                <!--                      :value="item.value"></el-option>-->
                <!--                  </el-select>-->
                <!--                </el-form-item>-->
              </template>
            </vxe-column>
            <vxe-column field="othsym" min-width="160" title="其它症状">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '其它症状不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybSymptoms[' + scope.$rowIndex + '].othsym'">
                  <el-input v-model="scope.row.othsym" placeholder="请输入"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="payType" min-width="120" title="检查日期">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '检查日期不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybSymptoms[' + scope.$rowIndex + '].chkdat'">
                  <el-date-picker style="width: 100%;" value-format="yyyy-MM-dd" v-model="scope.row.chkdat" type="date"
                                  placeholder="检查日期">
                  </el-date-picker>
                </el-form-item>
              </template>
            </vxe-column>
            <vxe-column field="chkdoct" min-width="160" title="检查医生">
              <template slot-scope="scope">
                <el-form-item label-width="0" :rules="[
                  { required: true, message: '检查医生不能为空', trigger: 'blur' }
                ]" :show-message="false" :prop="'zybSymptoms[' + scope.$rowIndex + '].chkdoct'">
                  <el-input v-model="scope.row.chkdoct" placeholder="请输入"></el-input>
                </el-form-item>
              </template>
            </vxe-column>
          </vxe-table>
        </div>
      </div>
      <!-- 照片采集 -->
      <openCamera ref="openCamera" @submit="submit"></openCamera>
    </el-form>
    <customGridSelect
        ref="customGridSelect"
        title="选择症状"
        placeholder="选择症状"
        labelName = 'label'
        labelValue = 'id'
        :value = "symptomsIds"
        size="small"
        @getValue='symptomsGetValue'
        :columns="[
            {
              prop: 'label',
              label: '名称'
            }, {
              prop: 'value',
              label: '编号'
            }
          ]"
        :searchs="[
            {
              prop: 'label',
              label: '名称'
            }
          ]"
        dataListUrl="/sys/dict/dictValue/list?dictTypeId=SYMPTOM_CODE"
        queryEntityUrl="/sys/dict/queryByDictValue"
    ></customGridSelect>
  </div>
</template>

<script>
import tjStep from '@/components/tjStep'
import validate from '@/utils/validate'
import GridSelect from '@/components/gridSelect/index.vue'
import openCamera from '../../IndividualRegistration/components/openCamera'
import customGridSelect from '@/components/gridSelectDialog/index'
import GridSelectZH from "@/components/gridSelectZH/index.vue";
export default {
  components: {
    GridSelectZH,
    customGridSelect,
    tjStep,
    openCamera,
    GridSelect
  },
  data () {
    return {
      symptomsIds: '',
      // 计算容器高度
      topHeight: 0,
      bottomHeight: 0,
      step: '0', // 步骤条进度
      // 个人
      inputForm: {
        id: '',
        grs: '',
        mnrage: '',
        mns: '',
        cyc: '',
        mnlage: '',
        isxmns: '',
        chldqty: '',
        abrqty: '',
        slnkqty: '',
        mrydat: '',
        stlqty: '',
        trsqty: '',
        chldhthcnd: '',
        cplrdtcnd: '',
        cplprfhthcnd: '',
        smksta: '',
        smkdayble: '',
        smkyerqty: '',
        smkmthqty: '',
        winsta: '',
        windaymlx: '',
        winyerqty: '',
        jzs: '',
        oth: '',
        recordId: '',
        // 个人信息
        relatedRecord: {
          id: '',
          photo: '',
          realName: '',  // 姓名
          maritalStatus: '', // 婚姻
          sex: '',  // 性别
          idCard: '', // 身份证
          age: '', // 年龄
          birthday: '', // 生日
          dpt: '', // 部门
          workTypeCode: '', // 工种
          wrknum: '', // 人员工号
          zWorkingYears: '',// 总工龄年数
          workYears: '', // 总工龄年数
		      jhWorkingYears: '',// 接害工龄年数
          wrklntmonth: '', // 总工龄月数
          tchbadrsnmonth: '', // 接害工龄月数
          onguardState: '', // 在岗状态编码
          harmStartDate: '', // 接害时间
          jcType: '', // 监测类型
          ifRhk: '', // 是否复检
          lastBhkCode: '', //上次检查编号
          indusTypeCode: '',
          indusTypeName: '',
          recordId: ''
        },
        // 职业史
        zybEmhistorys: [],
        // 既往史
        zybBhkAnamnesis: [],
        // 个人史
        // zybExmsdata: {
        //   grs: '',
        //   mnrage: '',
        //   mns: '',
        //   cyc: '',
        //   mnlage: '',
        //   isxmns: '',
        //   chldqty: '',
        //   abrqty: '',
        //   slnkqty: '',
        //   mrydat: '',
        //   stlqty: '',
        //   trsqty: '',
        //   chldhthcnd: '',
        //   cplrdtcnd: '',
        //   cplprfhthcnd: '',
        //   smksta: '',
        //   smkdayble: '',
        //   smkyerqty: '',
        //   winsta: '',
        //   windaymlx: '',
        //   winyerqty: '',
        //   jzs: '',
        //   oth: ''
        // },
        // 症状
        zybSymptoms: []
      },
      customFiled: {
        zybEmhistorys: {
          id: '',
          recordId: '',
          stastpDate: '',
          startDate: '',
          stopDate: '',
          unitName: '',
          department: '',
          workType: '',
          hisType: '',
          prfraysrt: '',
          prfwrklod: '',
          prfshnvlu: '',
          prfexcshn: '',
          prfraysrt2: '',
          prfraysrtcods: '',
          fsszl: '',
          defendStep: '',
          chkdat: '',
          chkdoct: ''
        },
        zybBhkAnamnesis: {
          id: '',
          recordId: '',
          hstnam: '',
          hstdat: '',
          hstunt: '',
          hstcruprc: '',
          hstlps: ''
        },
        zybSymptoms: {
          id: '',
          recordId: '',
          symptomCode: '',
          othsym: '',
          chkdat: '',
          chkdoct: ''
        }
      },
      loadingForm: false,
      method: '',
      recordId: ''
    }
  },
  activated () {
    // 清除（销毁）bus事件
    this.$bus.$off('QUERYBYID')
    // 问诊室登记页面监听
    this.$bus.$on('QUERYBYID', (payload = {}) => {
      this.loadingForm = true
      this.method = payload.method
      if (payload.id) {
        // Object.assign(this.$data, this.lodash.omit(this.$options.data(), 'bottomHeight', 'topHeight'))
        this.$refs.inputForm.resetFields()
        this.getData(payload.id)
      } else {
        this.step = '0'
        this.init()
        setTimeout(() => {
          this.loadingForm = false
        }, 100)
      }
    })
  },
  watch: {
    recordId: {
      handler: function (newValue, oldValue) {
        this.inputForm.recordId = newValue
        this.inputForm.relatedRecord.recordId = newValue
      }
    }
  },
  mounted () {
    setTimeout(() => {
      this.$nextTick(() => {
        let person = this.$refs.person.getBoundingClientRect()
        let job = this.$refs.job.getBoundingClientRect()
        this.topHeight = person.height
        this.bottomHeight = job.height
      })
    }, 100);
  },
  computed: {
    consultationStatus: {
      get () {
        return this.$store.state.common.consultationStatus
      },
      set (val) {
        this.$store.commit('common/UPDATE_CONSULTATIONSTATUS', val)
      }
    }
  },
  methods: {
    symptomsGetValue (data) {
      console.log(data)
      let list = data.map((item) => {
        let row = this.inputForm.zybSymptoms ? this.inputForm.zybSymptoms.find(row => row.symptomCode === item.value) : null
        return {
          recordId: this.recordId,
          symptomCode: item.value,
          othsym: row ? row.othsym : '',
          chkdat: row ? row.chkdat : this.moment().format('YYYY-MM-DD'),
          chkdoct: row ? row.chkdoct : this.$store.state.user.name
        }
      })
      this.inputForm.zybSymptoms = list
      this.symptomsIds = list.map(item => item.id).join(',')
      console.log(this.symptomsIds)
    },
    delRowZybSymptoms () {
      let list = this.$refs['zybSymptoms'].getCheckboxRecords()
      if (list.length === 0) {
        return this.$message.warning('至少选择一条信息后，进行删除！')
      } else {
        let ids = list.map(item => item.id)
        let lists = this.inputForm['zybSymptoms'].filter((element) => !ids.includes(element.id))
        this.symptomsIds = list.map(item => item.id).join(',')
        this.inputForm['zybSymptoms'] = lists
      }
    },
    addRowZybSymptoms () {
      this.$refs.customGridSelect.init()
    },
    // 初始化数据
    init () {
      // 初始化表单数据
      // Object.assign(this.$data, this.$options.data())
      this.$refs.inputForm.resetFields()
      if (this.method === 'add') {
      }
    },
    // 获取配置信息
    getOptions () {
      this.$http({
        url: '',
        method: 'get',
        params: {}
      }).then(({ data }) => {
        
      })
    },
    // 采集照片
    getUserPhoto () {
      // this.$refs.openCamera.init()
    },
    // 照片信息采集回调
    submit (img) {
      this.inputForm.archiveDTO.photo = img
    },
    // 身份证输入事件
    getValue (data, index) {
      if (data.length !== 0) {
        this.inputForm.zybEmhistorys[index].workType = data.value
      }
    },
    // 满足身份证格式则计算出生年月和年龄性别Or清空
    changeIdCard (newName) {
      if (validate.isCardId(newName)) {
        this.inputForm.recordDTO.age = this.$utils.getAge(newName, 'idCard')
        this.inputForm.archiveDTO.birthday = this.$utils.getBirthDate(newName)
        this.inputForm.archiveDTO.sex = this.$utils.getGender(newName)
      } else {
        this.inputForm.archiveDTO = this.recover(this.inputForm.archiveDTO, {
          id: '',
          idCard: newName,
          realName: '',
          sex: '',
          birthday: '',
          photo: ''
        })
      }
    },
    // 级联行业选择
    handleChange () {

    },
    // 吸烟情况
    smokingChange (e) {
      if (e === '4') {
        this.inputForm.smkdayble = 0
        this.inputForm.smkyerqty = 0
      }
    },
    checkSmoke () {
      if (this.inputForm.smksta !== '4') {
        if (this.inputForm.smkdayble <= 0) {
          this.$message.error('吸烟数量必须大于0！')
        }
      } else {
        if (this.inputForm.smkdayble !== '0') {
          this.$message.error('吸烟数量必须为0')
          this.inputForm.smkdayble = 0
        }
      }
    },
    checkSmokeMonth () {
      if (this.inputForm.smksta !== '4') {
        if (this.inputForm.smkyerqty <= 0) {
          this.$message.error('吸烟年数必须大于0！')
        }
      } else {
        if (this.inputForm.smkyerqty !== '0') {
          this.$message.error('吸烟年数必须为0')
          this.inputForm.smkmthqty = 0
        }
      }
    },
    // 请求当前人员信息
    getData (id) {
      this.$http({
        url: '/zyb/tjZybExmsdata/queryById',
        method: 'get',
        params: {
          id
        }
      }).then(({ data }) => {
        this.inputForm = this.recover(this.inputForm, data)
        this.inputForm.relatedRecord = this.recover(this.inputForm.relatedRecord, data.tjZybrecord)
        this.recordId = data.tjZybrecord && data.tjZybrecord.record && data.tjZybrecord.record.id
        // this.inputForm.zybEmhistorys&& this.inputForm.zybEmhistorys.forEach((item) => {
        //   let str = []
        //   item.stastpDate.split('-').forEach(item => {
        //     str.push(item.replace(/./g, '-'))
        //   })
        //   item.stastpDate = str
        // })
        // this.step = data.step
        this.loadingForm = false
      }).catch(() => {

      })
    },
    // 数组去重
    removeDuplicates (arr) {
      return [...new Set(arr)]
    },
    // 数组对象根据id去重
    uniqueById (arr, key) {
      const uniqueIds = new Set()
      const repeatedItems = []
      const uniqueItems = []

      for (const item of arr) {
        if (uniqueIds.has(item[key])) {
          if (item.isYjItem === true) {
            repeatedItems.push(item)
          }
        } else {
          uniqueIds.add(item[key])
          if (item.isYjItem === true) {
            repeatedItems.push(item)
          } else {
            uniqueItems.push(item)
          }
        }
      }

      return [...repeatedItems, ...uniqueItems]
    },
    addRow (label) {
      if (!this.inputForm[label]) {
        this.inputForm[label] = []
      }
      this.inputForm[label].push({ ...this.$utils.deepClone(this.customFiled[label]), recordId: this.recordId })
    },
    delRow (label) {
      let list = this.$refs[label].getCheckboxRecords()
      if (list.length === 0) {
        return this.$message.warning('至少选择一条信息后，进行删除！')
      } else {
        let ids = list.map(item => item._X_ROW_KEY)
        let lists = this.inputForm[label].filter((element) => !ids.includes(element._X_ROW_KEY))
        this.inputForm[label] = lists
      }
    },
    // 选中用于删除
    handleCheckboxChange ({ records }) {
    },
    // 全选用于删除
    handleCheckAll ({ records }) {
    },
    // 个人数据保存
    doSubmit () {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loadingForm = true
          let inputForm = this.$utils.deepClone(this.inputForm)
          if (inputForm.zybEmhistorys) {
            inputForm.zybEmhistorys.forEach((item) => {
              let str = []
              console.log(typeof (item.stastpDate))
              if (typeof (item.stastpDate) === 'object') {
                item.stastpDate.forEach(item => {
                  str.push(item.replace(/-/g, '.'))
                })
                item.stastpDate = str.join('-')
              }
            })
          }
          this.$http({
            url: '/zyb/tjZybExmsdata/save',
            method: 'post',
            data: inputForm
          }).then(({ data }) => {
            this.$message.success(data)
            if (this.method === 'add') {
              this.init()
            }
            this.loadingForm = false
          }).catch(() => {
            this.loadingForm = false
          })
        } else {
        }
      })
    }
  },
  beforeDestroy () {
  }
}
</script>


<style lang="scss" scoped>
.close-style {
  width: calc(100% - 90px - 16px);
}

.open-style {
  width: calc(100% - var(--width) - 16px);
}

.padding-style {
  padding: 16px 16px 0 0;
}

.transition {
  transition: all 0.5s ease;
  overflow: auto;

  /* 更改chrom当前模块滚动条样式 */
  &::-webkit-scrollbar {
    /*滚动条整体样式*/
    width: 4px;
    /*高宽分别对应横竖滚动条的尺寸*/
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

.consultation-index-content {
  background-color: #fff;
  padding: 16px;
  padding-bottom: 0px;
  border-radius: 7px;
  overflow: auto;
  scrollbar-color: #c7d1da;
  scrollbar-width: none;

}
</style>

<style lang="scss" scoped>
.consultation-form {
  padding: 0 0 16px;
}

.consultation-form-img {
  width: 160px;
  height: 160px;
  flex-shrink: 0;
  background-color: #fafafa;
  border-radius: 8px;
  cursor: pointer;
}

.consultation-form-form {
  width: calc(100% - 160px);
  flex-shrink: 0;
}

.consultation-form-bottom {
  width: 100%;
  background-color: #f8faff;
  padding: 16px;
  border-radius: 6px;
}
</style>

<style lang="scss">
.consultation-content-btns {
  width: 100%;
  padding: 0 16px;

  .el-button {
    margin: 0 0 10px 10px;
  }
}

.consultation-form-form {

  .el-form-item--mini.el-form-item,
  .el-form-item--small.el-form-item {
    height: 33px !important;
  }

  .resizable-input .el-textarea__inner {
    resize: none;
  }
}
</style>

<style lang="scss" scoped>
.consultation-table {
  background-color: #f8faff;
  border-radius: 8px;
}

.margin-top-16 {
  margin-top: 16px
}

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
</style>

<style lang="scss" scoped>
.consultation-prompt {
  padding: 16px 16px 0;
  color: #868686;
  font-size: 14px;

  & div {
    margin-bottom: 16px;
  }
}

.no-margin {
  ::v-deep .el-form-item--small {
    margin-bottom: 0;
  }
}

.full-height {
  height: 100%;

  ::v-deep .el-form-item__content {
    height: 100% !important;

    .el-textarea {
      height: 100% !important;
    }

    
  }
}
::v-deep .el-input-group__append{
  padding: 0 5px !important;
}
</style>
