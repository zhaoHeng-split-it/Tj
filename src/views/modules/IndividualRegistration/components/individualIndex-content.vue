<template>
  <div
          :style="{ '--width': width ? '0' : '300px' }"
          :class="[
      sidebarFoldIndividualRegistration ? 'close-style' : 'open-style',
      width ? '' : 'padding-style'
    ]"
          class="height-100 transition individualIndex-content"
  >
    <div class="individual-index-content width-100 height-100" v-loading="gloabLoading">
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
            <div class="individual-form-img">
              <div @click="getUserPhoto">
                <img
                  v-if="!inputForm.archiveDTO.photo"
                  class="width-100 height-100"
                  src="@/assets/img/portrait_default.png"
                  alt=""
                />
                <img
                  v-else
                  :src="inputForm.archiveDTO.photo"
                  alt=""
                  class="width-100 height-100"
                />
              </div>
              <el-button style="width: 80px;margin: 0 40px;" type="primary" size="mini" @click.stop="selectImg">手动上传</el-button>
              <input accept=".jpg, .jpeg, .png" @change="getSelectImgBase64" type="file" style="display: none" ref="selectImage"/>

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
                          v-model="inputForm.recordDTO.tjType"
                          placeholder="请选择"
                          style="width: 100%"
                  >
                    <el-option
                            v-for="item in $dictUtils.getDictList('DICT_TJ_TYPE_NO_65_AND_ZYB')"
                            :key="item.value"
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
              <el-col :span="8">
                <el-form-item
                        prop="archiveDTO.idType"
                        label="证件类型"
                        :rules="[
                    {
                      required: true,
                      message: '证件类型不能为空',
                      trigger: 'change'
                    }
                  ]"
                >
                  <el-select
                    v-model="inputForm.archiveDTO.idType"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in $dictUtils.getDictList('tj_id_type')"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col
                      :span="8"
                      class="readonly"
              >
                <el-form-item
                        prop="archiveDTO.idCard"
                        label="证件号"
                        :rules="[
                    {
                      required: true,
                      message: '证件号不能为空',
                      trigger: 'change'
                    },
                    inputForm.archiveDTO.idType === '01' ?
										{ validator: validator.isCardId, trigger: 'blur' } : {}
                  ]"
                >
                  <el-tooltip
                          class="item"
                          effect="dark"
                          content="可根据证件号获取【历次体检记录】"
                          placement="top-end"
                  >
                    <el-input
                            @blur="idCardBlur"
                            v-model="inputForm.archiveDTO.idCard"
                            placeholder="请填写证件号"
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
                        :rules="[{
                            required: individualIndexConfig.requiredFelid && individualIndexConfig.requiredFelid.includes('mobile'),
                            message: '手机号码不能为空',
                            trigger: 'change'
                             },
                             {
                              validator: validator.isMobile,
                              trigger: 'blur'
                             }]">
                  <el-input
                          v-model="inputForm.archiveDTO.mobile"
                          placeholder="请填写手机号码"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8" >
                <el-form-item label="民族" prop="archiveDTO.nation" :rules="[
                    {
                      required: individualIndexConfig.requiredFelid && individualIndexConfig.requiredFelid.includes('nation'),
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
                            prop="recordDTO.contentOfConcern"
                            label="特别关注"
                    >
                        <el-radio-group v-model="inputForm.recordDTO.contentOfConcern">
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
                          clearable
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
              <el-col :span="8" v-if="individualIndexConfig.isShowCompany">
                <el-form-item
                    prop="recordDTO.companyName"
                    label="单位名称"
                    :rules="[
                    {
                      required: individualIndexConfig.requiredFelid && individualIndexConfig.requiredFelid.includes('companyName'),
                      message: '单位名称不能为空',
                      trigger: 'change'
                    }
                  ]"
                >
                  <el-input
                      v-model="inputForm.recordDTO.companyName"
                      placeholder="请填写单位名称"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8" v-if="individualIndexConfig.isShowCompanySelect">
                <el-form-item
                  prop="recordDTO.com.id"
                  label="单位名称"
                  :rules="[{
                      required: individualIndexConfig.requiredFelid && individualIndexConfig.requiredFelid.includes('companyName'),
                      message: '单位名称不能为空',
                      trigger: 'change'
                    }]"
                >
                  <GridSelect
                    ref="GridSelect"
                    title="选择单位"
                    placeholder="选择单位"
                    labelName = 'name'
                    labelValue = 'id'
                    :value = "inputForm.recordDTO.com.id"
                    size="small"
                    :limit = '1'
                    @getValue='getComValue'
                    :columns="[
            {
              prop: 'name',
              label: '单位名称'
            }, {
              prop: 'code',
              label: '单位编号'
            }
          ]"
                    :searchs="[
            {
              prop: 'name',
              label: '单位名称'
            }
          ]"
                    dataListUrl="/company/company/list"
                    queryEntityUrl="/company/company/queryById"
                  ></GridSelect>
                  <!--                  <el-input-->
                  <!--                          v-model="inputForm.archiveDTO.employerName"-->
                  <!--                          placeholder="请填写用人单位名称"-->
                  <!--                  ></el-input>-->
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
                  v-if="method && !['add', 'copy'].includes(method)"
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
                v-if="method && !['add', 'copy'].includes(method)"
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
                v-if="method && !['add', 'copy'].includes(method) && hiddenDel"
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
        <el-button
          class="btn-style"
          v-noMoreClick
          type="primary"
          v-if="inputForm.recordDTO.id"
          size="small"
          @click="initCopy()"
        >复制登记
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
          class="custom-button"
                v-noMoreClick
                type="primary"
                size="small"
                v-if="inputForm.recordDTO.id"
                @click="printReport()"
        >打印导检单
        </el-button>
        <el-button
          type="primary"
          class="custom-button"
          size="small"
          v-if="inputForm.recordDTO.id"
          @click="printBill(5)"
        >打印收费单</el-button
        >
        <el-button
          type="primary"
          class="custom-button"
          size="small"
          v-if="inputForm.recordDTO.id"
          @click="printBill(6)"
        >打印申请单</el-button
        >
        <el-button class="btn-style"
          v-noMoreClick
          type="primary"
          size="small"
          v-if="method != 'view'"
          style="background: #1ed49d; border-color: #1ed49d"
          @click="recalculate()">重新计算</el-button>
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
<!--            <el-button-->
<!--                    class="btn-style"-->
<!--                    v-noMoreClick-->
<!--                    type="primary"-->
<!--                    size="small"-->
<!--                    @click="intelligence"-->
<!--            >智能推荐-->
<!--            </el-button>-->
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
                <el-input-number
                  style="width: 100px"
                  size="mini"
                  :min="0"
                  :max="10"
                  :step="0.1"
                  :disabled="step != 0 || !scope.row.isDiscount || scope.row.isDiscount === '0' || scope.row.amountReceivable === '0'"
                  v-model="scope.row.discount"
                  @change="handlerNumChange(scope.row)"
                ></el-input-number>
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
                        :disabled="step != 0 || scope.row.payState === '1'"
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
            <span>{{inputForm.recordDTO.discount}}</span>
