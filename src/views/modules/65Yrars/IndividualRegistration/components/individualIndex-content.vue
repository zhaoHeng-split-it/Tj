<template>
  <div
          :style="{ '--width': width ? '0' : '300px' }"
          :class="[
      sidebarFoldIndividualRegistration ? 'close-style' : 'open-style',
      width ? '' : 'padding-style'
    ]"
          class="height-100 transition individualIndex-content"
  >
    <div class="individual-index-content width-100 height-100">
      <tjStep
              v-if="progress"
              :checkStyleIndex="step"
      />
      <div class="individual-form">
        <el-form
                :model="inputForm"
                size="small"
                ref="inputForm"
                v-loading="loadingForm"
                :class="method === 'view' || step != 0 ? 'readonly' : ''"
                :disabled="method === 'view' || step != 0"
                label-width="90px"
        >
          <div class="flex">
            <div
                    class="individual-form-img"
                    @click="getUserPhoto"
            >
              <img
                      v-if="!inputForm.archiveDTO.photo"
                      class="width-100 height-100"
                      src="@/assets/img/portrait_default.png"
                      alt=""
              />
              <!-- <img
                v-else-if="inputForm.archiveDTO.photo && photoLoaded"
                :src="this.inputForm.archiveDTO.photo"
                @load="photoLoaded = true"
                class="width-100 height-100"
              > -->
              <img
                      v-else
                      :src="inputForm.archiveDTO.photo"
                      alt=""
                      class="width-100 height-100"
              />
            </div>
            <el-row
                    class="individual-form-form"
                    :gutter="15"
            >
              <el-col
                      :span="8"
                      class="readonly"
                      v-show="inputForm.recordDTO.id"
              >
                <el-form-item
                        prop="recordDTO.id"
                        label="体检编号"
                >
                  <el-input
                          disabled
                          v-model="inputForm.recordDTO.id"
                          placeholder="请填写体检编号"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="recordDTO.tjType"
                        label="体检类型"
                        :rules="[
                    {
                      required: true,
                      message: '体检类型不能为空',
                      trigger: 'change'
                    }
                  ]"
                >
                  <el-select
                          disabled
                          v-model="inputForm.recordDTO.tjType"
                          placeholder="请选择"
                          style="width: 100%"
                  >
                    <el-option
                            v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE')"
                            :key="item.id"
                            :label="item.label"
                            :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <!-- <el-col :span="8">
                <el-form-item
                  prop="recordDTO.isCom"
                  label="体检分类"
                  :rules="[
                    {
                      required: true,
                      message: '体检分类不能为空',
                      trigger: 'change'
                    }
                  ]"
                >
                  <el-select
                    v-model="inputForm.recordDTO.isCom"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in $dictUtils.getDictList('DICT_CLASSIFY')"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col> -->
              <el-col :span="8">
                <el-form-item
                        prop="recordDTO.tjDate"
                        label="体检日期"
                        :rules="[
                    {
                      required: true,
                      message: '体检日期不能为空',
                      trigger: 'change'
                    }
                  ]"
                >
                  <el-date-picker
                          style="width: 100%"
                          v-model="inputForm.recordDTO.tjDate"
                          type="date"
                          value-format="yyyy-MM-dd"
                          placeholder="选择日期"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col
                      :span="8"
                      class="readonly"
              >
                <el-form-item
                        prop="archiveDTO.idCard"
                        label="身份证号"
                        :rules="[
                    {
                      required: true,
                      message: '身份证号不能为空',
                      trigger: 'change'
                    },
                    { validator: validator.isCardId, trigger: 'blur' }
                  ]"
                >
                  <el-tooltip
                          class="item"
                          effect="dark"
                          content="可根据身份证号获取【历次体检记录】"
                          placement="top-end"
                  >
                    <el-input
                            @blur="idCardBlur"
                            :disabled="typeDisabled.includes('idCard')"
                            v-model="inputForm.archiveDTO.idCard"
                            placeholder="请填写身份证号"
                    >
                      <!-- <el-button
                        slot="append"
                        icon="el-icon-search"
                        @click="handleIdCard"
                      ></el-button> -->
                    </el-input>
                  </el-tooltip>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.realName"
                        label="真实姓名"
                        :rules="[
                    {
                      required: true,
                      message: '真实姓名不能为空',
                      trigger: 'change'
                    }
                  ]"
                >
                  <el-input
                          v-model="inputForm.archiveDTO.realName"
                          placeholder="请填写真实姓名"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.sex"
                        label="性别"
                        :rules="[
                    {
                      required: true,
                      message: '性别不能为空',
                      trigger: 'change'
                    }
                  ]"
                >
                  <el-select
                          v-model="inputForm.archiveDTO.sex"
                          placeholder="请选择"
                          style="width: 100%"
                  >
                    <el-option
                            v-for="item in $dictUtils.getDictList('DICT_SEX')"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.birthday"
                        label="出生日期"
                        :rules="[
                    {
                      required: true,
                      message: '出生日期不能为空',
                      trigger: 'change'
                    }
                  ]"
                >
                  <div class="flex">
                    <el-date-picker
                            :style="{
                        width:
                          inputForm.recordDTO.age != ''
                            ? 'calc(100% - 40px)'
                            : '100%'
                      }"
                            v-model="inputForm.archiveDTO.birthday"
                            type="date"
                            value-format="yyyy-MM-dd"
                            placeholder="选择日期"
                    >
                    </el-date-picker>
                    <div
                            v-if="inputForm.recordDTO.age != ''"
                            class="text-center"
                            style="width: 40px"
                    >
                      {{ inputForm.recordDTO.age }}岁
                    </div>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.medicalNationalId"
                        label="医保代号"
                >
                  <el-input
                          v-model="inputForm.archiveDTO.medicalNationalId"
                          placeholder="请填写医保代号"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.homeAddress"
                        label="地址"
                >
                  <el-input
                          v-model="inputForm.archiveDTO.homeAddress"
                          placeholder="请填写地址"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.mobile"
                        label="手机号码"
                        :rules="[{ validator: validator.isMobile, trigger: 'blur' }]"
                >
                  <el-input
                          v-model="inputForm.archiveDTO.mobile"
                          placeholder="请填写手机号码"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8" >
                <el-form-item label="民族" prop="archiveDTO.nation" :rules="[
                    {
                      required: true,
                      message: '民族不能为空',
                      trigger: 'change'
                    }
                  ]">
                  <el-select
                    v-model="inputForm.archiveDTO.nation"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in $dictUtils.getDictList('tj_jkz_nation')"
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
                        prop="archiveDTO.email"
                        label="电子邮箱"
                        :rules="[
                    {
                      type: 'email',
                      message: '请输入正确的邮箱地址',
                      trigger: 'blur'
                    }
                  ]"
                >
                  <el-input
                          v-model="inputForm.archiveDTO.email"
                          placeholder="请填写电子邮箱"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.maritalStatus"
                        label="婚姻状况"
                >
                  <el-select
                          v-model="inputForm.archiveDTO.maritalStatus"
                          placeholder="请选择"
                          style="width: 100%"
                  >
                    <el-option
                            v-for="item in $dictUtils.getDictList(
                        'DICT_MARITAL_STATUS'
                      )"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.introducer"
                        label="介绍人"
                >
                  <el-input
                          v-model="inputForm.archiveDTO.introducer"
                          placeholder="请填写介绍人"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="recordDTO.isreexamine"
                        label="复查"
                >
                  <el-radio-group v-model="inputForm.recordDTO.isreexamine">
                    <el-radio
                            v-for="item in $dictUtils.getDictList('yes_no')"
                            :label="item.value"
                            :key="item.id"
                    >{{ item.label }}
                    </el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.isvip"
                        label="vip"
                >
                  <el-radio-group v-model="inputForm.archiveDTO.isvip">
                    <el-radio
                            v-for="item in $dictUtils.getDictList('yes_no')"
                            :label="item.value"
                            :key="item.id"
                    >{{ item.label }}
                    </el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="recordDTO.isFirst"
                        label="优先出报告"
                >
                  <el-radio-group v-model="inputForm.recordDTO.isFirst">
                    <el-radio
                            v-for="item in $dictUtils.getDictList('yes_no')"
                            :label="item.value"
                            :key="item.id"
                    >{{ item.label }}
                    </el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.sickhistory"
                        label="既往病史"
                >
                  <el-input
                          v-model="inputForm.archiveDTO.sickhistory"
                          placeholder="请填写既往病史"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="recordDTO.tjCardId"
                        label="体检卡号"
                >
                  <el-input
                          v-model="inputForm.recordDTO.tjCardId"
                          placeholder="请填写体检卡号"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.term"
                        label="期间"
                >
                  <el-select
                          v-model="inputForm.archiveDTO.term"
                          placeholder="请选择"
                          style="width: 100%"
                  >
                    <el-option
                            v-for="item in $dictUtils.getDictList('DICT_PERIOD')"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item
                        class="resizable-input"
                        prop="recordDTO.remarks"
                        label="备注信息"
                >
                  <el-input
                          type="textarea"
                          v-model="inputForm.recordDTO.remarks"
                          placeholder="请填写备注信息"
                          :maxlength="200"
                          show-word-limit
                          draggable
                  ></el-input>
                </el-form-item>
              </el-col>
              <!-- <el-col :span="8">
                <el-form-item prop="occupation" label="职业">
                  <el-select
                    v-model="inputForm.occupation"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in $dictUtils.getDictList('DICT_OCCUPATION')"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="post" label="职务">
                  <el-select
                    v-model="inputForm.post"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in $dictUtils.getDictList('DICT_POST')"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="culture" label="学历">
                  <el-select
                    v-model="inputForm.culture"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in $dictUtils.getDictList('DICT_CULTURE')"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col> -->
            </el-row>
          </div>
        </el-form>
      </div>
      <div class="individual-content-btns flex">
        <!-- <el-button
          class="btn-style"
          v-noMoreClick
          type="primary"
          size="small"
          v-if="method == 'view'"
          @click="handleEdit()"
          >修改信息</el-button
        > -->
        <div v-show="step == 0">
          <el-button
                  class="btn-style"
                  v-noMoreClick
                  type="primary"
                  size="small"
                  v-if="method != 'view'"
                  style="background: #1ed49d; border-color: #1ed49d"
                  @click="doSubmit()"
          >保存信息
          </el-button>
          <el-button
                  class="btn-style"
                  v-noMoreClick
                  type="primary"
                  size="small"
                  @click="readIdCard()"
          >读取二代身份证
          </el-button>
          <el-button
                  class="btn-style"
                  v-noMoreClick
                  type="primary"
                  size="small"
                  v-if="method && method == 'add'"
                  style="background: #ff7f61; border-color: #ff7f61"
                  @click="handleQuestions('add')"
          >填写问卷
          </el-button>
        </div>
        <el-button
                class="btn-style"
                v-noMoreClick
                type="primary"
                size="small"
                v-if="method && method != 'add'"
                style="background: #ff7f61; border-color: #ff7f61"
                @click="handleQuestions('view')"
        >查看问卷
        </el-button>
        <el-button
                class="btn-style"
                v-noMoreClick
                type="primary"
                size="small"
                v-if="method != 'view'"
                style="background: #ff7f61; border-color: #ff7f61"
                @click="handleDrawer()"
        >历次体检记录
        </el-button>
        <el-button
                class="btn-style"
                v-noMoreClick
                type="primary"
                size="small"
                v-if="method && method != 'add' && hiddenDel"
                style="background: #ff4d4f; border-color: #ff4d4f"
                @click="handleDel()"
        >删除信息
        </el-button>
        <!-- <el-button
          class="btn-style"
          v-noMoreClick
          type="primary"
          size="small"
          @click="handleAdd()"
          >体检缴费</el-button
        > -->
        <el-button
                class="btn-style"
                v-noMoreClick
                type="primary"
                size="small"
                @click="init()"
        >新增登记
        </el-button>
        <!-- <el-button
          v-if="inputForm.recordDTO.tjState === '0'"
          class="btn-style"
          v-noMoreClick
          type="success"
          size="small"
          @click="yuInit()"
        >正式登记
        </el-button> -->
        <el-button
                class="btn-style"
                v-noMoreClick
                type="primary"
                size="small"
                v-if="inputForm.recordDTO.id"
                @click="printReport()"
        >打印导检单
        </el-button>
        <!--        <el-button-->
        <!--                class="btn-style"-->
        <!--                v-noMoreClick-->
        <!--                type="primary"-->
        <!--                size="small"-->
        <!--                @click="printTest"-->
        <!--        >打印测试</el-button-->
        <!--        >-->
      </div>
      <div class="individual-table">
        <div
                class="individual-table-prompt prompt-self flex align-center"
                v-if="step == 0"
        >
          <div style="margin-right: 10px; color: #548aff">体检项目选择:</div>
          <el-button
                  class="btn-style"
                  v-noMoreClick
                  type="primary"
                  size="small"
                  @click="handlePackage('taocan')"
          >选择套餐
          </el-button>
          <el-button
                  class="btn-style"
                  v-noMoreClick
                  type="primary"
                  size="small"
                  @click="handlePackage('danxiang')"
          >选择单项组合
          </el-button>
          <el-button
                  class="btn-style"
                  v-noMoreClick
                  type="danger"
                  size="small"
                  plain
                  v-if="packageCheckboxRecords.length !== 0"
                  @click="handleDelete('check')"
          >删除项目
          </el-button>
        </div>
        <div
                class="individual-table-prompt prompt-self flex align-center"
                v-else
        >
          <div style="margin-right: 10px; color: #548aff">体检项目</div>
        </div>
        <div style="background: #fff; min-height: 450px">
          <vxe-table
                  border="full"
                  auto-resize
                  resizable
                  height="auto"
                  max-height="500px"
                  :loading="loadingTable"
                  size="small"
                  ref="packageTable"
                  show-header-overflow
                  show-overflow
                  highlight-hover-row
                  :menu-config="{}"
                  :print-config="{}"
                  :import-config="{}"
                  :export-config="{}"
                  :sort-config="{ remote: true }"
                  :data="dataList"
                  :checkbox-config="{ reserve: true }"
                  checkbox-selection
                  @checkbox-change="handleCheckboxChange"
                  @checkbox-all="handleCheckAll"
                  header-align="center"
                  align="center"
          >
            <vxe-column
                    type="checkbox"
                    width="40px"
            ></vxe-column>
            <vxe-column
                    type="seq"
                    width="60"
                    title="序号"
            ></vxe-column>
            <vxe-column
                    field="packageName"
                    title="所属套餐"
                    min-width="160"
            >
            </vxe-column>
            <vxe-column
                    field="groupName"
                    min-width="160"
                    title="组合名称"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.groupName }}</span>
                <span style="color: #1890ff; font-weight: 600; font-size: 14px">{{
                    scope.row.isYjItem ? '【延检】' : ''
                  }}</span>
              </template>
            </vxe-column>
            <vxe-column
                    field="payType"
                    min-width="120"
                    title="支付类型"
            >
              <template slot-scope="scope">
                {{
                  $dictUtils.getDictLabel(
                      'DICT_TJ_PAYTYPE',
                      scope.row.payType,
                      '-'
                  )
                }}
              </template>
            </vxe-column>
            <vxe-column
                    field="sex"
                    min-width="80"
                    title="性别"
            >
              <template slot-scope="scope">
                {{
                  $dictUtils.getDictLabel('disease_gender', scope.row.sex, '-')
                }}
              </template>
            </vxe-column>
            <vxe-column
                    field="amountReceivable"
                    min-width="80"
                    title="单价"
            >
            </vxe-column>
            <vxe-column
                    field="discount"
                    min-width="120"
                    title="折扣"
            >
              <template slot-scope="scope">
                <div class="readonly">
                  <el-input-number
                          style="width: 100px"
                          size="mini"
                          :min="0"
                          :max="10"
                          :disabled="step != 0"
                          v-model="scope.row.discount"
                          @input.native="
                      changeInputPt2($event, 2, 10, scope.row.packageName)
                    "
                          @change="
                      handlerNumChange(
                        'row',
                        scope.$rowIndex,
                        scope.row.packageName
                      )
                    "
                  ></el-input-number>
                </div>
              </template>
            </vxe-column>
            <vxe-column
                    field="amountPaid"
                    min-width="80"
                    title="现价"
            >
            </vxe-column>
            <vxe-column
                    fixed="right"
                    width="100px"
                    title="操作"
            >
              <template slot-scope="scope">
                <el-button
                        type="text"
                        icon="el-icon-delete"
                        size="small"
                        :disabled="step != 0"
                        @click="handleDelete('row', scope.$rowIndex)"
                >删除
                </el-button>
              </template>
            </vxe-column>
          </vxe-table>
        </div>
        <div class="individual-table-summarize flex justify-end align-center">
          <div>
            <span class="summarize-title">项目总数 ：</span><span class="summarize-value summarize-value-weight">{{
              dataList.length
            }}</span>
          </div>
          <div>
            <span class="summarize-title">原价 ：</span><span class="summarize-value summarize-value-weight">{{
              inputForm.recordDTO.amountReceivable
            }}</span>
          </div>
          <div class="flex align-center readonly">
            <span class="summarize-title">折扣 ：</span>
            <el-input-number
                    style="margin-left: 0; width: 100px"
                    size="mini"
                    :min="0"
                    :max="10"
                    :disabled="step != 0"
                    v-model="inputForm.recordDTO.discount"
                    @input.native="changeInputPt2($event, 2, 10, 'all')"
                    @change="handlerNumChange('all', null, 'all')"
            ></el-input-number>
          </div>
          <div>
            <span class="summarize-title">现价 ：</span><span
                  class="summarize-value summarize-value-blue summarize-value-weight">{{
              inputForm.recordDTO.amountPaid
            }}</span>
          </div>
        </div>
      </div>
