// 科室录入-右侧内容
<template>
  <div
    :style="{ '--width': width ? '0' : '300px' }"
    :class="[
      departmentEntrySide ? 'close-style' : 'open-style',
      width ? '' : 'padding-style'
    ]"
    class="height-100 color departmentIndex-content"
  >
    <div class="height-100 scrollStyle">
      <!-- 基本信息 + 操作按钮 -->
      <div class="department-index-content width-100" style="position: relative">
        <el-button @click="isShowInfo = !isShowInfo"
                   size="small"
                   class="change-show-status">{{ isShowInfo ?'收起': '展开' }}<i :class="isShowInfo ? 'el-icon-caret-top': 'el-icon-caret-bottom'"></i></el-button>

<!--        <div class="change-show-status">-->
<!--          展开<span class="el-icon-caret-top"></span>-->
<!--        </div>-->
        <!-- 登记---在检中---总检---已完成 -->
        <step :checkStyleIndex="inputForm.step"></step>
        <!-- 基本信息 -->
        <div class="department-form user-info-box" :class=" isShowInfo ? 'show-info' : 'hide-info'">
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
            <div class="department-form-form" style="display: flex">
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
              <div class="individual-form-form">
                <el-row :gutter="15">
                  <el-col :span="8">
                    <el-form-item prop="archive.realName" label="姓名：">
                      <el-input
                        v-model="inputForm.archive.realName"
                        placeholder="请填写姓名"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item prop="id" label="体检编号：">
                      <el-input
                        v-model="inputForm.id"
                        placeholder="请填写体检编号"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item prop="tjState" label="状态：">
                      <el-select
                        v-model="inputForm.tjState"
                        placeholder="请选择"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in $dictUtils.getDictList(
                            'DICT_TJ_STATE'
                          )"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        >
                        </el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="15">
                  <el-col :span="8">
                    <el-form-item prop="tjType" label="体检类型：">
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
                  <el-col :span="8">
                    <el-form-item prop="isCom" label="体检分类：">
                      <el-select
                        v-model="inputForm.isCom"
                        placeholder="请选择"
                        style="width: 100%"
                      >
                        <el-option
                          label="单位体检"
                          value="1"
                        ></el-option>
                        <el-option
                          label="非单位体检"
                          value="0"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item
                      style="height: 32.8px"
                      prop="tjDate"
                      label="体检日期："
                    >
                      <div class="flex">
                        <el-date-picker
                          style="width: 100%"
                          v-model="inputForm.tjDate"
                          type="date"
                          value-format="yyyy-MM-dd"
                          placeholder="选择日期"
                        >
                        </el-date-picker>
                      </div>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="15">
                  <el-col :span="8">
                    <el-form-item prop="com.name" label="单位名称：">
                      <el-input
                        v-model="inputForm.com.name"
                        placeholder="请填写单位名称"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item prop="comBatch.batchName" label="批次名称：">
                      <el-input
                        v-model="inputForm.comBatch.batchName"
                        placeholder="请填写批次名称"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item prop="comGroup.groupName" label="体检分组：">
                      <el-input
                        v-model="inputForm.comGroup.groupName"
                        placeholder="请填写体检分组"
                      ></el-input>
                      <!-- <el-select
                        v-model="inputForm.comGroup.id"
                        placeholder="请选择"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in groupList"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        >
                        </el-option>
                      </el-select> -->
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="15">
                  <el-col :span="8">
                    <el-form-item prop="archive.tjCount" label="体检次数：">
                      <el-input
                        v-model="inputForm.archive.tjCount"
                        placeholder="请填写体检次数"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item prop="archive.idCard" label="身份证号：">
                      <el-input
                        v-model="inputForm.archive.idCard"
                        placeholder="请填写身份证号"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item prop="archive.mobile" label="电话号码：">
                      <el-input
                        v-model="inputForm.archive.mobile"
                        placeholder="请填写电话号码"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="15">
                  <el-col :span="8">
                    <el-form-item prop="archive.sex" label="性别：">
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
                  <el-col :span="8">
                    <el-form-item
                      style="height: 32.8px"
                      prop="archive.birthday"
                      label="出生日期："
                    >
                      <div class="flex">
                        <el-date-picker
                          style="width: 100%"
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
            </div>
          </el-form>
        </div>
        <!-- 操作按钮 -->
        <div class="department-btns" v-if="!width">
          <el-tooltip
            class="item"
            effect="dark"
            content="只能减自己科室的项目"
            placement="top"
          >
            <el-button
              class="btn-style"
              :disabled="deptList.length <= 0 || isBtnUse"
              type="primary"
              size="small"
              style="background: #ff7f61"
              :style="deptList.length <= 0 || isBtnUse ? 'opacity: 0.2;' : ''"
              @click="additionAndSubtraction('minus')"
              >减项</el-button
            >
          </el-tooltip>
          <!-- <el-tooltip class="item" effect="dark" content="" placement="top"> -->
          <el-button
            class="btn-style"
            :disabled="deptList.length <= 0 || isBtnUse"
            type="primary"
            size="small"
            style="background: #ff7f61"
            :style="deptList.length <= 0 || isBtnUse ? 'opacity: 0.2;' : ''"
            @click="additionAndSubtraction('plus')"
            >加项</el-button
          >
          <!-- </el-tooltip> -->
          <el-tooltip
            class="item"
            effect="dark"
            content="查看各科室结果"
            placement="top"
          >
            <el-button
              class="btn-style"
              :disabled="deptList.length <= 0"
              type="primary"
              size="small"
              style="background: #1ed49d"
              :style="deptList.length <= 0 ? 'opacity: 0.2;' : ''"
              @click="viewResult()"
              >查看结果</el-button
            >
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            content="自动填充没有录入的体检项目为正常值（不含弃检项目）"
            placement="top"
          >
            <el-button
              class="btn-style"
              :disabled="deptList.length <= 0 || isBtnUse"
              type="primary"
              size="small"
              style="background: #3dd0ff"
              :style="deptList.length <= 0 || isBtnUse ? 'opacity: 0.2;' : ''"
              @click="automaticNormal()"
              >自动正常</el-button
            >
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            content="自动加入项目结果为阳性的结果到科室小结"
            placement="top"
          >
            <el-button
              class="btn-style"
              :disabled="deptList.length <= 0 || isBtnUse"
              type="primary"
              size="small"
              style="background: #3dd0ff"
              :style="deptList.length <= 0 || isBtnUse ? 'opacity: 0.2;' : ''"
              @click="automaticSummary()"
              >自动小结</el-button
            >
          </el-tooltip>
          <!-- <el-tooltip class="item" effect="dark" content="" placement="top"> -->
          <el-button
            class="btn-style"
            :disabled="deptList.length <= 0 || isBtnUse"
            type="primary"
            size="small"
            style="background: #3dd0ff"
            :style="deptList.length <= 0 || isBtnUse ? 'opacity: 0.2;' : ''"
            @click="saveData('oneKey')"
            >一键</el-button
          >
          <!-- </el-tooltip> -->
          <el-tooltip
            class="item"
            effect="dark"
            content="对比以往体检人员在本院的体检记录"
            placement="top"
          >
            <el-button
              class="btn-style"
              :disabled="deptList.length <= 0"
              type="primary"
              size="small"
              style="background: #3dd0ff"
              :style="deptList.length <= 0 ? 'opacity: 0.2;' : ''"
              @click="comparisons()"
              >历次对比</el-button
            >
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            content="保存当前操作医生的体检录入信息"
            placement="top"
          >
            <el-button
              class="btn-style"
              :disabled="deptList.length <= 0 || isBtnUse"
              type="primary"
              size="small"
              style="background: #1ed49d"
              :style="deptList.length <= 0 || isBtnUse ? 'opacity: 0.2;' : ''"
              @click="saveData('save')"
              >保存</el-button
            >
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            content="科室压力统计"
            placement="top"
          >
            <el-button
              class="btn-style"
              :disabled="deptList.length <= 0"
              type="primary"
              size="small"
              :style="deptList.length <= 0 ? 'opacity: 0.2;' : ''"
              @click="pressureStatistics()"
              >科室压力统计</el-button
            >
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            content="自动标记所有未录入结果项目为放弃检查"
            placement="top"
          >
            <el-button
              class="btn-style"
              :disabled="deptList.length <= 0 || isBtnUse"
              type="primary"
              size="small"
              style="background: #ff4d4f"
              :style="deptList.length <= 0 || isBtnUse ? 'opacity: 0.2;' : ''"
              @click="deptNoInspect()"
              >全部弃检</el-button
            >
          </el-tooltip>
          <el-button
            class="btn-style"
            :disabled="deptList.length <= 0 || isBtnUse"
            type="primary"
            size="small"
            @click="getLisData"
            >Lis数据同步</el-button
          >
          <el-button
            class="btn-style"
            :disabled="deptList.length <= 0 || isBtnUse"
            type="primary"
            size="small"
            @click="getPacsData"
            >Pacs数据同步</el-button
          >
          <el-button
            class="btn-style"
            v-if="deptList && deptList[activeName] && deptList[activeName].workstationReportDTOList"
            type="primary"
            title="查看当前科室检查检验报告"
            size="small"
            @click="getLISReport"
          >报告查看</el-button>
          <el-button
            class="btn-style"
            v-if="DepartmentEntryConfig && DepartmentEntryConfig.deptIds && deptList && deptList[activeName] && DepartmentEntryConfig.deptIds.includes(deptList[activeName].id)"
            type="primary"
            title="查看当前科室检查报告图片"
            size="small"
            @click="getImgReport"
          >报告图片查看</el-button>
          <el-button
            class="btn-style"
            :disabled="deptList.length <= 0 || isBtnUse"
            type="primary"
            size="small"
            @click="fixAndFillData"
            >数据校准</el-button
          >
        </div>
      </div>
      <!-- 科室-检查项目列表 -->
      <div
        class="department-index-content width-100"
        style="border: 1px solid #548aff"
        v-loading="loadingTable"
      >
        <div class="department-table">
          <div class="dept-tips flex" style="margin: 0 0 12px 0">
            <div class="flex align-center" style="margin-left: 12px">
              <div class="icon-div" style="background-color: #1ed49d"></div>
              <div style="font-size: 12px; color: #1ed49d">已完成</div>
            </div>
            <div class="flex align-center" style="margin-left: 12px">
              <div class="icon-div" style="background-color: #0243ff"></div>
              <div style="font-size: 12px; color: #0243ff">录入中</div>
            </div>
            <div class="flex align-center" style="margin-left: 12px">
              <div
                class="icon-div"
                style="background-color: rgba(0, 0, 0, 0.85)"
              ></div>
              <div style="font-size: 12px; color: rgba(0, 0, 0, 0.85)">
                未录入
              </div>
            </div>
          </div>
          <el-tabs
            v-model="activeName"
            v-if="deptList.length > 0"
            :before-leave="tabLeave"
          >
            <el-tab-pane
              :label="item.deptName"
              :name="index + ''"
              v-for="(item, index) in deptList"
              :key="index"
            >
              <!--deptCheckState:录入状态   0未录入，1录入中，2录入完毕 -->
              <div
                slot="label"
                :style="index === curIndex ? 'border-bottom: 2px solid;' : ''"
                style="height: 30px; line-height: 30px"
                :class="
                  item.deptCheckState === '2'
                    ? 'tab-color2'
                    : item.deptCheckState === '1'
                    ? 'tab-color1'
                    : 'tab-color0'
                "
                @click="changeDept(item.id, item.deptName, index)"
              >
                {{ item.deptName }}
              </div>
              <!-- <div v-if="item.isShow"> -->
              <el-form :disabled="isBtnUse">
                <div v-for="(val, index1) in item.groups" :key="index1">
                  <div
                    class="department-table-prompt prompt-self flex justify-between align-center"
                    v-if="val.view === '1'"
                  >
                    <div class="flex align-center">
                      <div style="margin-right: 10px; line-height: 30px">
                        组合名称：{{ val.groupName }}
                      </div>
                      <div class="flex align-center" style="margin-right: 10px">
                        检查医生：
                        <el-select
                          filterable
                          :filter-method="filterMethod"
                          @change="isSave = 1"
                          size="mini"
                          :disabled="val.modify === '0'"
                          v-model="val.checkMan"
                          style="width: 100px"
                        >
                          <el-option
                            v-for="item in getCurDeptDoctor(item)"
                            :key="item.id"
                            :label="item.workerName"
                            :value="item.id"
                          >
                          </el-option>
                        </el-select>
                      </div>
                      <div class="flex align-center">
                        检查时间：
                        <el-date-picker
                          style="width: 180px"
                          @change="isSave = 1"
                          :clearable="false"
                          :disabled="val.modify === '0'"
                          placeholder="请选择"
                          size="mini"
                          value-format="yyyy-MM-dd HH:mm:ss"
                          v-model="val.checkDate"
                          type="datetime"
                        >
                        </el-date-picker>
                      </div>
                    </div>
                    <div class="flex">