<!--            <el-input-number-->
<!--              style="width: 100px"-->
<!--              size="mini"-->
<!--              :min="0"-->
<!--              :max="10"-->
<!--              :step="0.1"-->
<!--              :disabled="step != 0"-->
<!--              v-model="inputForm.recordDTO.discount"-->
<!--              @change="handlderTotalDiscount"-->
<!--            ></el-input-number>-->
          </div>
          <div>
            <span class="summarize-title">现价 ：</span><span
                  class="summarize-value summarize-value-blue summarize-value-weight">
                  <el-input
                          style="margin-left: 0; width: 120px"
                          size="mini"
                          :disabled="step != 0"
                          v-model="inputForm.recordDTO.amountPaid"
                          @blur="changeListdiscount"
                  ></el-input>
<!--            {{-->
<!--              inputForm.recordDTO.amountPaid-->
<!--            }}-->
          </span>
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
    <individualIndexPreviousRecord @useHistoryItem="useHistoryItem" ref="individualIndexPreviousRecord"/>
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

import validate, {isMoney} from '@/utils/validate'

import IndividualRegistrationService from '@/api/IndividualRegistration/IndividualRegistrationService'
import personnelRecordService from '@/api/personnelRecord/personnelRecordService'

import openCamera from './openCamera'
import reportComponent from '@/components/reportComponent'
import GridSelect from '@/components/gridSelect/index.vue'
import { showMask } from "@/utils/globalMask";