<!--      <div class="individual-prompt prompt-self">-->
<!--        <div>操作说明:</div>-->
<!--        <div>第一步: 点击新增 (初始化表单)</div>-->
<!--        <div>第二步:填写信息 (填写体检人员信息)</div>-->
<!--        <div>第三步: 点击选择套餐 (选择体检套餐项目)</div>-->
<!--        <div>第四步: 点击保存 (保存体检人员信息)</div>-->
<!--        <div>第五步:打印导检单 (体检人员可以根据导检单进行体检)</div>-->
<!--        <div>第六步:确认缴费</div>-->
<!--      </div>-->
    </div>

    <!-- 更多信息 -->
    <individualIndexOtherInfo ref="individualIndexOtherInfo"/>
    <!-- 套餐 -->
    <individualIndexPackage
            ref="individualIndexPackage"
            :packageIds="packageIds"
            @checkList="checkPackageList"
    />
    <!-- 组合项目 -->
    <individualIndexProject
            ref="individualIndexProject"
            :groupIds="groupIds"
            @checkList="checkProjectList"
    />
    <!-- 问卷 -->
    <individualIndexQuestion
            ref="individualIndexQuestion"
            @questionProject="questionProject"
            @questionSave="questionSave"
            :step="step"
    />
    <!-- 根据身份证得到历次体检信息 -->
    <individualIndexPreviousRecord ref="individualIndexPreviousRecord"/>
    <openCamera
            ref="openCamera"
            @submit="submit"
    ></openCamera>
    <!-- 打印导检单 -->

    <reportComponent ref="reportComponent"></reportComponent>
  </div>
