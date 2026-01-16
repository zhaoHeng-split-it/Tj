<template>
  <div>
    <el-dialog
      title="修改体检信息"
      width="60%"
      :close-on-click-modal="false"
       v-dialogDrag
      :visible.sync="visible">
      <el-form
        :model="inputForm"
        size="small"
        ref="inputForm"
        v-loading="loadingForm"
        label-width="90px"
      >
        <div class="flex">
          <div class="individual-form-img">
            <div>
              <img
                v-if="!inputForm.archive.photo"
                class="width-100 height-100"
                src="@/assets/img/portrait_default.png"
                alt=""
              />
              <img
                v-else
                :src="inputForm.archive.photo"
                alt=""
                class="width-100 height-100"
              />
            </div>
          </div>
          <el-row
            class="individual-form-form"
            :gutter="15"
          >
            <el-col
              :span="8"
              class="readonly"
              v-show="inputForm.id"
            >
              <el-form-item
                prop="id"
                label="体检编号"
              >
                <el-input
                  disabled
                  v-model="inputForm.id"
                  placeholder="请填写体检编号"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="tjType"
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
                  v-model="inputForm.tjType"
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
            <el-col :span="8">
              <el-form-item
                prop="tjDate"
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
                  v-model="inputForm.tjDate"
                  type="date"
                  value-format="yyyy-MM-dd"
                  placeholder="选择日期"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                class="readonly"
                prop="archive.idType"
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
                  disabled
                  v-model="inputForm.archive.idType"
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
                prop="archive.idCard"
                label="证件号"
              >
                <el-input
                  disabled
                  v-model="inputForm.archive.idCard"
                  placeholder="请填写证件号"
                >
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                class="readonly"
                prop="archive.realName"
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
                  disabled
                  v-model="inputForm.archive.realName"
                  placeholder="请填写真实姓名"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="archive.sex"
                label="性别"
                class="readonly"
                :rules="[
                    {
                      required: true,
                      message: '性别不能为空',
                      trigger: 'change'
                    }
                  ]"
              >
                <el-select
                  disabled
                  v-model="inputForm.archive.sex"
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
                prop="archive.birthday"
                label="出生日期"
                :rules="[
                    {
                      required: true,
                      message: '出生日期不能为空',
                      trigger: 'change'
                    }
                  ]"
                class="readonly"
              >
                <div class="flex">
                  <el-date-picker
                    disabled
                    style="width:100%"
                    v-model="inputForm.archive.birthday"
                    type="date"
                    value-format="yyyy-MM-dd"
                    placeholder="选择日期"
                  >
                  </el-date-picker>
                  <div
                    v-if="inputForm.age != ''"
                    class="text-center"
                    style="width: 40px"
                  >
                    {{ inputForm.age }}岁
                  </div>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="archive.medicalNationalId"
                label="医保代号"
              >
                <el-input
                  v-model="inputForm.archive.medicalNationalId"
                  placeholder="请填写医保代号"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="archive.homeAddress"
                label="地址"
              >
                <el-input
                  v-model="inputForm.archive.homeAddress"
                  placeholder="请填写地址"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="archive.mobile"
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
                  v-model="inputForm.archive.mobile"
                  placeholder="请填写手机号码"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8" >

              <el-form-item label="民族" prop="archive.nation"  :rules="[
                    {
                      required: individualIndexConfig.requiredFelid && individualIndexConfig.requiredFelid.includes('nation'),
                      message: '民族不能为空',
                      trigger: 'change'
                    }
                  ]">
                <el-select
                  v-model="inputForm.archive.nation"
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
                prop="archive.email"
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
                  v-model="inputForm.archive.email"
                  placeholder="请填写电子邮箱"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="archive.maritalStatus"
                label="婚姻状况"
              >
                <el-select
                  v-model="inputForm.archive.maritalStatus"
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
                prop="archive.introducer"
                label="介绍人"
              >
                <el-input
                  v-model="inputForm.archive.introducer"
                  placeholder="请填写介绍人"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="isreexamine"
                label="复查"
              >
                <el-radio-group v-model="inputForm.isreexamine">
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
                prop="archive.isvip"
                label="vip"
              >
                <el-radio-group v-model="inputForm.archive.isvip">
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
                prop="isFirst"
                label="优先出报告"
              >
                <el-radio-group v-model="inputForm.isFirst">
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
                prop="contentOfConcern"
                label="特别关注"
              >
                <el-radio-group v-model="inputForm.contentOfConcern">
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
                prop="archive.sickhistory"
                label="既往病史"
              >
                <el-input
                  v-model="inputForm.archive.sickhistory"
                  placeholder="请填写既往病史"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="tjCardId"
                label="体检卡号"
              >
                <el-input
                  v-model="inputForm.tjCardId"
                  placeholder="请填写体检卡号"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="archive.term"
                label="期间"
              >
                <el-select
                  v-model="inputForm.archive.term"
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
            <el-col :span="8" v-if="individualIndexConfig.isShowCompany">
              <el-form-item
                prop="companyName"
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
                  v-model="inputForm.companyName"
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
                  :value = "inputForm.com.id"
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
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item
                class="resizable-input"
                prop="remarks"
                label="备注信息"
              >
                <el-input
                  type="textarea"
                  v-model="inputForm.remarks"
                  placeholder="请填写备注信息"
                  :maxlength="200"
                  show-word-limit
                  draggable
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button size="small" type="primary" v-if="method != 'view'" @click="doSubmit()" v-noMoreClick>确定</el-button>
      </span>
    </el-dialog>
  </div>
  </template>
  
  <script>
    import GridSelect from '@/components/gridSelect/index.vue'

    export default {
      components: {GridSelect},
      data () {
        return {
          title: '',
          method: '',
          visible: false,
          loadingForm: false,
          individualIndexConfig: {
            requiredFelid: '',    // 必填字段
            isShowCompany: false,   // 显示手输单位
            isShowCompanySelect: false    // 显示选择单位
          },
          inputForm: {
            id: '',
            tjType: '', // 体检类型
            tjDate: '', // 体检日期
            age: '',
            isreexamine: '0', // 复查
            isFirst: '0', // 优先出报告
            contentOfConcern: '0',
            tjCardId: '', // 体检卡
            companyName: '', // 单位名称
            com: {
              id: ''
            },
            remarks: '', // 备注
            archiveId: '', // 人员档案ID
            archive: {
              photo: '',     // 图像
              idType: '01',
              realName: '',
              sex: '',
              birthday: '',
              medicalNationalId: '', // 医保代号
              homeAddress: '', // 地址
              mobile: '', // 手机号码
              nation: '',
              email: '', // 电子邮箱
              maritalStatus: '', // 婚姻状况
              introducer: '', // 介绍人
              isvip: '0', // vip
              sickhistory: '', // 既往病史
              term: '', // 期间
              id: '',
              idCard: ''
            }
          }
        }
      },
      methods: {
        getComValue (val) {
          this.inputForm.com.id = val.id
          this.inputForm.companyName = val.name
        },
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
        init (id) {
          this.getConfig()
          this.visible = true
          this.loadingForm = true
          this.$http({
            url: '/common/registration/getRecordById',
            method: 'get',
            params: {
              id: id
            }
          }).then(({data}) => {
            this.loadingForm = false
            this.inputForm = this.recover(this.inputForm, data.recordDTO)
            this.inputForm.archive = this.recover(this.inputForm.archive, data.archiveDTO)
          })
          // this.method = method
          // this.inputForm.id = id
          // this.loading = false
          // this.$nextTick(() => {
          //   this.$refs.inputForm.resetFields()
          //   this.inputForm.itemGroups = []
          //   if (method === 'edit' || method === 'view') { // 修改或者查看
          //   }
          // })
        },
        // 表单提交
        doSubmit () {
          this.$refs['inputForm'].validate((valid) => {
            if (valid) {
              this.loadingForm = true
              this.$http({
                url: '/record/tjRecord/save',
                method: 'post',
                data: this.inputForm
              }).then(({data}) => {
                this.$message.success(data)
                this.visible = false
                this.$emit('refreshDataList')
              })
            }
          })
        }
      }
    }
  </script>  