<!--                      <el-button-->
<!--                        v-if="val.devCode"-->
<!--                        class="btn-style" size="small"-->
<!--                                 type="primary"-->
<!--                      @click="getC14DataNew(val)">获取结果-->
<!--                      </el-button>-->
                      <el-button
                        class="btn-style"
                        style="background: #ff4d4f"
                        :style="isBtnUse ? 'opacity: 0.2;' : ''"
                        type="primary"
                        size="small"
                        @click="comProjectNoInspect(index1)"
                        >弃检</el-button
                      >
                    </div>
                  </div>
<!--                  只给最后一项设置高度 其他设置auto可以解决闪烁问题 不知道什么原因 但是这么写可以解决-->
                  <el-table
                    :data="val.itemResultDTOList"
                    border
                    ref="tables"
                    size="mini"
                    width="100%"
                    max-height="500"
                    class="table1"
                    v-if="val.view === '1'"
                  >
                    <el-table-column
                      prop="itemName"
                      label="项目名称"
                      align="center"
                      min-width="16%"
                      show-overflow-tooltip
                    ></el-table-column>
                    <el-table-column
                      prop="attribute"
                      label="检查属性"
                      align="center"
                      min-width="14%"
                    >
                      <template slot-scope="scope">
                        <el-select
                          @change="
                            isYangXing(
                              index1,
                              scope.$index,
                              scope.row.attribute
                            )
                          "
                          size="mini"
                          style="width: 100%"
                          :disabled="val.modify === '0'"
                          v-model="scope.row.attribute"
                          clearable
                          @visible-change="attributeBlur($event, scope.row)"
                          @clear="clearAttribute(scope.row)"
                        >
                          <el-option
                            key="isZdYang"
                            label="重大阳性"
                            value="isZdYang"
                          ></el-option>
                          <el-option
                            key="isPtYang"
                            label="普通阳性"
                            value="isPtYang"
                          ></el-option>
                          <el-option
                            key="isYang"
                            label="阳性"
                            value="isYang"
                          ></el-option>
                          <el-option
                            key="zanGua"
                            label="暂挂"
                            value="zanGua"
                          ></el-option>
                          <el-option
                            key="isYq"
                            label="延期"
                            value="isYq"
                          ></el-option>
                        </el-select>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="dayNum"
                      label="延期天数"
                      align="center"
                      min-width="7%"
                    >
                      <template slot-scope="scope">
                        <el-input
                          @change="isSave = 1"
                          :disabled="val.modify === '0'"
                          placeholder="请输入"
                          size="mini"
                          v-model="scope.row.dayNum"
                        ></el-input>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="tjValue"
                      label="结果"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <div class="width-100 height-100 flex align-center">
                          <div style="width: calc(100% - 44px)">
                            <el-tooltip
                              class="item"
                              :disabled="
                                !scope.row.tjValue && scope.row.tjValue === ''
                              "
                              effect="dark"
                              :content="scope.row.tjValue"
                              placement="top"
                            >
                          <el-autocomplete
                                :test="'autocomplete' + activeName + '-' + index1 + '-' + scope.$index"
                                @keydown.enter.native="handleEnter(index1, scope.$index, scope.row)"
                                class="inline-input"
                                :ref="'autocomplete' + index + '-' + index1 + '-' + scope.$index"
                                :disabled="val.modify === '0'"
                                :popper-append-to-body="true"
                                size="mini"
                                style="width: 100%"
                                :type="scope.row.isLineedit === '0' ? 'text' : 'textarea'"
                                v-model="scope.row.tjValue"
                                :fetch-suggestions="
                                  (querystring, callback) => {
                                    querySearch(
                                      querystring,
                                      callback,
                                      scope.row
                                    );
                                  }
                                "
                                @select="
                                  (item) => {
                                    handleSelect(
                                      item,
                                      index,
                                      index1,
                                      scope.$index
                                    );
                                  }
                                "
                                @change="
                                  isHeightLow(
                                    index1,
                                    scope.$index,
                                    scope.row.tjValue
                                  )
                                "
                                placeholder=""
                              ></el-autocomplete>
                        </el-tooltip>
                          </div>
                          <el-button
                            :disabled="isBtnUse"
                            :style="isBtnUse ? 'opacity: 0.2;' : ''"
                            size="mini"
                            class="template"
                            @click="dealResult(scope.row.id)"
                            >模板</el-button
                          >
                        </div>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="tipsContent"
                      label="提示"
                      align="center"
                      min-width="10%"
                      show-overflow-tooltip
                    >
                      <template slot-scope="scope">
                        <div
                          style="width: 100%; height: 20px"
                          :style="{ background: scope.row.tipsColor }"
                        >
                          {{ scope.row.tipsContent }}
                        </div>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="referenceRange"
                      label="参考范围"
                      align="center"
                      min-width="10%"
                      show-overflow-tooltip
                    ></el-table-column>
                    <el-table-column
                      prop="itemUnit"
                      label="单位"
                      align="center"
                      min-width="10%"
                    >
                      <template slot-scope="scope">
                        {{
                          $dictUtils.getDictLabel(
                            'DICT_ITEM_UNIT',
                            scope.row.itemUnit,
                            '-'
                          )
                        }}
                      </template>
                    </el-table-column>
                    <el-table-column label="图片" align="center" min-width="10%">
                      <template slot-scope="scope">
                        <el-button
                          type="text"
                          :disabled="scope.row.itemIdent==''"
                          size="mini"
                          @click="
                            viewPicture('view', recordId, scope.row.itemIdent, val.groupId)
                          "
                          >查看</el-button
                        >
                        <el-button
                          :disabled="val.modify === '0' || isBtnUse || scope.row.itemIdent==''"
                          type="text"
                          size="mini"
                          @click="
                            viewPicture('edit', recordId, scope.row.itemIdent, val.groupId)
                          "
                          >编辑</el-button
                        >
                      </template>
                    </el-table-column>
                    <el-table-column label="单项弃检" min-width="8%" align="center">
                      <template slot-scope="scope">
                        <el-checkbox
                          v-model="scope.row.qiJian"
                          @change="
                            singleNoInspect(
                              scope.row.qiJian,
                              index1,
                              scope.$index
                            )
                          "
                        ></el-checkbox>
                      </template>
                    </el-table-column>
                    <el-table-column label="操作" min-width="10%" align="center">
                      <template slot-scope="scope">
<!--                        <el-button v-if="scope.row.itemIdent === 'BMI'" type="text" size="small" @click="getC14Data(scope.row)">计算BMI</el-button>-->
                        <el-button v-if="scope.row.devCode" type="text" size="small" @click="getC14Data(scope.row, '', val, index1, scope.$index)">获取结果</el-button>
                        <el-button v-if="scope.row.devCode === 'DAS1000'" type="text" size="small" @click="getC14Data(scope.row,1, '', index1, scope.$index)">动脉硬化数据提交</el-button>
                        <el-button v-if="scope.row.devCode === 'DAS1000'" type="text" size="small" @click="getC14Data(scope.row,2, '', index1, scope.$index)">动脉硬化结果读取</el-button>