</template>

<script>
import individualIndexOtherInfo from './individualIndex-otherInfo'
import individualIndexQuestion from './individualIndex-question'
import individualIndexPackage from './individualIndex-package'
import individualIndexProject from './individualIndex-project'
import individualIndexPreviousRecord from './individualIndex-previousRecord'
import tjStep from '@/components/tjStep'

import validate from '@/utils/validate'
import debounce from 'lodash/debounce'

import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'
import personnelRecordService from '@/api/personnelRecord/personnelRecordService'

import openCamera from './openCamera'
import reportComponent from '@/components/reportComponent'
// import path from 'path'
// import { ipcRenderer } from 'electron'
export default {
  components: {
    individualIndexOtherInfo,
    individualIndexQuestion,
    individualIndexPackage,
    individualIndexProject,
    individualIndexPreviousRecord,
    tjStep,
    openCamera,
    reportComponent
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
    },
    // 隐藏删除按钮
    hiddenDel: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
      selecteDevice: null,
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
      step: '0', // 步骤条进度
      // 个人
      inputForm: {
        id: '',
        recordDTO: {
          id: '',
          age: '',
          tjDate: '', // 体检日期
          tjType: '16', // 体检类型
          archiveId: '', // 人员档案ID
          isCom: '0', // 体检分类
          isreexamine: '0', // 复查
          tjCardId: '', // 体检卡
          isFirst: '0', // 优先出报告
          remarks: '', // 备注
          discount: 10, // 折扣
          amountReceivable: 0, // 现价
          amountPaid: 0, // 原价
          tjState: ''
        },
        archiveDTO: {
          id: '',
          idCard: '',
          realName: '',
          sex: '',
          birthday: '',
          medicalNationalId: '', // 医保代号
          maritalStatus: '', // 婚姻状况
          isvip: '0', // vip
          introducer: '', // 介绍人
          sickhistory: '', // 既往病史
          mobile: '', // 手机号码
          email: '', // 电子邮箱
          term: '', // 期间
          homeAddress: '', // 地址
          photo: '',     // 图像
          nation: ''
        },

        // 地址 分组 批次 客户类型 优先出报告
        groupExDTOList: [],
        questionnaire: ''
      },
      // 组合项目复选框选中数据长度
      packageCheckboxRecords: [],
      // 已选中组合项目
      dataList: [],
      // 已选中套餐id
      packageIds: [],
      // 已选中组合项目id
      groupIds: [],
      loadingForm: false,
      loadingTable: false,

      // 弹窗相关
      visible: false,
      method: 'add',

      // 从哪个入口进来【个人登记，人员档案】
      openUrl: '',
      // 从档案管理或者其他页面进入: 不允许修改一些基础数据，当前仅控制身份证号
      typeDisabled: [],
      messages: [],
      eventSource: null,
      idCardName: '',
      photoLoaded: false,
      // 个人收费项目支付状态
      payStateObj: {}
    }
  },
  watch: {
    // 'inputForm.archiveDTO.idCard': {
    //   /* eslint-disable eqeqeq */
    //   handler (newName, oldName) {
    //     if (validate.isCardId(newName)) {
    //       //
    //       var birthday, currDate, month, date, age, sex
    //       // 出生日期
    //       birthday =
    //         newName.substring(6, 10) +
    //         '-' +
    //         newName.substring(10, 12) +
    //         '-' +
    //         newName.substring(12, 14)
    //       // 计算年龄
    //       currDate = new Date()
    //       month = currDate.getMonth() + 1
    //       date = currDate.getDate()
    //       age = currDate.getFullYear() - newName.substring(6, 10) - 1
    //       // 判断年龄
    //       if (
    //         newName.substring(10, 12) < month ||
    //         (newName.substring(10, 12) == month &&
    //           newName.substring(12, 14) <= date)
    //       ) {
    //         age++
    //       }
    //       // 获取性别
    //       if (parseInt(newName.substr(16, 1)) % 2 == 1) {
    //         // 男
    //         sex = '1'
    //       } else {
    //         // 女
    //         sex = '0'
    //       }
    //       this.inputForm.recordDTO.age = age
    //       this.inputForm.archiveDTO.birthday = birthday
    //       this.inputForm.archiveDTO.sex = sex
    //       this.handleIdCard()
    //     } else {
    //       this.inputForm.archiveDTO = this.recover(this.inputForm.archiveDTO, {
    //         id: '',
    //         idCard: newName,
    //         realName: '',
    //         sex: '',
    //         birthday: '',
    //         medicalNationalId: '', // 医保代号
    //         maritalStatus: '', // 婚姻状况
    //         isvip: '0', // vip
    //         introducer: '', // 介绍人
    //         sickhistory: '', // 既往病史
    //         mobile: '', // 手机号码
    //         email: '', // 电子邮箱
    //         term: '', // 期间
    //         homeAddress: '', // 地址
    //         photo: ''     // 图像
    //       })
    //     }
    //   },
    //   deep: true,
    //   immediate: true
    // }
  },
  // activated () {
  //   console.log('aaaa')
  // },
  activated () {
    // 清除（销毁）bus事件
    this.$bus.$off('QUERYBYID')
    this.$bus.$off('FILELIST')
    this.$bus.$off('COPYREGIST')
    // 个人登记页面打开事件
    this.$bus.$on('QUERYBYID', (payload = {}) => {
      this.openUrl = 'QUERYBYID'
      this.loadingForm = true
      this.loadingTable = true
      this.method = payload.method
      if (payload.id) {
        Object.assign(this.$data, this.$options.data())
        this.$refs.inputForm.resetFields()
        this.getData(payload.id)
      } else {
        this.init()
        setTimeout(() => {
          this.loadingForm = false
          this.loadingTable = false
        }, 100)
      }
    })
    // 档案管理页面新增体检
    this.$bus.$on('FILELIST', (payload = {}) => {
      this.openUrl = 'FILELIST'
      this.typeDisabled = JSON.parse(payload.disabled)
      this.inputForm.recordDTO.archiveId = payload.id
      this.getFile(payload.id)
    })
    // 复制登记
    this.$bus.$on('COPYREGIST', (data) => {
      this.copyRegist(data)
    })
  },
  // mounted () {
  /* // ipcRenderer.send('call-client-exe')
  this.eventSource = new EventSource(`${this.$http.BASE_URL}/cardreader/cardReader/save?linkType=vue`)
  // 监听连接建立事件
  this.eventSource.onopen = function (event) {
    console.log('Connection opened', event)
  }
  console.log(this.eventSource)

  // 监听接收到消息事件
  this.eventSource.onmessage = function (event) {
    // const eventData = JSON.parse(event.data)
    console.log('Received message:', event)
  }

  // 监听错误事件
  this.eventSource.onerror = function (event) {
    console.error('Error occurred:', event)
  }

  // 监听连接关闭事件
  this.eventSource.onclose = function (event) {
    console.log('Connection closed')
  } */
  // },
  computed: {
    sidebarFoldIndividualRegistration: {
      get () {
        return this.$store.state.common.sidebarFoldIndividualRegistration
      },
      set (val) {
        this.$store.commit('common/updateSidebarFoldIndividualRegistration', val)
      }
    },

    userInfo: {
      get () {
        return JSON.parse(localStorage.getItem('user'))
      }
    }
  },
  methods: {
    /**
     * 2024/10/31 16:31
     * 作者：赵小赵先生
     * 预登记
     **/
    yuInit () {
      this.$http({
        url: '/common/registration/updateState',
        method: 'post',
        data: {
          tjDate: this.inputForm.recordDTO.tjDate,
          ids: this.inputForm.recordDTO.id
        }
      }).then(({data}) => {
        this.$message.success(data)
        // 从个人档案进入不调用 个人登记的bus事件
        if (this.openUrl !== 'FILELIST') {
          // 初始化列表数据
          this.$bus.$emit('REDRESHLIST')
        }
        this.$emit('refreshDataList')
        if (this.method === 'add') {
          this.init()
        }
        this.loadingForm = false
        this.loadingTable = false
      })
    },
    idCardBlur () {
      this.changeIdCard(this.inputForm.archiveDTO.idCard)
    },
    changeIdCard (newName) {
      if (validate.isCardId(newName)) {
        this.inputForm.recordDTO.age = this.$utils.getAge(newName, 'idCard')
        this.inputForm.archiveDTO.birthday = this.$utils.getBirthDate(newName)
        this.inputForm.archiveDTO.sex = this.$utils.getGender(newName)
      }
      if (newName) {
        this.handleIdCard()
      }
    },
    printTest () {

      // console.log(this.selecteDevice)
    },
    // 打印导检单
    printReport () {
      this.$http({
        url: '/record/tjRecord/updatePrintGuide',
        method: 'get',
        params: {
          ids: this.inputForm.recordDTO.id
        }
      }).then(({data}) => {
        this.$nextTick(() => {
          this.$refs.reportComponent.init({
            type: '1',
            recordId: this.inputForm.recordDTO.id,
            title: '打印导检单'
          })
        })
      })
    },
    submit (img) {
      this.inputForm.archiveDTO.photo = img
    },
    /**
     * 2024/2/21 14:25
     * 作者：赵小赵先生
     * 采集照片
     **/
    getUserPhoto () {
      this.$refs.openCamera.init()
    },
    // 初始化数据
    init () {
      // 初始化表单数据
      Object.assign(this.$data, this.$options.data())
      this.$refs.inputForm.resetFields()
      if (this.method === 'add') {
        this.inputForm.recordDTO.tjDate = this.moment(new Date()).format('YYYY-MM-DD')
        this.inputForm.recordDTO.tjType = this.$route.query.tj_type
      }
    },
    // 请求当前人员信息
    getData (id) {
      this.payStateObj = JSON.parse(JSON.stringify({}))
      IndividualRegistrationService.queryById({
        id
      }).then(({data}) => {
        /* for (let index = 0; index < data.groupExDTOList.length; index++) {
          const element = data.groupExDTOList[index]
          element.deptId = element.dept.id
        } */
        let payStateObj = {}
        for (let index = 0; index < data.groupExDTOList.length; index++) {
          const element = data.groupExDTOList[index]
          // let obj = {}
          payStateObj[element.id] = element.payState
        }
        this.payStateObj = JSON.parse(JSON.stringify(payStateObj))
        this.dataList = JSON.parse(JSON.stringify(data.groupExDTOList))
        let packageIds = (this.dataList.filter(item => item.packageId) || []).map(item => item.packageId)
        this.packageIds = this.removeDuplicates(packageIds)
        this.groupIds = (this.dataList.filter(item => !item.packageId) || []).map(item => item.id)
        data.recordDTO.isFirst = data.recordDTO.isFirst !== null && data.recordDTO.isFirst !== undefined && data.recordDTO.isFirst.toString()
        this.inputForm = this.recover(this.inputForm, data)
        this.step = data.step
        this.loadingForm = false
        this.loadingTable = false
        this.changeIdCard(this.inputForm.archiveDTO.idCard)
      }).catch(() => {

      })
    },
    // 复制登记
    copyRegist (data) {
      this.dataList = JSON.parse(JSON.stringify(data.groupExDTOList))
      this.packageIds = data.groupExDTOList.map(item => item.packageId)
      this.groupIds = data.groupExDTOList.map(item => item.id)
      data.recordDTO.isFirst = data.recordDTO.isFirst !== null && data.recordDTO.isFirst !== undefined && data.recordDTO.isFirst.toString()
      this.inputForm.recordDTO.tjType = data.recordDTO.tjType
      this.inputForm.recordDTO.tjDate = data.recordDTO.tjDate
      this.inputForm.archiveDTO.sex = data.archiveDTO.sex
      this.inputForm.archiveDTO.isvip = data.archiveDTO.isvip
      this.inputForm.recordDTO.isCom = data.recordDTO.isCom
      // this.$refs.inputForm.resetFields()
    },
    // 根据档案id获取体检信息
    getFile (id) {
      personnelRecordService.queryById({
        id: id
      }).then(({data}) => {
        this.inputForm.recordDTO.archiveId = data.id
        this.inputForm.archiveDTO = this.recover(this.inputForm.archiveDTO, data)
        this.loading = false
      }).catch(() => {

      })
    },
    // 体检套餐弹窗
    handlePackage (val) {
      if (this.inputForm.archiveDTO.sex) {
        if (val === 'taocan') {
          this.$refs.individualIndexPackage.init(this.inputForm.archiveDTO.sex)
        } else {
          this.$refs.individualIndexProject.init(this.inputForm.archiveDTO.sex)
        }
      } else {
        this.$message.warning('请完善性别信息！')
      }
    },
    // 身份证号查询【历次体检，人员信息】记录
    async handleIdCard () {
      let card = this.inputForm.archiveDTO.idCard
      let {data} = await IndividualRegistrationService.findArchiveByCard({card: card})
      if (data.length > 0) {
        this.inputForm.archiveDTO = this.recover(this.inputForm.archiveDTO, data[0])
        console.log(this.idCardName, this.inputForm.archiveDTO.realName)
        if (this.step === '0') {
          this.handleYjItem()
        }
      }
      this.inputForm.archiveDTO.realName = this.idCardName ? this.idCardName : this.inputForm.archiveDTO.realName
    },
    // 修改
    handleEdit () {
      this.method = 'view'
    },
    // 删除
    handleDel () {
      this.$confirm(`确定删除当前登记信息吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        IndividualRegistrationService.delete({recordIds: this.inputForm.recordDTO.id}).then(({data}) => {
          this.$message.success(data)
          // 初始化列表数据
          this.$bus.$emit('REDRESHLIST')
          this.init()
          this.loading = false
        })
      })
    },
    // 体检记录
    handleDrawer () {
      if (validate.isCardId(this.inputForm.archiveDTO.idCard)) {
        this.$refs.individualIndexPreviousRecord.init(this.inputForm.archiveDTO.idCard)
      } else {
        this.$message.warning('请输入正确的身份证号！')
      }
    },
    // 问卷弹窗
    handleQuestions (method) {
      if (this.inputForm.archiveDTO.sex) {
        this.$refs.individualIndexQuestion.init(this.inputForm.archiveDTO.sex, method, this.inputForm.questionnaire)
      } else {
        this.$message.warning('请完善性别信息！')
      }
    },
    handleAdd () {
    },
    // 选中套餐
    /* async checkPackageList (list) {
      this.loadingTable = true
      let dataList = []
      let packageIds = []
      let groupIds = []
      if (list.length === 1) {
        for (let index = 0; index < list.length; index++) {
          const element = list[index]
          let { data } = await IndividualRegistrationService.findItemGroup({
            sex: this.inputForm.archiveDTO.sex,
            id: element.id
          })
          if (data.length > 0) {
            let newList = []
            for (let index = 0; index < data.length; index++) {
              const group = data[index]
              let { discount } = this.dataList.find(item => item.id === group.id) || { discount: 10 }
              groupIds.push(group.id)
              newList.push({
                ...group,
                discount: discount || element.discount, // 折扣 必需
                amountPaid: this.setRadix(group.price, 3), // 现价（实收金额） 必需
                amountReceivable: this.setRadix(group.price, 3), // 原价（应收金额） 必需
                packageId: element.id, // 套餐ID 必需
                packageName: element.packageName, // 套餐名称
                id: group.id, // 组合项目ID 必需
                payType: '0', // 支付类型
                typeOther: true,
                deptId: group.dept.id
              })
            }
            dataList = newList
          }
          packageIds.push(element.id)
        }
        this.groupIds = groupIds
        // 【套餐id】
        this.packageIds = packageIds
        // 数组对象去重【组合项目】
        this.dataList = [...dataList, ...this.dataList]
      } else if (list.length > 1) {
        for (let index = 0; index < list.length; index++) {
          const element = list[index]
          let { data } = await IndividualRegistrationService.findItemGroup({
            sex: this.inputForm.archiveDTO.sex,
            id: element.id
          })
          if (data.length > 0) {
            let newList = []
            for (let index = 0; index < data.length; index++) {
              const group = data[index]
              let { discount } = this.dataList.find(item => item.id === group.id) || { discount: 10 }
              groupIds.push(group.id)
              newList.push({
                ...group,
                discount: discount || element.discount, // 折扣 必需
                amountPaid: this.setRadix(group.price, 3), // 现价（实收金额） 必需
                amountReceivable: this.setRadix(group.price, 3), // 原价（应收金额） 必需
                packageId: element.id, // 套餐ID 必需
                packageName: element.packageName, // 套餐名称
                id: group.id, // 组合项目ID 必需
                payType: '0', // 支付类型
                typeOther: true,
                deptId: group.dept.id
              })
            }
            dataList = [...newList, ...dataList]
          }
          packageIds.push(element.id)
        }
        this.groupIds = this.removeDuplicates([...this.groupIds, ...groupIds])
        // 数组去重【套餐id】
        let uniqueArr = this.removeDuplicates([...this.packageIds, ...packageIds])
        this.packageIds = uniqueArr
        // 数组对象去重【组合项目】
        let uniqueArrID = this.uniqueById([...this.dataList, ...dataList], 'id')
        this.dataList = uniqueArrID
      } else {
        this.packageIds = []
        this.dataList = this.dataList.filter(item => !item.packageId) || []
      }

      // 计算总单价，总现价
      this.handlerNumSum()
    }, */
    async checkPackageList (list) {
      this.loadingTable = true
      let dataList = []
      let packageIds = []
      for (let index = 0; index < list.length; index++) {
        const element = list[index]
        let {data} = await IndividualRegistrationService.findItemGroup({
          sex: this.inputForm.archiveDTO.sex,
          id: element.id
        })
        if (data.length > 0) {
          for (let index = 0; index < data.length; index++) {
            const group = data[index]
            let {discount} = this.dataList.find(item => item.id === group.id) || {discount: element.discount}
            dataList.push({
              ...group,
              discount: discount || element.discount, // 折扣 必需
              amountPaid: this.setRadix(group.price * (discount / 10), 2), // 现价（实收金额） 必需
              amountReceivable: this.setRadix(group.price, 3), // 原价（应收金额） 必需
              packageId: element.id, // 套餐ID 必需
              packageName: element.packageName, // 套餐名称
              id: group.id, // 组合项目ID 必需
              payType: '0', // 支付类型
              typeOther: true,
              deptId: group.dept.id,
              isYjItem: false // 延检标识
            })
          }
        }
        packageIds.push(element.id)
      }
      let projectList = this.dataList.filter(item => !item.packageId) || []
      this.dataList = [...dataList, ...projectList]
      // this.groupIds = this.dataList.map(item => item.id)
      this.packageIds = packageIds
      // 计算总单价，总现价
      this.handlerNumSum()
    },
    // 单项组合(选中列表， 选中id， 取消选中id【用于套餐和问卷的选中】)
    checkProjectList ({list, ids}) {
      this.loadingTable = true
      let newList = []
      if (list.length > 0) {
        let isPackage = this.dataList.find(item => item.packageId)
        for (let index = 0; index < list.length; index++) {
          const group = list[index]
          let discount = isPackage ? 10 : this.inputForm.recordDTO.discount
          let {
            isYjItem
          } = this.dataList.find(item => !item.packageId && item.id === group.id) || {discount: 10, isYjItem: false}
          newList.push({
            ...group,
            discount: discount, // 折扣 必需
            amountPaid: this.setRadix(group.price * discount / 10, 2), // 现价（实收金额） 必需
            amountReceivable: this.setRadix(group.price, 3), // 原价（应收金额） 必需
            packageId: '', // 套餐ID 必需
            packageName: '', // 套餐名称
            id: group.id, // 组合项目ID 必需
            payType: '0', // 支付类型
            typeOther: true,
            deptId: group.deptId,
            isYjItem: isYjItem // 延检标识
          })
        }
      }
      let packageList = this.dataList.filter(item => item.packageId) || []
      this.dataList = [...newList, ...packageList]
      this.groupIds = ids
      // 计算总单价，总现价
      this.handlerNumSum()
    },
    // 问卷-关联项目检查
    questionProject (list) {
      let dataList = []
      let groupIds = []
      if (list.length > 0) {
        let newList = []
        for (let index = 0; index < list.length; index++) {
          const group = list[index]
          groupIds.push(group.id)
          newList.push({
            ...group,
            discount: 10, // 折扣 必需
            amountPaid: this.setRadix(group.price, 3), // 现价（实收金额） 必需
            amountReceivable: this.setRadix(group.price, 3), // 原价（应收金额） 必需
            packageId: '', // 套餐ID 必需
            packageName: '', // 套餐名称
            id: group.id, // 组合项目ID 必需
            payType: '0', // 支付类型
            typeOther: true,
            deptId: group.dept.id,
            isYjItem: false // 延检标识
          })
        }
        dataList = [...newList, ...dataList]
      }
      let projectList = this.dataList.filter(item => !item.packageId) || []
      let packageList = this.dataList.filter(item => item.packageId) || []
      let uniqueArrID = this.uniqueById([...projectList, ...dataList], 'id')
      this.groupIds = uniqueArrID.map(item => item.id)
      this.dataList = [...uniqueArrID, ...packageList]
      // 计算总单价，总现价
      this.handlerNumSum()
    },
    // 问卷-提交
    questionSave (val) {
      this.inputForm.questionnaire = val
    },
    // 数组去重
    removeDuplicates (arr) {
      return [...new Set(arr)]
    },
    // 数组对象根据id去重

    uniqueById (arr, key) {
      /* const result = []
      const allIds = []
      const repeatIds = []
      const repeat = []

      for (let index = 0; index < arr.length; index++) {
        const element = arr[index]
        if (!allIds.includes(element[key])) {
          allIds.push(element[key])
        }
      }
      for (const item of arr) {
        if (allIds.includes(item[key]) && item.isYjItem === true) {
          repeat.push(item)
          repeatIds.push(item[key])
        }
      }
      for (const item of arr) {
        if (!repeatIds.includes(item[key])) {
          result.push(item)
        }
      }
      // console.log(result)
      return [...repeat, ...result] */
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
    // 删除组合项目
    handleDelete (type, index) {
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        if (type === 'check') {
          this.loadingTable = true
          let CheckboxRecords = this.$refs.packageTable.getCheckboxRecords()
          for (let i = 0; i < CheckboxRecords.length; i++) {
            let element = CheckboxRecords[i]
            index = this.dataList.findIndex(item => (element.packageId === item.packageId) && (item.id === element.id))
            this.delRow(index)
          }
        } else {
          this.delRow(index)
        }
      })
    },
    delRow (index) {
      this.packageCheckboxRecords = []
      this.dataList.splice(index, 1)
      this.packageIds = (this.dataList.filter(item => item.packageId) || []).map(item => item.packageId)
      this.groupIds = (this.dataList.filter(item => !item.packageId) || []).map(item => item.id)
      this.handlerNumSum()
    },
    // 套餐选中用于删除
    handleCheckboxChange ({records}) {
      this.packageCheckboxRecords = records
    },
    // 套餐全选用于删除
    handleCheckAll ({records}) {
      this.packageCheckboxRecords = records
    },
    // 个人数据保存
    doSubmit () {
      if (this.dataList.length === 0) {
        this.$message.warning('请选择体检项目！')
        return
      } else if (this.dataList.length > 0) {
        // 创建一个空对象用于存储重复元素
        const duplicates = {}

        // 遍历数组，将重复元素存储在 duplicates 对象中
        for (let index = 0; index < this.dataList.length; index++) {
          const element = this.dataList[index]

          if (duplicates[element.groupName]) {
            duplicates[element.groupName].push(index + 1)
          } else {
            duplicates[element.groupName] = [index + 1]
          }
        }
        let msg = ''
        // 输出重复元素
        for (const id in duplicates) {
          if (duplicates[id].length > 1) {
            msg += `<div>组合名称为 <b>${id}</b>的重复序号：<b>${duplicates[id].toString()}</b></div>`
          }
        }
        if (msg) {
          this.$notify({
            title: '请删除多余的重复项',
            dangerouslyUseHTMLString: true,
            message: msg,
            type: 'warning',
            duration: 6000
          })
          return
        }
      }
      // eslint-disable-next-line no-unreachable
      this.loadingForm = true
      this.loadingTable = true
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          let dataList = []
          for (let index = 0; index < this.dataList.length; index++) {
            const element = this.dataList[index]
            let payState = 0
            if (Object.keys(this.payStateObj).includes(element.id)) {
              payState = this.payStateObj[element.id]
            }

            dataList.push({
              amountReceivable: element.amountReceivable, // 应收金额 必需
              discount: element.discount, // 折扣 必需
              amountPaid: element.amountPaid, // 实收金额 必需
              packageId: element.packageId, // 套餐ID 必需
              id: element.id, // 组合项目ID 必需
              payType: '0', // 支付类型,
              dept: {id: element.deptId || element.dept.id},
              payState: payState
            })
          }

          IndividualRegistrationService.individualRegistration({
            ...this.lodash.omit(
                this.inputForm,
                'groupExDTOList'
            ),
            groupExDTOList: dataList
          }).then(({data}) => {
            this.$message.success(data)
            // 从个人档案进入不调用 个人登记的bus事件
            if (this.openUrl !== 'FILELIST') {
              // 初始化列表数据
              this.$bus.$emit('REDRESHLIST')
            }
            this.$emit('refreshDataList')
            if (this.method === 'add') {
              this.init()
            }
            this.loadingForm = false
            this.loadingTable = false
          }).catch(() => {
            this.loadingForm = false
          })
        } else {
          this.loadingForm = false
          this.loadingTable = false
        }
      })
    },
    // 限制小数位
    changeInputPt2 (e, i, l = 0, type) {
      if (e.target.value === '') {
        e.target.value = 10
        return
      }
      let getDiscountNum = 10
      let getDiscountText = 10
      if (type === 'all') {
        getDiscountNum = this.userInfo.begMoney || 10
        getDiscountText = '总折扣'
      } else {
        getDiscountNum = type ? (this.userInfo.tcMoney || 10) : (this.userInfo.zhMoney || 10)
        getDiscountText = type ? '套餐项目' : '组合项目'
      }
      let value = e.target.value
      if (e.target.value < getDiscountNum) {
        this.$message.warning(`折扣权限不足,当前你${getDiscountText}能够打折的最大折扣为:${getDiscountNum}折!`)
        e.target.value = getDiscountNum
        this.handlerNumSum()
        return
      }
      if (e.target.value.indexOf('.') >= 0) {
        value = e.target.value.substring(0, e.target.value.indexOf('.') + i)
      }
      if (l > 0) {
        e.target.value = value >= 10 ? 10 : value.substring(0, l)
      } else {
        e.target.value = value
      }
    },
    // 限制小数位
    handlerNumChange: debounce(function (type, index, packageName) {
      let getDiscountNum = 10
      let getDiscountText = 10
      if (packageName === 'all') {
        getDiscountNum = this.userInfo.begMoney || 10
        getDiscountText = '总折扣'
      } else {
        getDiscountNum = packageName ? (this.userInfo.tcMoney || 10) : (this.userInfo.zhMoney || 10)
        getDiscountText = packageName ? '套餐项目' : '组合项目'
      }
      if (type === 'row') {
        if (this.dataList[index].discount < getDiscountNum) {
          this.dataList[index].discount = this.dataList[index].discount <= getDiscountNum ? getDiscountNum : this.dataList[index].discount
          this.$message.warning(`折扣权限不足,当前你${getDiscountText}能够打折的最大折扣为:${getDiscountNum}折!`)
          return
        }

        // 原价 * 折扣（折扣取整，否则计算有误）
        let amountPaid = this.dataList[index].amountReceivable * (this.dataList[index].discount * 10)
        amountPaid = amountPaid / 100
        // 现价保留两位小数
        this.dataList[index].amountPaid = this.setRadix(amountPaid, 3)
      } else {
        if (this.inputForm.recordDTO.discount < getDiscountNum) {
          this.inputForm.recordDTO.discount = this.inputForm.recordDTO.discount <= getDiscountNum ? getDiscountNum : this.inputForm.recordDTO.discount
          this.$message.warning(`折扣权限不足,当前你${getDiscountText}能够打折的最大折扣为:${getDiscountNum}折!`)
          return
        }
        for (let i = 0; i < this.dataList.length; i++) {
          const element = this.dataList[i]
          // 整体赋值折扣价
          element.discount = this.inputForm.recordDTO.discount
          // 原价 * 折扣（折扣取整，否则计算有误）
          let amountPaid = element.amountReceivable * (element.discount * 10)
          amountPaid = amountPaid / 100
          element.amountPaid = this.setRadix(amountPaid, 3)
        }
      }
      this.handlerNumSum()
    }, 100),
    setRadix (e, i) {
      return (Math.round(e * 100) / 100).toFixed(2)
      e = (typeof e) === 'number' ? e.toString() : e
      if (e.indexOf('.') >= 0) {
        let length = e.split('.')[1].length === 1 ? '0' : ''
        e = e.substring(0, e.indexOf('.') + i) + length
      } else {
        e = e + '.00'
      }
      return e
    },
    // 计算原价，现价
    handlerNumSum () {
      let amountReceivable = 0 // 现价
      let amountPaid = 0 // 原价

      for (let i = 0; i < this.dataList.length; i++) {
        amountReceivable += this.dataList[i].amountReceivable * 1
        amountPaid += this.dataList[i].amountPaid * 1
      }

      this.inputForm.recordDTO.amountReceivable = this.setRadix(amountReceivable, 3)
      this.inputForm.recordDTO.amountPaid = this.setRadix(amountPaid, 3)
      this.loadingTable = false
    },
    // 文本框不允许拖拽
    handleDragOver (event) {
      event.preventDefault()
    },
    handleDrop (event) {
      event.preventDefault()
      // const text = event.dataTransfer.getData('text/plain')
      // this.inputValue += text
    },
    // 获取延检项目
    async handleYjItem () {
      let {data} = await IndividualRegistrationService.getYjItemGroup({id: this.inputForm.archiveDTO.id})
      if (data.length > 0) {
        this.$confirm(`当前用户有${data.length}项延检项目，是否需要在此次进行检查?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          let dataList = []
          data.forEach(group => {
            dataList.push({
              ...group,
              discount: 10, // 折扣 必需
              amountPaid: this.setRadix(group.price, 3), // 现价（实收金额） 必需
              amountReceivable: this.setRadix(group.price, 3), // 原价（应收金额） 必需
              packageId: '', // 套餐ID 必需
              packageName: '', // 套餐名称
              id: group.id, // 组合项目ID 必需
              payType: '0', // 支付类型
              typeOther: true,
              deptId: group.deptId,
              isYjItem: true // 延检标识
            })
          })
          let projectList = this.dataList.filter(item => !item.packageId) || []
          let packageList = this.dataList.filter(item => item.packageId) || []
          let uniqueArrID = this.uniqueById([...projectList, ...dataList], 'id')
          this.groupIds = uniqueArrID.map(item => item.id)
          this.dataList = [...uniqueArrID, ...packageList]
        }).catch(() => {
        })
      }
    },
    /* launchExe () {
      // 检查exe程序是否已经启动
      if (this.isExeRunning()) {
        console.log('Exe program is already running, skipping launch.')
        return
      }

      // 启动exe程序
      const exePath = path.join(__dirname, 'path/to/your/exe/program.exe')
      const child = spawn(exePath, [], { detached: true, stdio: 'ignore' })
      child.unref()

      // 标记exe程序已经启动
      this.markExeRunning()
    },

    isExeRunning () {
      // 在这里实现检查exe程序是否已经启动的逻辑
      // 例如,可以检查是否存在一个标记文件或使用进程间通信
      return false // 示例中假设exe程序未启动
    },

    markExeRunning () {
      // 在这里实现标记exe程序已经启动的逻辑
      // 例如,创建一个标记文件或发送进程间通信
    }, */
    readIdCard () {
      this.init()
      const ws = new WebSocket('ws://127.0.0.1:8081')
      ws.onopen = () => {
        ws.send('DK_T10|')
      }
      ws.onmessage = (event) => {
        let data = JSON.parse(event.data)
        console.log(data,'读取的数据')
        if (data.messageType === '2') {
          this.idCardName = data.idCardName
          this.inputForm.archiveDTO.idCard = data.idCardNumber
          this.changeIdCard(this.inputForm.archiveDTO.idCard)
          this.inputForm.archiveDTO.photo = 'data:image/png;base64,' + data.picture
          this.inputForm.archiveDTO.nation = data.idNation
          console.log(this.inputForm.archiveDTO.photo, '图片base64')
        }
      }
      ws.onclose = () => {}
    },
    queryTheLatest () {
      this.loadingForm = true
      this.loadingTable = true
      let num = 1
      let timer = setInterval(async () => {
        if (num > 5) {
          this.$message.error('读取失败，请再次读取')
          clearInterval(timer)
          this.loadingForm = false
          this.loadingTable = false
        } else {
          let {data} = await IndividualRegistrationService.queryTheLatest()
          if (data) {
            if (data.state === '1') {
              this.idCardName = data.idCardName
              this.inputForm.archiveDTO.idCard = data.idCardNumber
              this.changeIdCard(this.inputForm.archiveDTO.idCard)
              this.inputForm.archiveDTO.photo = 'data:image/png;base64,' + data.picture
              this.$message.success('读取成功!')
            } else if (data.state === '0') {
              this.$message.error(data.errorMsg)
            }
            clearInterval(timer)
            this.loadingForm = false
            this.loadingTable = false
          } else {
            num++
          }
        }
      }, 1000)
    }
  },
  beforeDestroy () {
    if (this.eventSource) {
      this.eventSource.close() // 在组件销毁前关闭EventSource连接
    }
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
}