export default {
  components: {
    individualIndexOtherInfo,
    individualIndexQuestion,
    individualIndexPackage,
    individualIndexProject,
    individualIndexPreviousRecord,
    tjStep,
    openCamera,
    reportComponent,
    GridSelect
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
      adjustPricesMsg: '',
      gloabLoading: false,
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
          tjType: '', // 体检类型
          archiveId: '', // 人员档案ID
          isCom: '0', // 体检分类
          isreexamine: '0', // 复查
          tjCardId: '', // 体检卡
          isFirst: '0', // 优先出报告
          remarks: '', // 备注
          discount: 10, // 折扣
          amountReceivable: 0, // 现价
          amountPaid: 0, // 原价
          tjState: '',
          contentOfConcern: '0',
          companyName: '', // 单位名称
          com: {
            id: ''
          }
        },
        archiveDTO: {
          id: '',
          idType: '01',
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
      idCardName: '',
      // 个人收费项目支付状态
      payStateObj: {},
      individualIndexConfig: {
        requiredFelid: '',    // 必填字段
        isShowCompany: false,   // 显示手输单位
        isShowCompanySelect: false    // 显示选择单位
      }
    }
  },
  mounted () {
    // 档案管理页面新增体检
    this.$bus.$on('FILELIST', (payload = {}) => {
      this.openUrl = 'FILELIST'
      this.typeDisabled = JSON.parse(payload.disabled)
      this.inputForm.recordDTO.archiveId = payload.id
      this.getFile(payload.id)
    })
  },
  activated () {
    this.getConfig()
    // 清除（销毁）bus事件
    this.$bus.$off('QUERYBYID')
    this.$bus.$off('FILELIST')
    // this.$bus.$off('COPYREGIST')
    // 个人登记页面打开事件
    this.$bus.$on('QUERYBYID', (payload = {}) => {
      this.openUrl = 'QUERYBYID'
      this.method = payload.method
      this.init()
      if (payload.id) {
        this.loadingForm = true
        this.loadingTable = true
        this.getData(payload.id)
      }
    })
    // 复制登记
    this.$bus.$on('COPYREGIST', (data) => {
      console.log(data)
      this.copyRegist(data)
    })
  },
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
    handlderTotalDiscount () {
      // inputForm.recordDTO.discount
      this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        method: 'get',
        params: {
          amounts: `${this.inputForm.recordDTO.amountReceivable},${this.inputForm.recordDTO.discount},0.1`,
          type: '2'
        }
      }).then(({ data }) => {
        this.inputForm.recordDTO.amountPaid = data
        this.changeListdiscount()
      })
    },
    getComValue (val) {
      this.inputForm.recordDTO.com.id = val.id
      this.inputForm.recordDTO.companyName = val.name
    },
    // 获取配置
    getConfig () {
      this.$http({
        url: '/config/configItem/get',
        method: 'get',
        params: {
          code: 'individualConfig'
        }
      }).then(({data}) => {
        this.individualIndexConfig = this.recover(this.individualIndexConfig, data)
      })
    },
    // 重新计算
    recalculate () {
      this.$http({
        url: '/common/registration/getItemGroupByRecord',
        method: 'get',
        params: {
          id: this.inputForm.recordDTO.id
        }
      }).then(async ({data: itemGroups}) => {  // 重命名避免变量冲突
        // 使用for...of循环替代forEach以支持await
        for (const item of this.dataList) {
          const matchedItem = itemGroups.find(d => d.id === item.id)
          if (matchedItem && (item.amountReceivable != matchedItem.price)) {
            item.amountReceivable = matchedItem.price
            item.price = matchedItem.price
            // 正确处理异步请求
            try {
              const response = await this.$http({
                url: '/cost/tjPersonalCost/calculateAmount',
                method: 'get',
                params: {
                  amounts: `${matchedItem.price},${item.discount},0.1`,
                  type: '2'
                }
              })
              // 赋值接口返回的数据
              item.amountPaid = response.data
            } catch (error) {
              item.amountPaid = 0  // 错误时给个默认值，避免undefined
            }
            item.isDiscount = matchedItem.isDiscount
          }
        }
        // 确保所有异步操作完成后再执行后续方法
        this.handlerNumSum()
        this.handlerAmountPaid()
        this.amountPaidChange()
      }).catch(error => {
        console.error('获取项目组数据失败:', error)
      })
    },
    /**
     * 2025/9/3 16:57
     * 作者：赵小赵先生
     * 行折扣修改
     **/
    async handlerNumChange (row) {
      if (row.discount < this.userInfo.zhMoney) {
        this.adjustPricesMsg = '折扣权限不足，当前用户折扣上限为：' + this.userInfo.zhMoney
        this.$message.error(this.adjustPricesMsg)
        return
      } else {
        this.adjustPricesMsg = ''
      }
      let {data} = await this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        method: 'get',
        params: {
          amounts: row.price + ',' + row.discount + ',' + '0.1',
          type: '2'
        }
      })
      row.amountPaid = data
      this.handlerAmountPaid()
    },
    /**
     * 2025/8/7 15:23
     * 作者：赵小赵先生
     * 计算总价格
     **/
    async handlerNumSum () {
      if (!this.dataList.length) {
        this.inputForm.recordDTO.amountReceivable = 0
        return
      }
      let {data} = await this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        method: 'get',
        params: {
          amounts: this.dataList.map(item => item.price).join(','),
          type: '1'
        }
      })
      this.inputForm.recordDTO.amountReceivable = data
      // this.handlerAmountPaid()
    },
    /**
     * 2025/8/7 15:46
     * 作者：赵小赵先生
     * 计算现价 列表现价求和
     **/
    async handlerAmountPaid () {
      if (!this.dataList.length) {
        this.inputForm.recordDTO.amountPaid = 0
        return
      }
      let { data } = await this.$http({
        url: '/cost/tjPersonalCost/calculateAmount',
        method: 'get',
        params: {
          amounts: this.dataList.map(item => item.amountPaid).join(','),
          type: '1'
        }
      })
      this.inputForm.recordDTO.amountPaid = data
      // this.amountPaidChange()
    },
    /**
     * 2025/8/7 15:19
     * 作者：赵小赵先生
     * 改变现价 计算折扣
     **/
    async amountPaidChange () {
      let val = this.inputForm.recordDTO.amountPaid
      // 判断整数、两位小数
      if (!this.inputForm.recordDTO.amountReceivable) {
        this.inputForm.recordDTO.discount = 10
        return
      }
      if (isMoney(val)) {
        let { data } = await this.$http({
          url: '/cost/tjPersonalCost/calculateAmount',
          method: 'get',
          params: {
            // 算出的值*10 为当前折扣 因此方法为除法算法  因此 除0.1  即 0.5*10 = 0.5 / 0.1
            amounts: val + ',' + this.inputForm.recordDTO.amountReceivable + ',' + '0.1',
            type: '3'
          }
        })
        this.inputForm.recordDTO.discount = data
        // this.handlerAmountPaid()
        // this.changeListdiscount()
      } else {
        this.$message.error('请输入整数或两位小数')
      }
    },
    /**
     * 2025/8/7 15:59
     * 作者：赵小赵先生
     * 改变总折扣计算细项现价
     **/
    changeListdiscount () {
      if (this.inputForm.recordDTO.amountPaid > this.inputForm.recordDTO.amountReceivable) {
        this.adjustPricesMsg = '现价不可超出原价'
        this.$message.error('现价不可超出原价')
        return
      }
      if (!isMoney(this.inputForm.recordDTO.amountPaid)) {
        this.adjustPricesMsg = '现价应为整数或两位小数'
        this.$message.error('现价应为整数或两位小数')
        return
      }
      if (!this.dataList.length) return
      this.$http({
        url: '/cost/tjPersonalCost/adjustPrices',
        method: 'post',
        data: {
          newTotalPrice: this.inputForm.recordDTO.amountPaid,
          inputParam: this.dataList.map((item) => {
            return {
              name: item.id,
              price: item.amountReceivable,
              discountAllowed: item.isDiscount
            }
          })
        }
      }).then(({data}) => {
        if (data.success) {
          this.adjustPricesMsg = ''
          const convertToIdKeyObject = (data) => {
            const result = {}
            data.forEach(item => {
              result[item.name] = item
            })
            return result
          }
          const convertedData = convertToIdKeyObject(data.data)
          this.dataList.forEach((item) => {
            item.discount = convertedData[item.id].discount
            item.amountPaid = convertedData[item.id].adjustedPrice
          })
          // 重新计算总折扣
          this.amountPaidChange()
        } else {
          this.$message.error(data.msg)
          this.adjustPricesMsg = data.msg
        }
      }).catch((err) => {
        console.error(err)
      })
    },
    /**
     * 2025/6/12 10:55
     * 作者：赵小赵先生
     * 从体检人员管理进入
     **/
    formPersonnelManagement (method, id) {
      this.loadingForm = true
      this.loadingTable = true
      this.method = method
      if (id) {
        if (method === 'copy') {
          this.loadingForm = false
          this.loadingTable = false
          // 这儿id其实是一个inputForm对象
          this.copyRegist(id)
        } else {
          this.resetData()
          this.$refs.inputForm.resetFields()
          this.getData(id)
        }
      } else {
        this.init()
        this.loadingForm = false
        this.loadingTable = false
      }
    },
    /**
     * 2025/6/11 14:03
     * 作者：赵小赵先生
     * 选择照片
     **/
    selectImg (e) {
      this.$refs.selectImage.click()
    },
    /**
     * 2025/6/11 14:24
     * 作者：赵小赵先生
     * 选择图片后将图片转为base64
     **/
    getSelectImgBase64 (event) {
      const file = event.target.files[0]
      if (!file) return
      // 确保文件是图片类型
      if (!file.type.match('image.*')) {
        alert('请选择图片文件')
        return
      }
      // 创建 FileReader 对象读取文件
      const reader = new FileReader()
      // 读取完成后的回调
      reader.onload = (e) => {
        // 将结果保存到组件数据中
        this.inputForm.archiveDTO.photo = e.target.result
      }
      // 开始读取文件内容，结果将以 DataURL (base64) 形式返回
      reader.readAsDataURL(file)
    },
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
          this.getData(this.inputForm.recordDTO.id)
        })
      })
    },
    printBill (type) {
      this.$refs.reportComponent.init({
        type: type,
        recordId: this.inputForm.recordDTO.id,
        title: '打印' + (type === 5 ? '收费' : '申请') + '单'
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
      this.method = 'add'
      this.resetData()
      this.$refs.inputForm.resetFields()
      if (['add', 'copy'].includes(this.method)) {
        this.inputForm.recordDTO.tjDate = this.moment(new Date()).format('YYYY-MM-DD')
        this.inputForm.recordDTO.tjType = this.$route.query.tj_type
      }
    },
    initCopy () {
      // 存储已选择的组合项目
      let inputForm = JSON.parse(JSON.stringify(this.inputForm))
      this.init()
      this.method = 'copy'
      this.dataList = JSON.parse(JSON.stringify(inputForm.groupExDTOList))
      this.packageIds = inputForm.groupExDTOList.map(item => item.packageId)
      this.groupIds = inputForm.groupExDTOList.map(item => item.id)
      this.inputForm.recordDTO.amountPaid = inputForm.recordDTO.amountPaid
      this.inputForm.recordDTO.amountReceivable = inputForm.recordDTO.amountReceivable
      this.inputForm.recordDTO.discount = inputForm.recordDTO.discount
    },
    resetData () {
      // 复制登记不需要重置这几项
      if (this.method !== 'copy') {
        this.inputForm.groupExDTOList = []
        this.inputForm.recordDTO.amountPaid = 0
        this.inputForm.recordDTO.amountReceivable = 0
        this.inputForm.recordDTO.discount = 10
        this.packageCheckboxRecords = []
        this.dataList = []
        this.packageIds = []
        this.groupIds = []
        this.method = 'add'
      }
      this.inputForm.archiveDTO.photo = ''
      this.inputForm.archiveDTO.id = ''
      this.inputForm.recordDTO.age = 0
      this.inputForm.recordDTO.tjDate = ''
      this.inputForm.recordDTO.tjState = ''
      this.inputForm.recordDTO.tjType = ''
      this.step = '0'
      this.payStateObj = JSON.parse(JSON.stringify({}))
      this.idCardName = ''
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
        if (data.archiveDTO.idType === '01') {
          this.changeIdCard(this.inputForm.archiveDTO.idCard)
        }
      })
    },
    // 体检人员管理复制登记
    copyRegist (inputForm) {
      this.resetData()
      this.method = 'copy'
      this.dataList = JSON.parse(JSON.stringify(inputForm.groupExDTOList))
      this.packageIds = inputForm.groupExDTOList.map(item => item.packageId)
      this.groupIds = inputForm.groupExDTOList.map(item => item.id)
      this.inputForm.recordDTO.amountPaid = inputForm.recordDTO.amountPaid
      this.inputForm.recordDTO.amountReceivable = inputForm.recordDTO.amountReceivable
      this.inputForm.recordDTO.discount = inputForm.recordDTO.discount
    },
    // 根据档案id获取体检信息
    getFile (id) {
      personnelRecordService.queryById({
        id: id
      }).then(({data}) => {
        this.inputForm.recordDTO.archiveId = data.id
        this.inputForm.recordDTO.tjDate = this.moment(new Date()).format('YYYY-MM-DD')
        this.inputForm.archiveDTO = this.recover(this.inputForm.archiveDTO, data)
        this.loading = false
      }).catch(() => {

      })
    },
    intelligence () {
      this.$http({
        url: '/common/registration/recItems',
        method: 'get',
        params: {
          age: this.inputForm.recordDTO.age,
          gender: this.inputForm.recordDTO.sex

        }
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
        this.inputForm.archiveDTO = this.$utils.recoverNotNull(this.inputForm.archiveDTO, this.lodash.omit(data[0], ['photo', 'homeAddress', 'idType']))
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
      if (!this.inputForm.archiveDTO.sex) {
        this.$message.warning('请完善性别信息！')
        return
      }
      if (!this.inputForm.recordDTO.age) {
        this.$message.warning('请完善年龄信息！')
        return
      }
      this.$refs.individualIndexQuestion.init({sex: this.inputForm.archiveDTO.sex, age: this.inputForm.recordDTO.age}, method, this.inputForm.questionnaire)
    },
    handleAdd () {
    },
    async checkPackageList (list) {
      let dataList = []
      let packageIds = []
      for (let index = 0; index < list.length; index++) {
        const element = list[index]
        let {data} = await IndividualRegistrationService.findItemGroup({
          sex: this.inputForm.archiveDTO.sex,
          id: element.id
        })
        if (data.length > 0) {
          let isEnableList = data.filter(item => item.isEnable === '0').map((item) => {
            return item.groupName
          })
          if (isEnableList.length) {
            let alertText = isEnableList.length > 3 ? `${isEnableList.slice(0, 3).join(',')}等${isEnableList.length}项` : isEnableList.join(',')
            this.$alert(`【${alertText}】已被禁用，本次无法使用`, '提示', {
              confirmButtonText: '确定',
              callback: action => {
              }
            })
          }
          let groupList = data.filter(item => item.isEnable === '1')
          for (let index = 0; index < groupList.length; index++) {
            const group = groupList[index]
            dataList.push({
              ...group,
              discount: group.discount || 10, // 折扣 必需
              amountPaid: group.amountPaid, // 现价（实收金额） 必需
              amountReceivable: group.price, // 原价（应收金额） 必需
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
      this.inputForm.recordDTO.discount = list[0].discount
      this.inputForm.recordDTO.amountPaid = list[0].amountPaid
      this.inputForm.recordDTO.amountReceivable = list[0].amountReceivable
      this.handlerNumSum()
      // 计算总现价
      // this.handlerAmountPaid()
    },
    // 单项组合(选中列表， 选中id， 取消选中id【用于套餐和问卷的选中】)
    checkProjectList ({list, ids}) {
      if (list.length > 0) {
        for (let index = 0; index < list.length; index++) {
          const group = list[index]
          let {
            isYjItem
          } = this.dataList.find(item => !item.packageId && item.id === group.id) || {discount: 10, isYjItem: false}
          let addItem = this.dataList.find(item => item.id === group.id)
          if (!addItem) {
            this.dataList.push({
              ...group,
              discount: 10, // 折扣 必需
              amountPaid: group.price, // 现价（实收金额） 必需
              amountReceivable: group.price, // 原价（应收金额） 必需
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
      }
      this.groupIds = ids
      // 计算价，总现价
      this.handlerNumSum()
      this.handlerAmountPaid()
    },
    useHistoryItem (list) {
      this.dataList = []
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
            amountPaid: group.price, // 现价（实收金额） 必需
            amountReceivable: group.price, // 原价（应收金额） 必需
            packageId: group.packageId, // 套餐ID 必需
            packageName: group.packageName, // 套餐名称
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
      this.handlerNumSum()
      // 计算总现价
      this.handlerAmountPaid()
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
            amountPaid: group.price, // 现价（实收金额） 必需
            amountReceivable: group.price, // 原价（应收金额） 必需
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
      this.handlerAmountPaid()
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
      this.handlerAmountPaid()  // 重新计算现价
      this.handlerNumSum()   // 重新计算总价
      this.amountPaidChange()  // 重新计算折扣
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
      if (this.adjustPricesMsg) {
        this.$message.error(this.adjustPricesMsg)
        return
      }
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
      // this.loadingForm = true
      // this.loadingTable = true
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
          this.$showMask({
            text: '保存中'
          })
          IndividualRegistrationService.individualRegistration({
            ...this.lodash.omit(
                this.inputForm,
                'groupExDTOList'
            ),
            groupExDTOList: dataList
          }).then(({data}) => {
            if (data) {
              this.$message.success('保存成功')
            }
            this.getData(data)
            // // 从个人档案进入不调用 个人登记的bus事件
            if (this.openUrl !== 'FILELIST') {
              // 初始化列表数据
              this.$bus.$emit('REDRESHLIST')
            }
            this.$emit('refreshDataList')
            if (this.method === 'add') {
              this.init()
            }
            this.$hideMask()
          }).catch(() => {
            this.$hideMask()
          })
        }
      })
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
              amountPaid: group.price, // 现价（实收金额） 必需
              amountReceivable: group.price, // 原价（应收金额） 必需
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
    readIdCard () {
      this.init()
      const ws = new WebSocket('ws://127.0.0.1:8081')
      ws.onopen = () => {
        ws.send('DK_T10|')
      }
      ws.onmessage = (event) => {
        let data = JSON.parse(event.data)
        if (data.messageType === '2') {
          this.idCardName = data.idCardName
          this.inputForm.archiveDTO.idCard = data.idCardNumber
          this.changeIdCard(this.inputForm.archiveDTO.idCard)
          this.inputForm.archiveDTO.photo = 'data:image/jpeg;base64,' + data.picture
          this.inputForm.archiveDTO.nation = data.idNation
        }
      }
      ws.onclose = () => { }
    }
  },
  deactivated () {
    this.$bus.$off('QUERYBYID')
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
.custom-button {
  background-color: #3dd0ff !important;
  color: #fff !important;
}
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