<!--                        <el-button v-if="scope.row.devCode === 'BMI'" type="text" size="small" @click="getBMI(scope.row)">动脉硬化结果读取</el-button>-->

                      </template>
                    </el-table-column>

                  </el-table>
                </div>
              </el-form>
              <!-- </div> -->
              <!-- <el-empty v-else description="暂无权限" :image-size="100"></el-empty> -->
            </el-tab-pane>
          </el-tabs>
          <el-empty v-else description="暂无数据" :image-size="100"></el-empty>
        </div>
      </div>
      <!-- 科室小结 -->
      <div
        class="department-index-content width-100"
        style="border: 1px solid #548aff; background: #eef3ff"
        v-if="isShow && deptList.length > 0"
      >
        <div
          class="flex justify-between align-center summary"
          style="margin-bottom: 10px"
        >
          <div class="summary-title flex align-center">
            <img
              src="./img/summary.png"
              style="width: 24px; height: 24px"
              alt=""
            />
            <div>科室小结:</div>
          </div>
          <div class="flex">
            <el-tooltip
              class="item"
              effect="dark"
              content="自动加入项目结果为阳性的结果到科室小结"
              placement="top"
            >
              <el-button
                class="btn-style"
                :disabled="deptList.length <= 0 || isBtnUse"
                type="primary"
                size="small"
                style="background: #3dd0ff"
                :style="deptList.length <= 0 || isBtnUse ? 'opacity: 0.2;' : ''"
                @click="automaticSummary()"
              >自动小结</el-button
              >
            </el-tooltip>
            <el-button
                v-if="generateSummaryButtonShow"
                class="btn-style"
                style="background: #1ed49d"
                type="primary"
                size="small"
                :disabled="isBtnUse"
                :style="isBtnUse ? 'opacity: 0.2;' : ''"
                @click="generateSummary()"
            >生成小结</el-button>
            <el-button
              class="btn-style"
              :disabled="isBtnUse"
              :style="isBtnUse ? 'opacity: 0.2;' : ''"
              style="background: #1ed49d"
              type="primary"
              size="small"
              @click="addTemplate()"
              >新建模板</el-button
            >
            <el-button
              class="btn-style"
              :disabled="isBtnUse"
              :style="isBtnUse ? 'opacity: 0.2;' : ''"
              type="primary"
              size="small"
              @click="handlePackage(dept.id)"
              >使用模板</el-button
            >
            <el-button
              class="btn-style"
              :disabled="deptList.length <= 0 || isBtnUse"
              type="primary"
              size="small"
              style="background: #1ed49d"
              :style="deptList.length <= 0 || isBtnUse ? 'opacity: 0.2;' : ''"
              @click="saveData('save')"
            >保存</el-button
            >
          </div>
        </div>
        <el-input
          @change="changeSum"
          :disabled="isBtnUse"
          type="textarea"
          :rows="6"
          :show-word-limit="true"
          :maxlength="deptList[this.curIndex].isVerifyWordCount == 0 ? 5000 : inputForm.config.deptSummaryWords"
          placeholder="请输入内容"
          v-model="curResult"
        >
        </el-input>
      </div>
    </div>
    <!-- 结果为空提示 -->
    <el-dialog title="提示" :visible.sync="dialogVisible" width="30%">
      <span>项目结果存在空值，确认保存吗？</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="saveDeptAndResult">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 增、删、改、查小结模板 -->
    <DepartmentEntryNewTemplate ref="departmentEntryNewTemplate" />
    <!-- 使用小结模板 -->
    <DepartmentEntryPackage ref="departmentEntryPackage" @getSum="getSum" />
    <!-- 结果模板 -->
    <DepartmentEntryResultMould ref="departmentEntryResultMould" />
    <!-- 选择结果 -->
    <DepartmentEntryChoiceResult
      ref="departmentEntryChoiceResult"
      @getResult="getResult"
    />
    <!-- 查看结果 -->
    <DepartmentEntryViewResult ref="departmentEntryViewResult" />
    <!-- 历次对比 -->
    <DepartmentEntryComparisons ref="departmentEntryComparisons" />
    <!-- 科室压力统计 -->
    <DepartmentEntryPressureStatistics
      ref="departmentEntryPressureStatistics"
    />
    <!-- 减项、加项 -->
    <DepartmentEntryDeduction
      ref="departmentEntryDeduction"
      @getDeptData="getDeptData"
    />
    <!-- 问卷 -->
    <DepartmentEntryQuestion ref="departmentEntryQuestion" />
    <!-- 图片 -->
    <DepartmentEntryPicture ref="departmentEntryPicture" />
    <el-backtop target=".height-100 .scrollStyle" :bottom="100"></el-backtop>
    <el-dialog title="报告查看" :visible.sync="lisReportVisable" width="380px">
      <el-table :data="workstationReportDTOList" border
                size="medium"
                class="table">
        <el-table-column
          label="报告类型" width="70" align="center" prop="itemIdent">
        </el-table-column>
        <el-table-column
          label="检验/检查日期" width="180" align="center" prop="createDate">
        </el-table-column>
        <el-table-column
          label="操作" width="70" align="center">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleViewReport(scope.row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button @click="lisReportVisable = false">关 闭</el-button>
      </span>
    </el-dialog>
    <el-dialog title="报告查看" :visible.sync="pacsReportVisable" width="80%">
      <embed
        v-if="viewReport.isPdf"
        :src="viewReport.reportPath"
        type="application/pdf"
        width="100%"
        height="700px"
        internalinstanceid="81"
      />
      <img v-else :src="viewReport.reportPath" alt="">
      <span slot="footer" class="dialog-footer">
        <el-button @click="pacsReportVisable = false">关 闭</el-button>
      </span>
    </el-dialog>
    <ListSelectDrawer
      ref="ListSelectDrawer"
      @confirm="ZDYXconfirm"
    />
  </div>
</template>

<script>
import DepartmentEntryNewTemplate from './DepartmentEntry-newTemplate'
import DepartmentEntryPressureStatistics from './DepartmentEntry-pressureStatistics'
import DepartmentEntryQuestion from './DepartmentEntry-question'
import DepartmentEntryPackage from './DepartmentEntry-package'
import DepartmentEntryResultMould from './DepartmentEntry-resultMould'
import DepartmentEntryChoiceResult from './DepartmentEntry-choiceResult'
import DepartmentEntryViewResult from './DepartmentEntry-viewResult'
import DepartmentEntryComparisons from './DepartmentEntry-comparisons'
import DepartmentEntryDeduction from './DepartmentEntry-deduction'
import DepartmentEntryPicture from './DepartmentEntry-picture'

// import validate from '@/utils/validate'
import step from '@/components/tjStep'
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
import ListSelectDrawer from './ListSelectDrawer'
export default {
  components: {
    step,
    DepartmentEntryNewTemplate,
    DepartmentEntryQuestion,
    DepartmentEntryPackage,
    DepartmentEntryResultMould,
    DepartmentEntryChoiceResult,
    DepartmentEntryViewResult,
    DepartmentEntryComparisons,
    DepartmentEntryDeduction,
    DepartmentEntryPressureStatistics,
    DepartmentEntryPicture,
    ListSelectDrawer
  },
  props: {
    // 在其他页面打开，页面宽度设置，样式设置
    width: {
      type: Boolean,
      default: false
    },
    // 进度条是否展示
    progress: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
      selectedResult: [],
      drawerVisible: false,
      DepartmentEntryConfig: {},
      viewReport: {
      },
      lisReportVisable: false,
      pacsReportVisable: false,
      textareaItemResultTemplate: [],
      isShowInfo: false,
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
      checkStyle: {
        bgc: '#548AFF',
        color: '#fff'
      },
      fileStyle: {
        bgc: '#ff6767',
        color: '#fff'
      },
      nullStyle: {
        bgc: '#E6E6E6',
        color: '#868686'
      },
      restaurants: [], // 当前项目查询出来的结果数据
      tjValue: '', // 当前项目结果
      comDeptId: '', // 部门id
      comBatchId: '', // 批次id
      recordId: '', // 当前记录id
      isBtnUse: true, // 操作按钮是否可用
      // 个人信息
      inputForm: {
        config: {
          deptSummaryWords: '',
          summaryDeptWords: '',
          summarySuggestWords: ''
        },
        id: '', // 体检编号
        tjState: '', // 体检状态
        step: '', // 当前进度
        tjType: '', // 体检类型
        isCom: '', // 体检分类
        tjDate: '', // 体检日期
        com: {
          name: '' // 单位名称
        },
        comBatch: {
          batchName: '' // 批次
        },
        comGroup: {
          groupName: '' // 体检分组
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
        age: '' // 年龄
      },
      archive: {
        id: '' // 当前档案号
      },
      curIndex: 0, // 当前选中的科室的index
      lastIndex: 0, // 上次选中的科室的index
      originalObject: '', // 修改前的数据
      modifiedObject: '', // 修改前的数据
      isSave: 0, // 当前科室是否修改，0：未修改，1：已修改
      middleIndex: '', // 点击要切换的tab的index
      middleId: '', // 点击要切换的tab的id
      middleName: '', // 点击要切换的tab的name
      groupIndex: 0, // 当前选中的组合项目index
      rowIndex: 0, // 当前选中的组合项目中table的行数
      summarize: '', // 科室小结
      activeName: '0', // 当前科室name
      curResult: '', // 当前科室小结
      isShow: true, // 是否展示当前科室小结
      dept: {
        id: '', // 当前选中的科室的id
        name: ''
      },
      groupList: [], // 分组数据
      doctorList: [], // 医生数据
      deptList: [], // 科室-检查项目列表
      dataList: [],
      resultRule: {
        heightKeyword: '偏高', // 偏高关键字
        isDxDw: '0', // 是否显示单位
        isDxFh: '0', // 关键字连接符
        isDxHang: '0', // 单项与单项之间的连接符
        isDxHc: '0', // 结果是描述还是诊断---描述：只展示结果；诊断：若结果为空，展示正常值
        isXhFu: '0', // 符号[单项序号后跟的符号]
        isDxNameFu: '0', // 符号[单项名称后跟的符号]
        isDxZh: '1',
        isFh: '0', // 符号[组合序号后的符号]
        isHang: '1',
        isNewNum: '0',
        isZh: '1', // 显示组合名称
        lowKeyword: '偏低', // 偏低关键字
        xzIndex: '0', // 序号[单向]
        xzXh: '1' // 选择序号[组合]
      },
      loadingForm: false,
      loadingTable: false,
      // 结果有空值弹出提示框
      dialogVisible: false,
      // 弹窗相关
      visible: false,
      dataRules: {}
    }
  },
  mounted () {
  },
  activated () {
    this.getConfig()
    this.$bus.$on('DEPARTQUERY', (payload = '', type) => {
      if (type === 'kslr') {
        this.loadingForm = true
        this.loadingTable = true
        this.$refs.inputForm.resetFields()
        if (payload) {
          this.recordId = payload
          this.getData(payload)
          this.getDeptData(payload)
          this.getGroupData()
          this.getDoctorData()
        } else {
          // this.$refs.inputForm.resetFields()
          this.deptList = []
          setTimeout(() => {
            this.loadingForm = false
            this.loadingTable = false
          }, 1000)
        }
      }
    })
  },
  computed: {
    workstationReportDTOList () {
      if (this.deptList && this.deptList[this.activeName] && this.deptList[this.activeName].workstationReportDTOList) {
        return this.deptList[this.activeName].workstationReportDTOList
      } else {
        return []
      }
    },
    generateSummaryButtonShow () {
      let isShow = this.deptList[this.activeName].groups.filter(item => item.generateSummary === '1')
      return isShow.length > 0
    },
    departmentEntrySide: {
      get () {
        return this.$store.state.common.departmentEntrySide
      },
      set (val) {
        this.$store.commit('common/updateDepartmentEntrySide', val)
      }
    },
    userInfo: {
      get () {
        return JSON.parse(localStorage.getItem('user')).user
      }
    },
    highlightColor: { // 高提示颜色
      get () {
        return this.$store.state.config.highlightColor
      },
      set (val) {
        this.$store.commit('config/updateUrl', val)
      }
    },
    lowHighlightColor: { // 低提示颜色
      get () {
        return this.$store.state.config.lowHighlightColor
      },
      set (val) {
        this.$store.commit('config/updateUrl', val)
      }
    },
    positiveAlertColor: { // 阳性提示颜色
      get () {
        return this.$store.state.config.positiveAlertColor
      },
      set (val) {
        this.$store.commit('config/updateUrl', val)
      }
    }
  },
  methods: {
    /**
     * 2026/1/6 15:55
     * 作者：赵小赵先生
     * 清空检查属性时 同时清除重大阳性标记
     **/
    clearAttribute (item) {
      this.$http({
        url: '/item/significant/significantAbnormalReturnVisit/deleteByItemId',
        method: 'get',
        params: {
          itemId: item.id,
          groupId: item.itemGroup.id,
          recordId: this.recordId
        }
      })
    },
    /**
     * 2025/12/30 15:53
     * 作者：赵小赵先生
     * 检查属性选择重大阳性时， 弹出标记窗口
     **/
    attributeBlur (e, item) {
      if (!e && item.attribute === 'isZdYang') {
        this.$http({
          url: '/item/significant/significantAbnormalReturnVisit/findSignIds',
          method: 'get',
          params: {
            itemId: item.id,
            itemGroupId: item.itemGroup.id,
            recordId: this.recordId
          }
        }).then(({data}) => {
          this.$refs.ListSelectDrawer.init({
            itemId: item.id,
            groupId: item.itemGroup.id,
            deptId: item.dept.id
          }, data.id)
        })
      }
    },
    ZDYXconfirm (dataList, itemInfo) {
      this.$http({
        url: '/item/significant/significantAbnormalReturnVisit/saveSignificantAbnormalReturnVisit',
        method: 'post',
        data: {
          item: {
            id: itemInfo.itemId
          },
          itemGroup: {
            id: itemInfo.groupId
          },
          dept: {
            id: itemInfo.deptId
          },
          record: {
            id: this.recordId
          },
          visits: dataList.map((item) => {
            return {
              itemSignificantAbnormal: {
                id: item.id
              },
              itemSignificantAbnormalValue: item.symptom,
              record: {
                id: this.recordId
              },
              notify: '',
              followUpDate: '',
              followUpText: '',
              signIds: '',
              signValues: '',
              item: {
                id: itemInfo.itemId
              },
              itemGroup: {
                id: itemInfo.groupId
              },
              dept: {
                id: itemInfo.deptId
              }
            }
          })
        }
      })
    },
    getImgReport () {
      let url = this.DepartmentEntryConfig.imgUrl
      // eslint-disable-next-line no-template-curly-in-string
      url = url.replace('${recordId}', this.recordId)
      window.open(url)
    },
    // 获取科室录入相关配置
    getConfig () {
      this.$http({
        url: '/config/configItem/get',
        method: 'get',
        params: {
          code: 'DepartmentEntryConfig'
        }
      }).then(({data}) => {
        this.DepartmentEntryConfig = data
      })
    },
    getCurDeptDoctor (dept) {
      let userId = JSON.parse(localStorage.getItem('user')).id // 当前登录人员id
      if (userId === '1') {
        return this.doctorList
      }
      return this.doctorList.filter(items => items.dept.id === dept.id || items.deptId1 === dept.id)
    },
    // 获取bmi
    getBMI (row) {
    },
    // 生成结果
    async generateSummary () {
      let isExecuted = false
      let summaryArr = []
      let summaryStr = ''
      let { data: deptRule } = await departmentEntryService.automaticSummary({
        deptId: this.dept.id
      })
      let isNewNum = 0
      for (let i = 0; i < this.deptList[this.activeName].groups.length; i++) {
        let item = this.deptList[this.activeName].groups[i]
        let groupsStr = ''
        // 过滤出阳性 普通阳性 重大阳性
        let yangList = item.itemResultDTOList.filter((items) => {
          return ['isYang', 'isPtYang', 'isZdYang'].includes(items.attribute)
          // items.isYang === '1' || items.isPtYang === '1' || items.isZdYang === '1'
        })
        let groupName = item.groupName
        if (item.itemResultDTOList.filter((items) => items.tjValue).length > 0) {
          groupsStr += groupName + '：'
        }
        if (item.generateSummary === '1') {
          // 提取所有组合项目
          if (item.summaryConfig === '1') {
            if (item.itemResultDTOList.length === 1) {
              groupsStr += item.itemResultDTOList.filter((items) => items.tjValue).map((items) => {
                if (items.tjValue) {
                  return items.tjValue + this.$dictUtils.getDictLabel('DICT_ITEM_UNIT', items.itemUnit, '') + items.tipsContent
                }
              }).join(';')
            } else {
              groupsStr += item.itemResultDTOList.filter((items) => items.tjValue).map((items) => {
                if (items.tjValue) {
                  let tjTipsContent = ''
                  if ((items.itemIdent === 'SSY' || items.itemIdent === 'SZY') && !isExecuted) {
                    isExecuted = true
                    let SZYVal = item.itemResultDTOList.find(items => items.itemIdent === 'SZY').tipsContent
                    let SSYVal = item.itemResultDTOList.find(items => items.itemIdent === 'SSY').tipsContent
                    console.log(SSYVal, SZYVal, '---------')
                    if (Number(SSYVal.substring(0, 1)) > Number(SZYVal.substring(0, 1))) {
                      tjTipsContent = ';' + SSYVal
                    } else {
                      tjTipsContent = ';' + SZYVal
                    }
                  } else {
                    tjTipsContent = items.tipsContent ? (';' + items.tipsContent) : ''
                  }
                  return items.itemName + '：' + items.tjValue + this.$dictUtils.getDictLabel('DICT_ITEM_UNIT', items.itemUnit, '') + ' ' + tjTipsContent
                }
              }).join(';')
            }
            summaryArr.push(groupsStr)
          } else if (item.itemResultDTOList.length === 2) {
            // 只提取异常项
            if (yangList.length > 0) {
              groupsStr += yangList.map((items) => {
                if (items.tjValue) {
                  return items.itemName + '：' + items.tjValue + this.$dictUtils.getDictLabel('DICT_ITEM_UNIT', items.itemUnit, '') + items.tipsContent
                }
              }).join(';')
            } else {
              if (item.itemResultDTOList.filter((items) => items.tjValue).length > 0) {
                groupsStr += '未见明显异常'
              }
            }
            summaryArr.push(groupsStr)
          } else {
            let groupResult = ''
            // 显示组合项目
            if (item.itemResultDTOList.filter(items => items.tjValue).length > 0) {
              if (deptRule.isZh === '1') {
                // 判断组合项目下所有项目体检值是否为空
                groupResult = item.groupName
              }
              // 组合项目后面的符号
              if (deptRule.isZh === '1') {
                groupResult += deptRule.xzFh === '1' ? '、' : '：'
              }
              // 组合项目名称后面是否换行
              if (deptRule.isZh === '1') {
                groupResult += deptRule.isHang === '1' ? '|换行|' : ''
              }
            }

            let itemResult = ''
            item.itemResultDTOList.forEach((items, index) => {
              if (items.tjValue) {
                // 先拼接换行  避免最后一行多出符号 只要itemResult不为空 就拼接
                if (itemResult !== '') {
                  itemResult += deptRule.isDxHang === '0' ? '|换行|' : (deptRule.isDxHang === '1' ? '、' : (deptRule.isDxHang === '2' ? ' ' : ''))
                }
                // 重新生成序号
                if (deptRule.isNewNum === '0') {
                  isNewNum++
                } else {
                  isNewNum = index + 1
                }
                let xh = ''
                if (deptRule.xzIndex === '1') {
                  xh = isNewNum
                } else if (deptRule.xzIndex === '2') {
                  xh = this.chineseNum(isNewNum)
                } else {
                  return ''
                }
                let isXhFu = deptRule.isXhFu === '1' ? '、' : (deptRule.isXhFu === '2' ? '：' : (deptRule.isXhFu === '3' ? ' ' : ''))
                itemResult += xh
                itemResult += isXhFu
                // 显示单项名称
                itemResult += deptRule.isDxZh === '1' ? items.itemName : ''
                // 项目名称后跟的符号isDxNameFu
                itemResult += deptRule.isDxNameFu === '2' ? '：' : (deptRule.isDxNameFu === '3' ? ' ' : '')
                // 拼接值
                itemResult += items.tjValue
                // 显示单位
                itemResult += deptRule.isDxDw === '1' ? this.$dictUtils.getDictLabel('DICT_ITEM_UNIT', items.itemUnit, '') : ''
                // 显示提示
                if (items.tipsContent) {
                  // 提示连接符
                  itemResult += deptRule.isDxFh === '1' ? '：' : (deptRule.isDxNameFu === '2' ? ' ' : '')
                }
                itemResult += items.tipsContent
              }
            })
            groupResult += itemResult
            // groupResult += itemResult
            summaryArr.push(groupResult)
          }
        }
      }
      summaryArr = summaryArr.filter(items => items)
      if (deptRule.isZh === '1') {
        summaryArr = summaryArr.map((items, index) => {
          if (deptRule.xzXh === '1') {
            return (index + 1) + '、' + items
          } else if (deptRule.xzXh === '2') {
            return this.chineseNum(index + 1) + '、' + items
          } else {
            return items
          }
        })
      }
      summaryStr = summaryArr.join('[换行]')
      this.curResult = summaryStr.replace(/\[换行\]/g, '\n').replace(/\|换行\|/g, '\n')
      this.changeSum()
      // this.curResult = this.curResult + '\n' + summaryStr
    },
    // 回车事件
    handleEnter (index1, index, row) {
      if (row.isLineedit !== '0') return
      this.$refs['autocomplete' + this.activeName + '-' + index1 + '-' + index][0].$children[1].showPopper = false
      // this.activeName 当前tab下标  同deptList下标
      // index1 当前组合项目下标
      // index  当前行下标
      // 通过index判断当前行是否位于当前组合项目最后一项
      if (index === this.deptList[this.activeName].groups[index1].itemResultDTOList.length - 1) {
        // 判断是否最后一个组合项目
        if (index1 === this.deptList[this.activeName].groups.length - 1) {
        } else {
          // 切换下一个组合项目的第一个项目
          this.$refs['autocomplete' + this.activeName + '-' + (index1 + 1) + '-' + '0'][0].focus()
        }
      } else {
        this.$refs['autocomplete' + this.activeName + '-' + index1 + '-' + (index + 1)][0].focus()
      }
    },
    /**
     * 2025/6/17 19:31
     * 作者：赵小赵先生
     *
     * 将数字转为中文
     **/
    chineseNum (num) {
      const chineseDigits = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九']
      const units = ['', '十', '百', '千']
      if (num < 10) {
        return chineseDigits[num] // 直接返回个位数的中文表示
      } else if (num === 10) {
        return '十'
      } else if (num < 20) {
        // 处理 11-19 的特殊情况
        return '十' + chineseDigits[num % 10]
      } else {
        // 处理 20 及以上的数字
        const digits = String(num).split('').map(Number)
        let result = ''
        digits.forEach((digit, index) => {
          const unitIndex = digits.length - index - 1
          if (digit !== 0) {
            result += chineseDigits[digit] + units[unitIndex]
          } else if (index < digits.length - 1 && digits[index + 1] !== 0) {
            // 添加零，但避免连续的零或末尾的零
            result += '零'
          }
        })
        return result
      }
    },
    filterMethod (query) {
      if (!query) {
        this.doctorList = this.doctorListCopy
      }
      let str = query.toLocaleUpperCase()
      this.doctorList = this.doctorListCopy.filter((item) => {
        return item.workerName.indexOf(str) !== -1 || item.workerCode.indexOf(str) !== -1
      })
    },
    // getC14DataNew (group) {
    // },
    getC14Data (val, type, item, groupIndex, rowIndex) {
      if (val.devCode === 'BMI') {
        let sg = item.itemResultDTOList.find(item => item.itemName === '身高')
        let tz = item.itemResultDTOList.find(item => item.itemName === '体重')
        this.$http({
          url: '/record/tjDeptEx/bmiCalculator',
          method: 'get',
          params: {
            weight: tz.tjValue,
            height: sg.tjValue
          }
        }).then(({data}) => {
          val.tjValue = data.bmi + ''
          val.tipsContent = data.msg
          if (data.msg !== '体重正常') {
            val.attribute = 'isYang'
            val.tipsColor = this.positiveAlertColor
          }
        })
      } else {
        this.$http({
          url: '/common/message/getData',
          method: 'get',
          params: {
            recordId: this.recordId,
            ident: val.devCode,
            type: type
          }
        }).then(({data}) => {
          if (data.success) {
            val.tjValue = data.data.result
            console.log(this.deptList[this.curIndex].groups[groupIndex])
            this.$set(this.deptList[this.curIndex].groups[groupIndex], 'checkMan', data.data.reporter)
            this.$set(this.deptList[this.curIndex].groups[groupIndex], 'checkDate', data.data.checkTime)
            // console.log(this.curResult.indexOf(data.data.reporter), '---', this.curResult, '----', data.data.reporter)
            if (this.curResult.indexOf(data.data.result) === -1) {
              let itemName = this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].itemName
              this.curResult = this.curResult ? (this.curResult + '\n' + itemName + ':' + data.data.result) : data.data.result
              this.changeSum()
            }
          } else {
            this.$message.error(data.msg)
          }
          // if (data.code === 'success') {
          //   val.tjValue = data.result_value
          // } else {
          //   this.$message.error(data.msg)
          // }
          // val.itemResultDTOList.forEach((item) => {
          //   // item.attribute = data.result.indexOf('阳性') !== -1 ?
          //   item.tjValue = data.result_value
          // })
        })
      }
    },
    getLisData () {
      this.$showMask({
        text: '加载中'
      })
      this.$http({
        url: '/tj/tjRecord/runLis',
        method: 'get',
        params: {
          recordId: this.recordId
        }
      }).then(({ data }) => {
        this.$message.success(data)
        this.$hideMask()
        this.getDeptData()
      }).catch(()=> {
        this.$hideMask()
      })
    },
    getPacsData () {
      this.$showMask({
        text: '加载中'
      })
      this.$http({
        url: '/tj/tjRecord/runPacs',
        method: 'get',
        params: {
          recordId: this.recordId
        }
      }).then(({data}) => {
        this.$hideMask()
        this.$message.success(data)
        this.getDeptData()
      }).catch(() => {
        this.$hideMask()
      })
    },
    fixAndFillData () {
      this.$showMask({
        text: '加载中'
      })
      this.$http({
        url: '/record/tjRecord/fixAndFillData',
        method: 'put',
        params: {
          recordId: this.recordId
        }
      }).then(({data}) => {
        this.$hideMask()
        this.$message.success(data)
        this.getDeptData()
      }).catch(() => {
        this.$hideMask()
      })
    },
    getLISReport () {
      this.lisReportVisable = true
    },
    handleViewReport (row) {
      row.isPdf = row.reportPath && row.reportPath.toLowerCase().endsWith('.pdf')
      this.viewReport = row
      this.pacsReportVisable = true
    },
    // 请求当前人员信息
    getData (id) {
      // this.$refs.inputForm.resetFields()
      departmentEntryService.queryById(id).then(({ data }) => {
        if (data.isPay === '0' || data.isPay === '5') {
          // 未付费不允许体检
          if (this.$store.state.config.isFeePaidAllowedPhysicalExam === '0' && data.isCom === '0') {
            this.$alert('该人员未完成付费，请先缴费', '提示', {
              showClose: false,
              confirmButtonText: '确定',
              callback: action => {
                this.inputForm = this.recover(this.inputForm, data)
                this.archive.id = data.archive.id // 当前档案号
                this.comDeptId = data.comDeptId && data.comDeptId.id ? data.comDeptId.id : ''
                this.comBatch = data.comBatch && data.comBatch.id ? data.comBatch.id : ''
                this.activeName = '0'
                this.curIndex = 0
                this.isBtnUse = true
                this.loadingForm = false
              }
            })
          } else {
            this.inputForm = this.recover(this.inputForm, data)
            this.archive.id = data.archive.id // 当前档案号
            this.comDeptId = data.comDeptId && data.comDeptId.id ? data.comDeptId.id : ''
            this.comBatch = data.comBatch && data.comBatch.id ? data.comBatch.id : ''
            this.activeName = '0'
            this.curIndex = 0
            if (data.isEndSummary === '1') {
              this.isBtnUse = true
            } else {
              this.isBtnUse = false
            }
            this.loadingForm = false
          }
        } else {
          this.inputForm = this.recover(this.inputForm, data)
          this.archive.id = data.archive.id // 当前档案号
          this.comDeptId = data.comDeptId && data.comDeptId.id ? data.comDeptId.id : ''
          this.comBatch = data.comBatch && data.comBatch.id ? data.comBatch.id : ''
          this.activeName = '0'
          this.curIndex = 0
          if (data.isEndSummary === '1') {
            this.isBtnUse = true
          } else {
            this.isBtnUse = false
          }
          this.loadingForm = false
        }
      }).catch(() => {
        this.loadingForm = false
      })
    },
    // 请求当前人员科室-检查项目列表
    getDeptData () {
      let curTime = this.moment().format('YYYY-MM-DD HH:mm:ss') // 获取当前时间
      this.deptList = []
      let userId = JSON.parse(localStorage.getItem('user')).workerId // 当前登录人员id
      let checkManCount = 0 // 是否找到当前登录人员主键
      departmentEntryService.getDeptList(this.recordId).then(({ data }) => {
        if (typeof (data) === 'string') {
          this.$message({
            message: data,
            type: 'warning'
          })
          this.loadingTable = false
        } else {
          let powerList = [] // 有权限的数据
          data.forEach((item) => {
            this.$set(item, 'isShow', true) // 该科室是否有权限
            this.$set(item, 'qiJian', false) // 该科室是否全部弃检
            this.$set(item, 'renounce', false) // 该科室是否全部弃检
            // this.$set(item, 'deptSummary', '') // 科室小结
            if (!item.deptSummary) {
              item.deptSummary = ''
            }
            let count = 0 // 判断是否展示该科室
            item.groups.forEach((val) => {
              // 处理检查时间
              if (!val.checkDate) {
                this.$set(val, 'checkDate', curTime) // 检查时间不存在或检查时间为空，添加检查时间字段并赋值为当前时间
              }
              // 处理检查医生
              if (checkManCount === 0 && val.checkManId === userId) {
                this.id = val.checkMan // 当前登录人员主键
                checkManCount = 1
              }
              this.$set(val, 'qiJian', false) // 该组合项目是否全部弃检
              this.$set(val, 'renounce', false) // 该组合项目是否全部弃检
              if (val.view === '1') {
                count++ // 判断该科室是否有权限
              }
              val.itemResultDTOList.forEach((it) => {
                this.$set(it, 'qiJian', it.qiJian === '1') // 该项目是否弃检
                this.$set(it, 'renounce', it.renounce === '1') // 该项目是否弃检
                if (!it.tjValue) { // 没有'结果', 给他赋值为''， 否则选择模板后不会再页面上展示
                  this.$set(it, 'tjValue', '')
                }
                if (!it.tipsContent) {
                  this.$set(it, 'tipsContent', '') // 提示
                }
                if (!it.tipsColor) {
                  this.$set(it, 'tipsColor', '') // 提示
                }
                // 检查属性数据处理
                this.$set(it, 'attribute', '')
                let obj = { isZdYang: '0', isPtYang: '0', isYang: '0', zanGua: '0', isYq: '0' }
                for (let key in obj) {
                  if (it[key] && it[key] === '1') { // 例：如果it.isZdYang存在并且为1，放入it.attribute，否则it.isZdYang =='0'
                    it.attribute = key
                  } else {
                    it[key] = '0'
                  }
                }
              })
              let groupsCheckMan = val.checkMan ? val.checkMan : (item.defaultDoctor ? item.defaultDoctor : userId) // 默认检查医生
              this.$set(val, 'checkMan', groupsCheckMan)
            })
            if (count === 0) {
              item.isShow = false
            } else {
              powerList.push(item)
            }
          })
          this.deptList = powerList
          console.time('json')
          this.originalObject = JSON.parse(JSON.stringify(this.deptList[this.curIndex]))
          console.timeEnd('json')
          this.dept.id = powerList[this.curIndex].id // 初始化页面赋值
          this.dept.name = powerList[this.curIndex].deptName
          // this.curIndex = 0
          this.curResult = this.deptList[this.curIndex].deptSummary // 当前科室小结
          this.isShow = this.deptList[this.curIndex].isShow // 是否展示科室小结
          this.isSave = 0
          this.loadingTable = false
        }
      }).catch(() => {
        this.loadingTable = false
      })
    },
    // 获取“分组”数据
    getGroupData () {
      this.loadingForm = true
      departmentEntryService.groupList({
        'comDeptId': this.comDeptId,
        'comBatchId': this.comBatchId
      }).then(({ data }) => {
        this.groupList = data.records
        this.loadingForm = false
      })
    },
    // 获取“医生”数据
    getDoctorData () {
      this.loadingForm = true
      departmentEntryService.doctorList({
        size: -1,
        deptId: this.deptId
      }).then(({ data }) => {
        this.doctorListCopy = data.records
        this.doctorList = data.records
        this.loadingForm = false
      })
    },
    // 切换科室 （跳转前的数据用一个中间参数保存 新建小结模板会用到科室id，科室名   获取当前科室小结）
    changeDept (id, name, index) {
      this.middleIndex = index
      this.middleId = id
      this.middleName = name
    },
    // 跳转成功给参数赋值
    changeTab () {
      this.lastIndex = this.curIndex
      this.curIndex = this.middleIndex
      this.dept.id = this.middleId
      this.dept.name = this.middleName
      this.isSave = 0
      this.curResult = this.deptList[this.curIndex].deptSummary
      this.isShow = this.deptList[this.curIndex].isShow
    },
    // 切换标签之前的钩子，判断是否保存当前数据
    async tabLeave () {
      // if (this.width) return
      if (this.width || this.isSave === 0) { // 当前页面未修改
        this.changeTab()
      } else {
        await this.$confirm('是否保存当前科室修改内容？', '提示', {
          confirmButtonText: '保存',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((res) => {
          this.saveData('changeDep') // 保存
          this.changeTab()
          return true
        }).catch(() => {
          this.deptList[this.lastIndex] = this.originalObject
          this.originalObject = JSON.parse(JSON.stringify(this.deptList[this.curIndex]))
          this.changeTab()
          return true
        })
      }
    },
    // 改变阳性状态获取提示颜色
    isYangXing (groupIndex, rowIndex, attribute, tipsContent) {
      this.isSave = 1
      if (attribute.includes('isZdYang')) {
        this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', '#F12020')
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = tipsContent || '重大阳性'
        // this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = '#F12020'
        // this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue = ''
      } else if (attribute.includes('isPtYang')) {
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = tipsContent || '普通阳性'
        // this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = '#F5712A'
        this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', '#F5712A')
        // this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue = ''
      } else if (attribute.includes('isYang')) {
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = tipsContent || '阳性'
        // this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = this.positiveAlertColor
        this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.positiveAlertColor)
        // this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue = ''
      } else if (attribute.includes('zanGua')) {
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = ''
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = ''
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue = '暂挂'
      } else if (attribute.includes('isYq')) {
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = ''
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = ''
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue = '延期检查'
        if (!this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].dayNum) {
          this.$message({
            message: '请填写延期天数',
            type: 'warning'
          })
        }
      } else {
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = ''
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = ''
        // this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue = ''
      }
      if (this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue !== '') {
        if (['isZdYang', 'isPtYang', 'isYang'].includes(attribute)) {
          let { highTipsContent, lowTipsContent } = this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex]
          let tjValue = this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue
          let range = this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].referenceRange
          if (typeof (tjValue * 1) === 'number') {
            if (range && range !== '' && range.includes('~')) {
              let rangeArr = range.split('~')
              let lowRang = rangeArr[0] // 最低值
              let heightRang = rangeArr[1] // 最高值
              if (tjValue * 1 > heightRang) {
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', highTipsContent)
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
              } else if (tjValue * 1 < lowRang) {
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', lowTipsContent)
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.lowHighlightColor)
              } else {
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '')
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', '')
              }
            }
          }
        }
      }
    },
    // 图片
    viewPicture (method, id, ident, groupId) {
      this.$refs.departmentEntryPicture.init(method, id, ident, groupId)
    },
    // 科室小结新建模板
    addTemplate () {
      this.$refs.departmentEntryNewTemplate.init('add', '', this.dept)
    },
    // 科室小结使用模板
    handlePackage (id) {
      this.$refs.departmentEntryPackage.init(id)
    },
    // 获取科室小结模板
    getSum (text) {
      this.deptList[this.curIndex].deptSummary = this.deptList[this.curIndex].deptSummary + text
      this.curResult = this.deptList[this.curIndex].deptSummary
      this.isSave = 1
    },
    // 改变科室小结模板内容时，绑定数据
    changeSum () {
      this.deptList[this.curIndex].deptSummary = this.curResult
      this.isSave = 1
    },
    // 结果模板处理（增删改查）
    dealResult (id) {
      this.$refs.departmentEntryResultMould.init(id)
    },
    // 判断是否在参考范围内
    isHeightLow (groupIndex, rowIndex, tjValue) {
      this.$nextTick(() => {
        this.groupIndex = groupIndex
        this.rowIndex = rowIndex
        this.isSave = 1
        let row = this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex]
        // 判断高血压
        if (row.itemIdent === 'SZY') {
          tjValue = tjValue * 1
          if (typeof tjValue === 'number' && !isNaN(tjValue) && tjValue > 0) {
            // 判断高血压等级
            if (tjValue >= 90 && tjValue <= 99) {
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', 'isYang')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '1级高血压（轻度）')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
            } else if (tjValue >= 100 && tjValue <= 109) {
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', 'isYang')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '2级高血压（中度）')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
            } else if (tjValue >= 110) {
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', 'isYang')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '3级高血压（重度）')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
            } else if (tjValue < 60) {
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', 'isYang')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '血压偏低')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
            } else {
              // 低于90mmHg属于正常范围
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', '')
              this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = ''
              this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = ''
            }
          } else {
            this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', '')
            this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = ''
            this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = ''
          }
        } else if (row.itemIdent === 'SSY') {
          tjValue = tjValue * 1
          if (typeof tjValue === 'number' && !isNaN(tjValue) && tjValue > 0) {
            // 判断高血压等级
            if (tjValue >= 140 && tjValue <= 159) {
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', 'isYang')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '1级高血压（轻度）')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
            } else if (tjValue >= 160 && tjValue <= 179) {
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', 'isYang')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '2级高血压（中度）')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
            } else if (tjValue >= 180) {
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', 'isYang')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '3级高血压（重度）')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
            } else if (tjValue < 90) {
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', 'isYang')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '血压偏低')
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
            } else {
              // 低于90mmHg属于正常范围
              this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', '')
              this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = ''
              this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = ''
            }
          } else {
            this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'attribute', '')
            this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = ''
            this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = ''
          }
        } else {
          let { highTipsContent, lowTipsContent } = this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex]
          let range = this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].referenceRange
          if (!tjValue || tjValue === '') {
            this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = ''
            this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = ''
          } else if (typeof (tjValue * 1) === 'number') {
            if (range && range !== '' && range.includes('~')) {
              let rangeArr = range.split('~')
              let lowRang = rangeArr[0] // 最低值
              let heightRang = rangeArr[1] // 最高值
              if (tjValue * 1 > heightRang) {
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tiValueType', 'H')
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', highTipsContent)
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.highlightColor)
              } else if (tjValue * 1 < lowRang) {
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', lowTipsContent)
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', this.lowHighlightColor)
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tiValueType', 'L')
              } else {
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsContent', '')
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tipsColor', '')
                this.$set(this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex], 'tiValueType', '')
              }
            }
          }
        }
      })
    },
    // 筛选条件
    querySearch (queryString, cb, item) {
      departmentEntryService.resultList({
        itemId: item.id,
        commonUse: '1',
        size: -1
      }).then(({ data }) => {
        cb(data.records.map((items) => {
          return {
            ...items,
            value: items.templateValue
          }
        }))
      })
    },
    // 选择结果
    handleSelect (item, tabIndex, groupIndex, rowIndex) {
      // 判断是否阳性
      let isPositive = item.isPositive && item.isPositive === '1'
      this.deptList[tabIndex].groups[groupIndex].itemResultDTOList[rowIndex].attribute = isPositive ? 'isYang' : ''
      this.deptList[tabIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsColor = isPositive ? this.positiveAlertColor : ''
      this.deptList[tabIndex].groups[groupIndex].itemResultDTOList[rowIndex].tipsContent = isPositive ? item.templateTsValue : ''
      this.deptList[tabIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue = item.value
    },
    // 获取结果模板
    getResult (text) {
      if (text.length > 0) {
        this.deptList[this.curIndex].groups[this.groupIndex].itemResultDTOList[this.rowIndex].tjValue = text
      }
    },
    // 改变检查医生
    changeDoctor (e, groupIndex) {
      this.deptList[this.curIndex].groups[groupIndex].checkMan = e.id
    },
    // 单项弃检
    singleNoInspect (qiJian, groupIndex, rowIndex) {
      this.isSave = 1
      this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].tjValue = qiJian === true ? '弃检' : ''
      this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList[rowIndex].renounce = qiJian
      let noGiveUpCount = 0 // 计算是否有未弃检的
      this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList.map((item, index) => {
        if (!item.qiJian) {
          noGiveUpCount++
        }
      })
      if (noGiveUpCount === 0) { // 该组合项目全部弃检
        this.deptList[this.curIndex].groups[groupIndex].qiJian = true
        this.deptList[this.curIndex].groups[groupIndex].renounce = true
      } else {
        this.deptList[this.curIndex].groups[groupIndex].qiJian = false
        this.deptList[this.curIndex].groups[groupIndex].renounce = false
      }
    },
    // 组合项目弃检
    comProjectNoInspect (groupIndex) {
      this.deptList[this.curIndex].groups[groupIndex].qiJian = !this.deptList[this.curIndex].groups[groupIndex].qiJian
      this.deptList[this.curIndex].groups[groupIndex].renounce = !this.deptList[this.curIndex].groups[groupIndex].renounce
      if (this.deptList[this.curIndex].groups[groupIndex].qiJian) { // 该组合项目全部弃检
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList.forEach((item) => {
          item.qiJian = true
          item.renounce = true
          item.tjValue = '弃检'
        })
      } else { // 全部不弃检
        this.deptList[this.curIndex].groups[groupIndex].itemResultDTOList.forEach((item) => {
          item.qiJian = false
          item.renounce = false
          item.tjValue = ''
        })
      }
    },
    // 全部弃检
    deptNoInspect () {
      this.deptList[this.curIndex].groups.forEach((item) => {
        item.qiJian = true
        item.renounce = true
        item.itemResultDTOList.forEach((val) => {
          val.qiJian = true
          val.renounce = true
          if (val.tjValue === '' || val.tjValue === undefined) {
            val.tjValue = '弃检'
          }
        })
      })
      this.curResult = '1、' + this.dept.name + '：弃检。'
      this.deptList[this.curIndex].deptSummary = this.curResult
    },
    // 历次对比
    comparisons () {
      this.$refs.departmentEntryComparisons.init(this.recordId, this.archive.id)
    },
    // 科室压力统计
    pressureStatistics () {
      this.$refs.departmentEntryPressureStatistics.init()
    },
    // 保存 一键
    saveData (type) {
      let saveList = [] // 当前科室数据
      if (type === 'oneKey') { // 一键：保存所有
        // 处理数据一定要在cb中执行  automaticNormal方法中调用automaticSummary方法  等待结果返回完成 在saveDeptAndResult保存
        this.automaticNormal(() => {
          saveList = JSON.parse(JSON.stringify(this.deptList[this.curIndex])) // 当前科室数据
          saveList.status = '3'
          this.saveList = saveList
          this.saveDeptAndResult()
        })
      } else if (type === 'changeDep') { // 切换科室的保存
        saveList = JSON.parse(JSON.stringify(this.deptList[this.curIndex])) // 当前科室数据
        saveList.status = '2'
        this.saveList = saveList
        this.saveDeptAndResult()
      } else if (type === 'save') { // 保存：只保存当前登录人作为检查医生的数据,删除其他检查医生数据
        saveList = JSON.parse(JSON.stringify(this.deptList[this.curIndex])) // 当前科室数据
        saveList.status = '1'
        let count = 0
        saveList.groups.forEach((val, int) => {
          // if (val.checkMan !== this.id) {
          //   saveList.groups.splice(int, 1) // 只保存当前登录人作为检查医生的数据,删除其他检查医生数据
          // }
          val.itemResultDTOList.forEach((itm) => {
            if (!itm.tjValue || itm.tjValue === '') { // 若结果含有空值，提示是否保存
              count++
            }
          })
        })
        this.saveList = saveList
        if (count === 0) {
          this.saveDeptAndResult()
        } else {
          this.dialogVisible = true
        }
      }
    },
    // 处理并保存数据
    saveDeptAndResult () {
      // 检查属性数据处理
      this.saveList.groups.forEach((val, int) => {
        val.itemResultDTOList.forEach((it, em) => {
          var objArr = ['isZdYang', 'isPtYang', 'isYang', 'zanGua', 'isYq']
          objArr.forEach((arrIt) => { // 先让这5个字段全部为0 （防止原先选中，被取消的仍为1）
            it[arrIt] = arrIt === it.attribute ? '1' : '0'
          })
        })
      })
      // 保存接口
      this.loadingTable = true
      departmentEntryService.saveDeptAndResult(this.saveList).then(({ data }) => {
        this.$message({
          showClose: true,
          message: data,
          type: 'success'
        })
        this.getDeptData()
        this.dialogVisible = false
        this.loadingTable = false
      })
    },
    // 减项、加项
    additionAndSubtraction (type) {
      this.$refs.departmentEntryDeduction.init(this.recordId, type, this.inputForm.archive.sex)
    },
    // 查看结果
    viewResult () {
      this.$refs.departmentEntryViewResult.init(this.inputForm.id)
    },
    // 自动正常
    automaticNormal (cb) {
      this.deptList[this.curIndex].groups.forEach((item, index) => {
        item.itemResultDTOList.forEach((val, int) => {
          if (!val.tjValue || val.tjValue === '') {
            if (val.defaultResult) {
              if (val.defaultResult.includes('-')) {
                let arr = val.defaultResult.split('-')
                val.tjValue = arr[0]
              } else {
                val.tjValue = val.defaultResult
              }
            } else {
              val.tjValue = '正常'
            }
          }
        })
      })
      this.automaticSummary(cb)
    },
    // 自动小结
    automaticSummary (cb) {
      this.loadingTable = true
      // 获取自动小结规则
      departmentEntryService.automaticSummary({
        deptId: this.dept.id
      }).then(({ data }) => {
        this.resultRule = this.recover(this.resultRule, data)
        // if (this.resultRule.isDxFh === '1') {
        //   this.resultRule.heightKeyword += ':'
        //   this.resultRule.lowKeyword += ':'
        // } else if (this.resultRule.isDxFh === '2') {
        //   this.resultRule.heightKeyword += ' '
        //   this.resultRule.lowKeyword += ' '
        // } else {
        //   // this.resultRule.heightKeyword = heightKeyword
        //   // this.resultRule.lowKeyword = lowKeyword
        // }
        let result = '' // 小结
        let itemIndex = 0
        const buildCombinationName = (yangIndex, name) => {
          let comName = ''
          // 处理组合序号
          if (this.resultRule.xzXh === '2') {
            comName += this.simplifiedChinese(yangIndex + 1)
          } else if (this.resultRule.xzXh === '1') {
            comName += (yangIndex + 1)
          } else if (this.resultRule.xzXh === '3') {
            comName += '（' + this.simplifiedChinese(yangIndex + 1) + '）'
          }
          // 处理组合序号后的符号
          if (this.resultRule.xzXh !== '0') {
            comName += symbolMap.fhMap[this.resultRule.isFh] || ''
          }
          // 添加组合名称
          comName += name
          // 组合名称后是否换行
          if (this.resultRule.isHang === '1') {
            comName += '\n'
          }
          return comName
        }
        // 更新序号
        const updateIndex = (index) => {
          if (this.resultRule.isNewNum === '0') {
            itemIndex++
          } else {
            itemIndex = index + 1
          }
        }
        // 处理值类型和关键字替换
        const processValueType = (yangIt) => {
          const tipsContent = yangIt.tipsContent
            .replace('↑', this.resultRule.heightKeyword)
            .replace('↓', this.resultRule.lowKeyword)
          if (this.resultRule.isDxHc === '0') {
            return tipsContent
          } else if (this.resultRule.isDxHc === '2') {
            return `${this.resultRule.isDxFh === '1' ? '：' : ' '}${yangIt.tjValue} ${tipsContent}`
          } else {
            if (yangIt.tipsContent === '') {
              return yangIt.tjValue
            } else {
              const separator = this.resultRule.isDxFh === '0'
                ? ''
                : (this.resultRule.isDxFh === '1' ? ':' : ' ')
              return `${tipsContent}${separator}${yangIt.tjValue}`
            }
          }
        }
        // 存储舒张压 收缩压
        const ssyItems = new Map()
        let isExecuted = false
// 构建单项结果文本
        const buildItemText = (yangIt, index) => {
          // 处理序号格式
          let yangItXH = ''
          if (this.resultRule.xzIndex === '2') {
            yangItXH = this.simplifiedChinese(index)
          } else if (this.resultRule.xzIndex === '1') {
            yangItXH = index
          } else if (this.resultRule.xzIndex === '3') {
            yangItXH = '（' + this.simplifiedChinese(index) + '）'
          }
          // 获取各种符号
          const xhFuHao = symbolMap.xhFuMap[this.resultRule.isXhFu] || ''
          const nameFuHao = symbolMap.nameFuMap[this.resultRule.isDxNameFu] || ''
          const singleFu = symbolMap.singleFuMap[this.resultRule.isDxHang] || ''
          // 处理值类型和关键字替换
          // 处理单位
          const isUnit = this.resultRule.isDxDw === '1'
            ? this.$dictUtils.getDictLabel('DICT_ITEM_UNIT', yangIt.itemUnit, '')
            : ''
          if (['isZdYang', 'isPtYang', 'isYang'].includes(yangIt.attribute) && (!['SSY', 'SZY'].includes(yangIt.itemIdent))) {
            let valueType = processValueType(yangIt)
            return `${yangItXH}${xhFuHao}${yangIt.itemName}${nameFuHao}${valueType}${isUnit}${singleFu}`
          } else if ((!['SSY', 'SZY'].includes(yangIt.itemIdent)) && (['isYq', 'zanGua'].includes(yangIt.attribute) || yangIt.qiJian)) { // 处理暂挂延期弃检
            return `${yangItXH}${xhFuHao}${yangIt.itemName}${nameFuHao}${yangIt.tjValue}${singleFu}`
          } else if (yangIt.itemIdent === 'SSY' || yangIt.itemIdent === 'SZY') {
            if (isExecuted) {
              return ''
            }
            // 标记isExecuted 后面在进入就不执行了
            isExecuted = true
            // 合并处理血压项目（优化多次find为Map查找）
            const ssyVal = ssyItems.get('SSY')
            const szyVal = ssyItems.get('SZY')
            if (ssyVal && szyVal) {
              const itemName = '血压'
              const itemDiagnosis = `${ssyVal.tjValue}/${szyVal.tjValue}`
              const getTipsNum = (tips) => {
                // const isNumber = (value) => typeof value === 'number'
                const firstChar = tips.substring(0, 1)
                // return isNumber(firstChar)
                return firstChar
              }
              const ssyTipsNum = getTipsNum(ssyVal.tipsContent)
              const szyTipsNum = getTipsNum(szyVal.tipsContent)
              const GXYItem = ssyTipsNum > szyTipsNum ? JSON.parse(JSON.stringify(ssyVal)) : JSON.parse(JSON.stringify(szyVal))
              GXYItem.tjValue = itemDiagnosis
              const valueType = processValueType(GXYItem)
              return `${yangItXH}${xhFuHao}${itemName}${nameFuHao}${valueType}${isUnit}${singleFu}`
            }
          }
        }
        // 构建阳性结果展示文本
        let yangResult = '' // 一个组合展示的样式
// 符号映射表，减少if-else判断
        const symbolMap = {
          // 序号连接符映射
          xhFuMap: {
            '1': '、',
            '2': ':',
            '3': ' '
          },
          // 单项名称连接符映射
          nameFuMap: {
            '2': ':',
            '3': ' '
          },
          // 单项间连接符映射
          singleFuMap: {
            '0': '\n',
            '1': '、',
            '2': ' ',
            '3': ''
          },
          // 组合序号后符号映射
          fhMap: {
            '0': '、',
            '1': ':'
          }
        }
        let groupsList = []
        // 无异常结果类型按科室展示
        if (this.deptList[this.curIndex].groupNameIsShow === '0') {
          groupsList = this.deptList[this.curIndex].groups.filter((item) => {
            return item.itemResultDTOList.some((oItem) => {
              return ['isZdYang', 'isPtYang', 'isYang'].includes(oItem.attribute) || item.itemIdent === 'SSY' || item.itemIdent === 'SZY'
            })
          })
        } else {
          groupsList = this.deptList[this.curIndex].groups
        }
        if (groupsList.length) {
          groupsList.forEach((item, index) => {
            let text = '' // 一个组合内的项目结果展示的样式总和
            let comName = '' // 一个组合名字样式
            // 处理组合项目名称
            if (this.resultRule.isZh === '1') {
              comName = buildCombinationName(index, item.groupName)
            }
            item.itemResultDTOList.forEach(item => {
              if (['SSY', 'SZY'].includes(item.itemIdent)) {
                ssyItems.set(item.itemIdent, item)
              }
            })
            let yanglist = item.itemResultDTOList.filter((oItem) => {
              return ['isZdYang', 'isPtYang', 'isYang', 'zanGua', 'isYq'].includes(oItem.attribute) || oItem.qiJian
            })
            if (yanglist.length) {
              yanglist.forEach((val, i) => {
                // 更新序号
                updateIndex(i)
                // 构建单项结果文本
                text += buildItemText(val, itemIndex)
              })
            } else {
              // 无异常按组合项目拼接
              text = ' ' + this.deptList[this.curIndex].defaultSummary + '\n'
            }
            yangResult = comName + text
            result += yangResult
          })
        } else {
          result = this.deptList[this.curIndex].defaultSummary
        }
        this.curResult = result
        this.deptList[this.curIndex].deptSummary = this.curResult
        this.loadingTable = false
        if (typeof cb === 'function') {
          cb()
        }
      })
    },
    // 数字转中文
    simplifiedChinese (num) {
      // 非数字/负数直接返回空（可根据需求调整）
      if (typeof num !== 'number' || num < 0 || !Number.isInteger(num)) {
        return ''
      }
      const chineseNumArr = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
      const chineseUnitArr = ['', '十', '百', '千', '万', '亿']
      let result = ''
      let unitIndex = 0

      // 处理0的情况
      if (num === 0) {
        return chineseNumArr[0]
      }

      // 逐位解析数字
      while (num > 0) {
        const temp = num % 10
        if (temp === 0) {
          // 仅当结果首位不是零且当前位不是末尾零时，添加零
          if (result && result[0] !== chineseNumArr[0]) {
            result = chineseNumArr[0] + result
          }
        } else {
          result = chineseNumArr[temp] + chineseUnitArr[unitIndex] + result
        }
        unitIndex++
        num = Math.floor(num / 10)
      }
      // 核心优化：处理10~19的特殊规则（十、十一…十九）
      // 1. 处理"一十"→"十"
      if (result.startsWith('一十')) {
        result = result.replace('一十', '十')
      }
      // 2. 去除末尾多余的零（如10解析后可能是"十零"→"十"）
      result = result.replace(/零$/, '')
      return result
    },
    // 问卷弹窗
    handleQuestions () {
      this.$refs.departmentEntryQuestion.init()
    }
  },
  deactivated () {
    // 清除（销毁）bus事件
    this.$bus.$off('DEPARTQUERY')
  }
}
</script>