.individual-index-content {
  background-color: #fff;
  padding: 16px;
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

<style lang="scss" scoped>
.individual-progress {
  height: 40px;
  width: 100%;
  padding: 0 20px;
  margin-bottom: 16px;
}

.individual-progress-item {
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
        width: 41px;
        height: 41px;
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

.individual-progress-item {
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

<style lang="scss" scoped>
.individual-form {
  padding: 0 0 16px;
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

<style lang="scss">
.individual-content-btns {
  .el-button {
    margin: 0 0 10px 10px;
  }
}

.individual-form-form {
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
.individual-table {
  margin: 6px 0 16px;
  padding: 16px;
  background-color: #f8faff;
  border-radius: 8px;
}

.individual-table-prompt {
  padding: 10px 16px;
  color: #868686;
  font-size: 14px;
  margin: 0 0 16px;
}

.individual-table-summarize {
  margin-top: 16px;
  color: #242424;

  & div {
    margin-left: 20px;
  }
}

.summarize-value-weight {
  font-weight: 600;
}

.summarize-value-orange {
  color: #ff9900;
}

.summarize-value-blue {
  color: #0243ff;
}
</style>

<style lang="scss" scoped>
.individual-prompt {
  padding: 16px 16px 0;
  color: #868686;
  font-size: 14px;

  & div {
    margin-bottom: 16px;
  }
}
</style>