<style lang="scss" scoped>
.btn-style {
  border: none;
}
.close-style {
  width: calc(100% - 90px - 16px);
}
.open-style {
  width: calc(100% - var(--width) - 16px);
}
.padding-style {
  padding: 16px 16px 0 0;
}
.color {
  padding: 16px 16px 0 0;
  transition: all 0.5s ease;
}
.department-index-content {
  background-color: #fff;
  padding: 16px;
  border-radius: 6px;
  margin-bottom: 16px;
}
.scrollStyle {
  overflow: auto;
  scrollbar-color: #8d8d8d #e6f2ff;
  scrollbar-width: thin;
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
    background: #8d8d8d;
  }
  &::-webkit-scrollbar-track {
    /*滚动条里面轨道*/
    /* -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2); */
    border-radius: 4px;
    background: #e6f2ff;
  }
}
</style>
// 步骤条
<style lang="scss" scoped>
.department-progress {
  height: 40px;
  width: 100%;
  padding: 0 20px;
}
.department-progress-item {
  width: calc((100% / 4) - 10px);
  // background-color: rgb(227, 238, 173);
  position: relative;
  text-align: center;
  padding: 0 20px;
  .step-state-text {
    line-height: 40px;
  }
  .step-state-square {
    width: 40px;
    height: 40px;
    position: absolute;
    top: 0;
    right: 0;
    transform: scale(0.707) rotate(45deg);
    &:first-child {
      left: -20px;
      &::before {
        content: '';
        display: block;
        width: 40px;
        height: 40px;
        position: absolute;
        top: 0;
        right: 0;
        background-color: #fff;
        z-index: 0;
      }
    }
    &:last-child {
      right: -20px;
      // background-color: rgb(227, 238, 173);
      z-index: 1;
    }
  }
  .step-state-circle {
    width: 40px;
    height: 40px;
    border-radius: 100px;
    transform: scale(1) rotate(45deg);
    &:first-child {
      left: -20px;
      &::before {
        content: '';
        width: 40px;
        height: 40px;
        border-radius: 100px;
        // background-color: rgb(227, 238, 173);
      }
    }
    &:last-child {
      right: -20px;
      // background-color: rgb(227, 238, 173);
    }
  }
}
.department-progress-item {
  background: var(--checkStyleBGC);
  .step-state-text {
    color: var(--checkStyleColor);
  }
  .step-state-square {
    &:first-child {
      background-color: var(--checkStyleBGC);
      // background-color: #ac0;
      &::before {
        content: '';
        background-color: #fff;
      }
    }
    &:last-child {
      background-color: var(--checkStyleBGC);
      // background-color: #ac0;
    }
  }
  .step-state-circle {
    &:first-child {
      background-color: var(--checkStyleBGC);
      &::before {
        content: '';
        background-color: var(--checkStyleBGC);
      }
    }
    &:last-child {
      background-color: var(--checkStyleBGC);
    }
  }
}
</style>
// 表单
<style lang="scss" scoped>
.department-form {
  padding: 16px 0;
}
.department-form-form {
  width: 100%;
  flex-shrink: 0;
}
</style>
// 按钮
<style lang="scss" scoped>
.department-btns {
  .el-button {
    margin: 0 0 10px 10px;
    min-width: 73px;
  }
}
</style>
// 科室-检查项目列表
<style lang="scss" scoped>
.department-table-prompt {
  padding: 8px 16px;
  font-size: 14px;
  margin: 16px 0;
}
.resultTem {
  display: inline-block;
  width: calc(100% - 44px);
  height: 24px;
  border: 1px solid #dcdfe6;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  cursor: pointer;
}
.tab-color2 {
  color: #1ed49d;
  border-bottom: #1ed49d;
}
.tab-color1 {
  color: #0243ff;
  border-bottom: #0243ff;
}
.tab-color0 {
  color: rgba(0, 0, 0, 0.85);
  border-bottom: rgba(0, 0, 0, 0.85);
}
::v-deep .el-tabs__item {
  padding: 0;
  margin: 0 1rem;
}
::v-deep .el-tabs__header {
  margin: 0;
}
::v-deep .el-tabs__nav-wrap::after {
  background-color: transparent; // 长下划线颜色变为透明
}
::v-deep .el-tabs__active-bar {
  background-color: transparent; // 短下划线颜色变为透明
}
</style>
// 科室小结
<style lang="scss" scoped>
.department-prompt {
  padding: 16px 16px 0;
  color: #868686;
  font-size: 14px;
  & div {
    margin-bottom: 16px;
  }
}
.summary-title {
  padding: 4px 8px;
  font-size: 14px;
  color: #548aff;
  background: #ffffff;
  border-radius: 6px;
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
.icon-div {
  width: 12px;
  height: 12px;
  border-radius: 50px;
  margin-right: 4px;
}
.select-box{
  width: 300px;
  height: 150px;
  position: absolute;
  background-color: #09f;
}
.user-info-box{
  position: relative;
}
.hide-info{
  height: 65px;
  overflow: hidden;
  margin-bottom: 16px;
}
.change-show-status{
  position: absolute;
  right: 14px;
  bottom: 24px;
}


.box-card {
  padding: 8px;
  width: 480px;
  ::v-deep .el-card__body{
    padding: 0;
  }
  .item {
    padding: 0 20px;
    margin: 0;
    line-height: 34px;
    cursor: pointer;
    color: #606266;
    font-size: 14px;
    list-style: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
::v-deep{
  .el-autocomplete-suggestion {
    position: absolute;
    z-index: 999;
  }
  .el-tabs-pane{
    overflow-y: auto;
  }
}
</style>


