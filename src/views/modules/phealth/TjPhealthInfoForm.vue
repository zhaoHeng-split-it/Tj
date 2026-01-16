<template>
  <div>
    <el-dialog :title="title" :close-on-click-modal="false" v-dialogDrag width="95%" :visible.sync="visible">
      <el-form :model="inputForm" size="small" ref="inputForm" v-loading="loading"
               :class="method === 'view' ? 'readonly' : ''" :disabled="method === 'view'" label-width="120px">
        <el-row :gutter="15">
          <el-col :span="12" class="readonly">
            <el-form-item label="体检编号" prop="record.id">
              <el-input disabled v-model="inputForm.record.id" placeholder="请填写体检编号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" class="readonly">
            <el-form-item label="姓名：" prop="archive.realName">
              <el-input disabled v-model="inputForm.archive.realName" placeholder="请填写姓名"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" class="readonly">
            <el-form-item prop="archive.idCard" label="身份证号："
                          :rules="[{ validator: validator.isCardId, trigger: 'change' }]">
              <el-input v-model="inputForm.archive.idCard" disabled placeholder="请填写身份证号"></el-input>
            </el-form-item>
          </el-col>
          <el-col class="readonly" :span="12">
            <el-form-item prop="archive.mobile" label="电话号码：" :rules="[{ validator: validator.isTel, trigger: 'change' }]">
              <el-input v-model="inputForm.archive.mobile" disabled placeholder="请填写电话号码"></el-input>
            </el-form-item>
          </el-col>
          <el-col class="readonly" :span="12">
            <el-form-item prop="archive.sex" label="性别：" >
              <el-select v-model="inputForm.archive.sex" disabled placeholder="请选择">
                <el-option v-for="item in $dictUtils.getDictList('DICT_SEX')" :key="item.value" :label="item.label"
                           :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col class="readonly" :span="12">
            <el-form-item prop="archive.birthday" label="出生日期：">
              <div class="flex">
                <el-date-picker disabled v-model="inputForm.archive.birthday" type="date" value-format="yyyy-MM-dd"
                                placeholder="选择日期">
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
          <el-col class="readonly" :span="12">
            <el-form-item prop="record.age" label="年龄：">
              <el-input v-model="inputForm.record.age" disabled placeholder="请填写年龄"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-collapse v-model="activeNames">
          <el-collapse-item name="1">
            <template slot="title">
              <span style="font-size: 16px;font-weight: 700">老年人生活自理能力评估</span>
            </template>
            <el-row :gutter="15">
              <el-col :span="24">
                <el-form-item label="进餐" prop="pthInfo.meal" :rules="[]">
                  <el-radio-group class="classification" style="margin-top: 10px" v-model="inputForm.pthInfo.meal">
                    <el-radio label="0">可自理</el-radio>
                    <el-radio label="3">中度依赖</el-radio>
                    <el-radio label="5">不能自理</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="梳洗" prop="pthInfo.brushing" :rules="[]">
                  <el-radio-group class="classification" style="margin-top: 10px" v-model="inputForm.pthInfo.brushing">
                    <el-radio label="0">可自理 独立完成</el-radio>
                    <el-radio label="1">能独立地洗头</el-radio>
                    <el-radio label="3">在协助下和适当时间内</el-radio>
                    <el-radio label="7">完全需要帮助</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="穿衣" prop="pthInfo.clothes" :rules="[]">
                  <el-radio-group class="classification" style="margin-top: 10px" v-model="inputForm.pthInfo.clothes">
                    <el-radio label="0">可自理独立完成</el-radio>
                    <el-radio label="3">中度依赖</el-radio>
                    <el-radio label="3=5">完全需要帮助</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="如厕" prop="pthInfo.wc" :rules="[]">
                  <el-radio-group class="classification" style="margin-top: 10px" v-model="inputForm.pthInfo.wc">
                    <el-radio label="0">可自理</el-radio>
                    <el-radio label="1">轻度依赖</el-radio>
                    <el-radio label="5">中度依赖</el-radio>
                    <el-radio label="10">不能自理</el-radio>

                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="活动" prop="pthInfo.activity" :rules="[]">
                  <el-radio-group class="classification" style="margin-top: 10px" v-model="inputForm.pthInfo.activity">
                    <el-radio label="0">可自理</el-radio>
                    <el-radio label="1">轻度依赖</el-radio>
                    <el-radio label="5">中度依赖</el-radio>
                    <el-radio label="10">不能自理</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="总得分" prop="pthInfo.score" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.score" placeholder="请填写总得分"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="生活赡养情况" prop="pthInfo.livemaintenance" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.livemaintenance" placeholder="请填写生活赡养情况"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="老人类别" prop="pthInfo.oldmanspecialtype" :rules="[]">
                  <el-checkbox v-for="(item, index) in inputForm.pthInfo.oldmanspecialtype" :key="index"
                               v-model="item.checked">{{
                      oldmanspecialtypeLabelList[index]
                    }}
                  </el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="老年人关注级别" prop="pthInfo.olamanattentionlevel" :rules="[
                ]">
                  <el-radio-group class="classification" style="margin-top: 10px"
                                  v-model="inputForm.pthInfo.olamanattentionlevel">
                    <el-radio label="1">一般关注</el-radio>
                    <el-radio label="2">中等关注</el-radio>
                    <el-radio label="3">高度关注</el-radio>
                    <el-radio label="4">极高度关注</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="护理照顾情况" prop="pthInfo.nurseattend" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.nurseattend" placeholder="请填写护理照顾情况"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="视力指数" prop="pthInfo.eyeindex" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.eyeindex" placeholder="请填写视力指数"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="齿列" >
                  <el-checkbox v-model="teethOption.teethOne" true-label="1" false-label="0">正常</el-checkbox>
                  <el-checkbox v-model="teethOption.teethTwo" @change="teethHandel" true-label="1"
                               false-label="0">缺齿
                  </el-checkbox>
                  <el-checkbox v-model="teethOption.teethThree" @change="teethHandel" true-label="1"
                               false-label="0">龋齿
                  </el-checkbox>
                  <el-checkbox v-model="teethOption.teethFour" @change="teethHandel" true-label="1"
                               false-label="0">义齿(假牙)
                  </el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="13" v-if="teethOption.teethTwo == '1'">
                <el-form-item label="缺齿" :rules="[
                ]">
                  <el-row :gutter="0">
                    <el-col :span="12">
                      <el-input v-model="toothles[0]"></el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input v-model="toothles[1]"></el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input v-model="toothles[2]"></el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input v-model="toothles[3]"></el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
              <el-col :span="13" v-if="teethOption.teethThree == '1'">
                <el-form-item label="龋齿"  :rules="[
                ]">
                  <el-row :gutter="0">
                    <el-col :span="12">
                      <el-input v-model="decayedtooth[0]"></el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input v-model="decayedtooth[1]"></el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input v-model="decayedtooth[2]"></el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input v-model="decayedtooth[3]"></el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
              <el-col :span="13" v-if="teethOption.teethFour == '1'">
                <el-form-item label="义齿(假牙)"  :rules="[
                ]">
                  <el-row :gutter="0">
                    <el-col :span="12">
                      <el-input v-model="falsetooth[0]"></el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input v-model="falsetooth[1]"></el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input v-model="falsetooth[2]"></el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input v-model="falsetooth[3]"></el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="牙齿残缺情况" prop="pthInfo.toothincomplete" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.toothincomplete" placeholder="请填写牙齿残缺情况"></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-divider content-position="left">个人健康档案补充信息</el-divider>
            <el-row :gutter="15">

              <el-col :span="24">
                <el-form-item label="健康指导" prop="pthInfo.healthguide" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.healthguide" placeholder="请填写健康指导"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="工作单位" prop="pthInfo.employer" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.employer" placeholder="请填写工作单位"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="民族" prop="pthInfo.nation" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.nation" placeholder="请填写民族"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="职业" prop="pthInfo.career" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.career" placeholder="请填写职业"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="常住类型" prop="pthInfo.homeType" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.homeType" placeholder="请填写常住类型"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="宗教" prop="pthInfo.religion" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.religion" placeholder="请填写宗教"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="现住址" prop="pthInfo.nowAddress" :rules="[
                ]">
                  <el-cascader v-model="inputForm.pthInfo.nowAddress" :options="addressTreeData"
                               :placeholder="addressPlaceholder" :props="{
                      value: 'name',
                      label: 'name'
                    }"></el-cascader>
                </el-form-item>
              </el-col>
              <!--                            <el-col :span="24">-->
              <!--                                <el-form-item label="户籍地址" prop="pthInfo.nativeplace"-->
              <!--                                              :rules="[-->
              <!--                 ]">-->
              <!--                                    <el-cascader v-model="inputForm.pthInfo.nativeplace"-->
              <!--                                                 :props="addressSelectProps"></el-cascader>-->
              <!--                                </el-form-item>-->
              <!--                            </el-col>-->
              <el-col :span="24">
                <el-form-item label="街道名称" prop="pthInfo.jieDao" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.jieDao" placeholder="请填写街道名称"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="村(居)委会名称" prop="pthInfo.juWeiHui" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.juWeiHui" placeholder="请填写村(居)委会名称"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="建档人电话" prop="pthInfo.personPhone" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.personPhone" placeholder="请填写建档人电话"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="紧急联系人" prop="pthInfo.emergencyContact" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.emergencyContact" placeholder="请填写紧急联系人"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="紧急联系人电话" prop="pthInfo.contactPhone" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.contactPhone" placeholder="请填写紧急联系人电话"></el-input>
                </el-form-item>
              </el-col>
            </el-row>

          </el-collapse-item>
          <el-collapse-item title="" name="2">
            <template slot="title">
              <span style="font-size: 16px;font-weight: 700">个人健康体检记录</span>
            </template>
            <el-row :gutter="15">
              <el-col :span="24">
                <el-form-item label="健康档案号码" prop="pthInfo.code" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.code" placeholder="请填写健康档案号码"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="责任医生" prop="pthInfo.responsibilitydoctor" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.responsibilitydoctor" placeholder="请填写责任医生"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="症状"
                              :rules="ruleSymptom">
                  <el-checkbox v-for="(item, index) in symptomLabelList" :disabled="symptomDisabel && item.index != '0'"
                               :key="index" :label="item.index"
                               v-model="item.checked" @change="handleSymptomChange(item)">{{ item.name }}
                  </el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="自我健康评估" prop="pthInfo.oldhealth" :rules="[]">
                  <el-radio-group class="classification" style="margin-top: 10px" v-model="inputForm.pthInfo.oldhealth">
                    <el-radio label="0">满意</el-radio>
                    <el-radio label="1">基本满意</el-radio>
                    <el-radio label="2">说不太清</el-radio>
                    <el-radio label="3">不太满意</el-radio>
                    <el-radio label="4">不满意</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="自理能力评估" prop="pthInfo.oldlife" :rules="[]">
                  <el-radio-group class="classification" style="margin-top: 10px" v-model="inputForm.pthInfo.oldlife">
                    <el-radio label="0">可自理</el-radio>
                    <el-radio label="1">轻度依赖</el-radio>
                    <el-radio label="2">中度依赖</el-radio>
                    <el-radio label="3">不能自理</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="老年人认知功能" prop="pthInfo.oldcognition" :rules="[]">
                  <el-radio-group class="classification" style="margin-top: 10px"
                                  v-model="inputForm.pthInfo.oldcognition">
                    <el-radio label="0">阴性</el-radio>
                    <el-radio label="1">阳性</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="老年人情感状态" prop="pthInfo.oldemotional" :rules="[
                ]">
                  <el-radio-group class="classification" style="margin-top: 10px"
                                  v-model="inputForm.pthInfo.oldemotional">
                    <el-radio label="0">阴性</el-radio>
                    <el-radio label="1">阳性</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="体育锻炼频率" prop="pthInfo.exerciserate" :rules="[
                ]">
                  <el-radio-group class="classification" style="margin-top: 10px"
                                  v-model="inputForm.pthInfo.exerciserate">
                    <el-radio label="0">每天</el-radio>
                    <el-radio label="1">每周一次以上</el-radio>
                    <el-radio label="2">偶尔</el-radio>
                    <el-radio label="3">不锻炼</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="每次锻炼时间" prop="pthInfo.exercisedate" :rules="[
                    { validator: validator.isNumber , trigger: 'blur'}
                ]">
                  <el-input style="width: 150px" v-model="inputForm.pthInfo.exercisedate"
                            placeholder="请输入每次锻炼时间">
                  </el-input>
                  <el-tag color="#fff" plain>分钟</el-tag>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="坚持锻炼时间" prop="pthInfo.exerciseyear" :rules="[
                    { validator: validator.isNumber, trigger: 'blur' }
                ]">
                  <el-input style="width: 150px" v-model="inputForm.pthInfo.exerciseyear"
                            placeholder="请输入坚持锻炼时间">
                  </el-input>
                  <el-tag color="#fff" plain>年</el-tag>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="锻炼方式" prop="pthInfo.exerciseway" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.exerciseway" placeholder="请填写锻炼方式"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="饮食习惯" prop="pthInfo.eatinghabits" :rules="[
                  { required: true, message: '饮食习惯不能为空', trigger: 'blur'}
                ]">
                  <el-checkbox-group v-model="inputForm.pthInfo.eatinghabits" @change="handleYSXG">
                    <el-checkbox v-for="item in eatinghabitsLabelList" :label="item.value" :key="item.value"
                                 :disabled="item.value < 3 && inputForm.pthInfo.eatinghabits && (inputForm.pthInfo.eatinghabits.includes('0') || inputForm.pthInfo.eatinghabits.includes('1') || inputForm.pthInfo.eatinghabits.includes('2')) && !inputForm.pthInfo.eatinghabits.includes(item.value)">
                      {{
                        item.label
                      }}
                    </el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="吸烟情况" prop="pthInfo.smokinghabit" :rules="[
                ]">
                  <el-radio-group class="classification" style="margin-top: 10px"
                                  v-model="inputForm.pthInfo.smokinghabit">
                    <el-radio label="0">从不吸烟</el-radio>
                    <el-radio label="1">已戒烟</el-radio>
                    <el-radio label="2">吸烟</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="8" v-if="inputForm.pthInfo.smokinghabit != '0'">
                <el-form-item label="日吸烟量" prop="pthInfo.smokingnumber" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.smokingnumber" placeholder="请填写日吸烟量">
                    <el-button slot="append">支</el-button>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8" v-if="inputForm.pthInfo.smokinghabit != '0'">
                <el-form-item label="开始吸烟年龄" prop="pthInfo.smokingstart" :rules="[]">
                  <el-input v-model="inputForm.pthInfo.smokingstart" placeholder="请填写开始吸烟年龄">
                    <el-button slot="append">岁</el-button>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8" v-if="inputForm.pthInfo.smokinghabit == '1'">
                <el-form-item label="戒烟年龄" prop="pthInfo.smokingend" :rules="[
                ]">
                  <el-input v-model="inputForm.pthInfo.smokingend" placeholder="请填写戒烟年龄">
                    <el-button slot="append">岁</el-button>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="饮酒频率" prop="pthInfo.drinkingrate" :rules="[]">
                  <el-radio-group class="classification" style="margin-top: 10px"
                                  v-model="inputForm.pthInfo.drinkingrate">
                    <el-radio label="0">从不</el-radio>
                    <el-radio label="1">偶尔</el-radio>
                    <el-radio label="2">经常</el-radio>
                    <el-radio label="3">每天</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <template v-if="inputForm.pthInfo.drinkingrate != '0'">
                <el-col :span="8">
                  <el-form-item label="日饮酒量" prop="pthInfo.drinkingcount" :rules="[]">
                    <el-input v-model="inputForm.pthInfo.drinkingcount" placeholder="请填写日饮酒量">
                      <el-button slot="append">两</el-button>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="是否戒酒" prop="pthInfo.stopdrinking" :rules="[]">
                    <el-radio-group class="classification" style="margin-top: 10px"
                                    v-model="inputForm.pthInfo.stopdrinking">
                      <el-radio label="0">未戒酒</el-radio>
                      <el-radio label="1">已戒酒</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <el-col :span="8" v-if="inputForm.pthInfo.stopdrinking == '0'">
                  <el-form-item label="戒酒年龄" prop="pthInfo.stopdrinkingYear" :rules="[]">
                    <el-input v-model="inputForm.pthInfo.stopdrinkingYear" placeholder="请填写戒酒年龄">
                      <el-button slot="append">岁</el-button>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="开始饮酒年龄" prop="pthInfo.drinkingstart" :rules="[]">
                    <el-input v-model="inputForm.pthInfo.drinkingstart" placeholder="请填写开始饮酒年龄">
                      <el-button slot="append">岁</el-button>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="最近一年是醉酒" prop="pthInfo.drunk" :rules="[]">
                    <el-radio-group class="classification" style="margin-top: 10px" v-model="inputForm.pthInfo.drunk">
                      <el-radio label="0">是</el-radio>
                      <el-radio label="1">否</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="饮酒种类" prop="pthInfo.drinkingspecies" :rules="[]">
                    <el-radio-group class="classification" style="margin-top: 10px"
                                    v-model="inputForm.pthInfo.drinkingspecies">
                      <el-radio label="0">白酒</el-radio>
                      <el-radio label="1">啤酒</el-radio>
                      <el-radio label="2">红酒</el-radio>
                      <el-radio label="3">黄酒</el-radio>
                      <el-radio label="4">其他</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
              </template>
              <el-col :span="24">
                <el-divider></el-divider>
              </el-col>
              <el-col :span="24">
                <el-form-item label="职业暴露情况" prop="pthInfo.worksituation" :rules="[]">
                  <el-radio-group @change="worksituationHandel" v-model="inputForm.pthInfo.worksituation">
                    <el-radio label="1">有</el-radio>
                    <el-radio label="0">无</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <!-- 存在职业暴露时显示 -->
              <el-col :span="24" v-if="inputForm.pthInfo.worksituation == '1'">
                <el-button size="mini" style="margin-bottom: 10px;" icon="el-icon-plus" type="primary"
                           @click="handleAddFc">添加记录
                </el-button>
                <el-table :data="inputForm.pthInfo.fc" border size="medium" class="table">
                  <el-table-column fixed="left" type="index" label="序号" width="50"></el-table-column>
                  <el-table-column prop="toxicspecies" align="center" width="242" label="毒物种类">
                    <template slot-scope="scope">
                      <el-select v-model="scope.row.toxicspecies" size="small" placeholder="请选择">
                        <el-option v-for="(item, index) in zhiYeBaoLuLabelList" :key="index" :label="item.label"
                                   :value="item.value"></el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column prop="toxicdesc" label="毒物说明" size="small" align="center" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input size="small" type="text" placeholder="请输入" v-model="scope.row.toxicdesc">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column prop="protective" label="防护措施" width="300" align="center" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-select v-model="scope.row.protective" size="small" placeholder="请选择">
                        <el-option label="无" value="无"></el-option>
                        <el-option label="有" value="有"></el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column prop="descripofprotective" label="防护措施说明" width="300" align="center"
                                   show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input size="small" type="text" placeholder="请输入" v-model="scope.row.descripofprotective">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column prop="remarks" label="备注" width="300" align="center" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input size="small" type="text" placeholder="请输入" v-model="scope.row.remarks">
                      </el-input>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
            </el-row>
            <el-divider content-position="left">现存主要健康问题</el-divider>
            <el-row :gutter="15">
              <el-col :span="24">
                <el-form-item label="脑血管疾病" prop="pthInfo.naoXueGuanJiBing" :rules="[]">
                  <div style="display: flex">
                    <el-checkbox-group v-model="inputForm.pthInfo.naoXueGuanJiBing">
                      <el-checkbox v-for="item in naoXueGuanJiBingLabelList" :label="item.value" :key="item.value">{{
                          item.label
                        }}
                      </el-checkbox>
                    </el-checkbox-group>
                    <el-input
                      v-if="inputForm.pthInfo.naoXueGuanJiBing && inputForm.pthInfo.naoXueGuanJiBing.includes('999')"
                      style="width: 320px;margin-left: 16px" v-model="inputForm.pthInfo.naoXueGuanJiBingStr"
                      placeholder="请填写其他"></el-input>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="肾脏疾病" prop="pthInfo.shenZangJiBing" :rules="[]">
                  <div style="display: flex">
                    <el-checkbox-group v-model="inputForm.pthInfo.shenZangJiBing">
                      <el-checkbox v-for="item in shenZangJiBingLabelList" :label="item.value" :key="item.value">{{
                          item.label
                        }}
                      </el-checkbox>
                    </el-checkbox-group>
                    <el-input
                      v-if="inputForm.pthInfo.shenZangJiBing && inputForm.pthInfo.shenZangJiBing.includes('999')"
                      style="width: 320px;margin-left: 16px" v-model="inputForm.pthInfo.shenZangJiBingStr"
                      placeholder="请填写其他"></el-input>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="心脏疾病" prop="pthInfo.xinZangJiBing" :rules="[]">
                  <div style="display: flex">
                    <el-checkbox-group v-model="inputForm.pthInfo.xinZangJiBing">
                      <el-checkbox v-for="item in xinZangJiBingLabelList" :label="item.value" :key="item.value">{{
                          item.label
                        }}
                      </el-checkbox>
                    </el-checkbox-group>
                    <el-input v-if="inputForm.pthInfo.xinZangJiBing && inputForm.pthInfo.xinZangJiBing.includes('999')"
                              style="width: 320px;margin-left: 16px" v-model="inputForm.pthInfo.xinZangJiBingStr"
                              placeholder="请填写其他"></el-input>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="血管疾病" prop="pthInfo.xueGuanJiBing" :rules="[
                ]">
                  <div style="display: flex">
                    <el-checkbox-group v-model="inputForm.pthInfo.xueGuanJiBing">
                      <el-checkbox v-for="item in xueGuanJiBingLabelList" :label="item.value" :key="item.value">{{
                          item.label
                        }}
                      </el-checkbox>
                    </el-checkbox-group>
                    <el-input v-if="inputForm.pthInfo.xueGuanJiBing && inputForm.pthInfo.xueGuanJiBing.includes('999')"
                              style="width: 320px;margin-left: 16px" v-model="inputForm.pthInfo.xueGuanJiBingStr"
                              placeholder="请填写其他"></el-input>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="眼部疾病" prop="pthInfo.yanBuJiBing" :rules="[
                ]">
                  <div style="display: flex">
                    <el-checkbox-group v-model="inputForm.pthInfo.yanBuJiBing">
                      <el-checkbox v-for="item in yanBuJiBingLabelList" :label="item.value" :key="item.value">{{
                          item.label
                        }}
                      </el-checkbox>
                    </el-checkbox-group>
                    <el-input v-if="inputForm.pthInfo.yanBuJiBing && inputForm.pthInfo.yanBuJiBing.includes('999')"
                              style="width: 320px;margin-left: 16px" v-model="inputForm.pthInfo.yanBuJiBingStr"
                              placeholder="请填写其他"></el-input>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="神经系统疾病" prop="pthInfo.shenJingXiTongJiBing" :rules="[]">
                  <div style="display: flex">
                    <el-radio-group class="classification" style="margin-top: 10px"
                                    v-model="inputForm.pthInfo.shenJingXiTongJiBing">
                      <el-radio label="0">未发现</el-radio>
                      <el-radio label="999">有</el-radio>
                    </el-radio-group>
                    <el-input
                      v-if="inputForm.pthInfo.shenJingXiTongJiBing && inputForm.pthInfo.shenJingXiTongJiBing.includes('999')"
                      style="width: 320px;margin-left: 16px" v-model="inputForm.pthInfo.shenJingXiTongJiBingStr"
                      placeholder="请填写其他"></el-input>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="其他系统疾病" prop="pthInfo.qiTaXiTongJiBing" :rules="[
                ]">
                  <div style="display: flex">
                    <el-radio-group class="classification" style="margin-top: 10px"
                                    v-model="inputForm.pthInfo.qiTaXiTongJiBing">
                      <el-radio label="0">未发现</el-radio>
                      <el-radio label="999">有</el-radio>
                    </el-radio-group>
                    <el-input
                      v-if="inputForm.pthInfo.qiTaXiTongJiBing && inputForm.pthInfo.qiTaXiTongJiBing.includes('999')"
                      style="width: 320px;margin-left: 16px" v-model="inputForm.pthInfo.qiTaXiTongJiBingStr"
                      placeholder="请填写其他"></el-input>
                  </div>

                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="住院史" prop="pthInfo.hospitalHistory" :rules="[]">
                  <el-button icon="el-icon-plus" type="primary" @click="handleAddHosHis">添加</el-button>
                </el-form-item>
              </el-col>
              <el-col :span="24" v-if="inputForm.pthInfo.hospitalHistory">
                <el-table :data="inputForm.pthInfo.hospitalHistory" border size="medium" class="table">
                  <el-table-column fixed="left" type="index" label="序号" width="50"></el-table-column>
                  <el-table-column prop="date" align="center" show-overflow-tooltip width="380" label="住院时间">
                    <template slot-scope="scope">
                      <el-date-picker size="small" v-model="scope.row.date" type="daterange" value-format="yyyy-MM-dd"
                                      range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
                      </el-date-picker>
                    </template>
                  </el-table-column>
                  <el-table-column prop="result" label="原因" size="small" align="center" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input type="textarea" size="small" placeholder="请输入原因" v-model="scope.row.result"
                                resize="none">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column prop="name" label="医院名称" width="242" size="small" align="center"
                                   show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input size="small" type="text" placeholder="请输入医院名称" v-model="scope.row.name">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column prop="code" label="病案号" width="242" align="center" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input size="small" type="text" placeholder="请输入病案号" v-model="scope.row.code">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column width="80" label="操作" fixed="right">
                    <template slot-scope="scope">
                      <el-button @click="hospitalHistoryDel(scope.$index)" type="text" icon="el-icon-del" size="small">
                        删除
                      </el-button>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
              <el-col :span="24">
                <el-divider></el-divider>
              </el-col>
              <el-col :span="24">
                <el-form-item label="家庭病床" :rules="[]">
                  <el-button icon="el-icon-plus" type="primary" @click="handleAddfamilySickHistory">添加</el-button>
                </el-form-item>
              </el-col>
              <el-col :span="24" v-if="inputForm.pthInfo.familySickHistory">
                <el-table :data="inputForm.pthInfo.familySickHistory" border size="medium" class="table">
                  <el-table-column fixed="left" type="index" label="序号" width="50"></el-table-column>
                  <el-table-column prop="date" align="center" show-overflow-tooltip width="380" label="建/撤床日期">
                    <template slot-scope="scope">
                      <el-date-picker size="small" v-model="scope.row.date" type="daterange" value-format="yyyy-MM-dd"
                                      range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
                      </el-date-picker>
                    </template>
                  </el-table-column>
                  <el-table-column prop="result" label="原因" size="small" align="center" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input type="textarea" size="small" placeholder="请输入原因" v-model="scope.row.result"
                                resize="none">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column prop="name" label="医院名称" width="242" size="small" align="center"
                                   show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input size="small" type="text" placeholder="请输入医院名称" v-model="scope.row.name">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column prop="code" label="病案号" width="242" align="center" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input size="small" type="text" placeholder="请输入病案号" v-model="scope.row.code">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column width="80" label="操作" fixed="right">
                    <template slot-scope="scope">
                      <el-button @click="familySickHistoryDel(scope.$index)" type="text" icon="el-icon-del"
                                 size="small">删除
                      </el-button>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
              <el-col :span="24">
                <el-divider></el-divider>
              </el-col>
              <el-col :span="24">
                <el-form-item label="用药史" :rules="[]">
                  <el-button icon="el-icon-plus" type="primary" @click="handleAddMedicineName">添加</el-button>
                </el-form-item>
              </el-col>
              <el-col :span="24" v-if="inputForm.pthInfo.medicineName">
                <el-table :data="inputForm.pthInfo.medicineName" border size="medium" class="table">
                  <el-table-column fixed="left" type="index" label="序号" width="50"></el-table-column>
                  <el-table-column prop="drugname" align="center" show-overflow-tooltip width="242">
										<template slot="header" slot-scope="scope">
										  <span style="color: #F56C6C">*&nbsp;</span><span>药物名称</span>
										</template>			
                    <template slot-scope="scope">
                      <el-form-item size="small" label-width="0"	 :prop="`pthInfo.medicineName[${scope.$index}].drugname`":rules="[
                        { required: true, message: '药物名称不能为空', trigger: 'blur' }
                      ]">
                        <el-input size="small" type="text" placeholder="请输入药物名称" v-model="scope.row.drugname">
                        </el-input>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column prop="usage" width="120" size="small" align="center" show-overflow-tooltip>
										<template slot="header" slot-scope="scope">
										  <span style="color: #F56C6C">*&nbsp;</span><span>用法</span>
										</template>								 
                    <template slot-scope="scope">
                      <el-form-item size="small" label-width="0"	 :prop="`pthInfo.medicineName[${scope.$index}].usage`":rules="[
                        { required: true, message: '请选择药品用法', trigger: 'change' }
                      ]">
                        <el-select size="mini" style="width: 100%" v-model="scope.row.usage" placeholder="请选择">
                          <el-option v-for="item in medicineWays" :key="item.value" :label="item.label"
                                     :value="item.value">
                          </el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column prop="frequency" width="242" size="small" align="center"
                                   show-overflow-tooltip>
										<template slot="header" slot-scope="scope">
										  <span style="color: #F56C6C">*&nbsp;</span><span>频次</span>
										</template>							 
                    <template slot-scope="scope">
                      <el-form-item size="small" label-width="0"	 :prop="`pthInfo.medicineName[${scope.$index}].frequency`":rules="[
                        { required: true, message: '请选择用药频次', trigger: 'change' }
                      ]">
                        <el-select v-model="scope.row.frequency" size="small" placeholder="请选择">
                          <el-option v-for="item in $dictUtils.getDictList('MEDICINE_TIMES')" :key="item.value"
                                     :label="item.label" :value="item.value">
                          </el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column prop="code" width="300" align="center" show-overflow-tooltip>
                    <template slot="header" slot-scope="scope">
                      <span style="color: #F56C6C">*&nbsp;</span><span>单次用量</span>
                    </template>
										<template slot-scope="scope">
                      <div style="display: flex">
                        <el-form-item size="small" label-width="0"	 :prop="`pthInfo.medicineName[${scope.$index}].singledose`":rules="[
                        { required: true, message: '请输入单次用量', trigger: 'blur' }
                      ]">
                          <el-input size="small" style="width: 170px" type="text" placeholder="请输入"
                                    v-model="scope.row.singledose">
                          </el-input>
                        </el-form-item>
                        <el-form-item size="small" label-width="0"	 :prop="`pthInfo.medicineName[${scope.$index}].singleusageUnit`":rules="[
                        { required: true, message: '请选择用量单位', trigger: 'change' }
                      ]">
                          <el-select v-model="scope.row.singleusageUnit" style="width: 100px" size="small"
                                     placeholder="请选择">
                            <el-option v-for="item in $dictUtils.getDictList('MEDICINE_UNIT')" :key="item.value"
                                       :label="item.label" :value="item.value">
                            </el-option>
                          </el-select>
                        </el-form-item>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column prop="code" width="300" align="center" show-overflow-tooltip>
                    <template slot="header" slot-scope="scope">
                      <span style="color: #F56C6C">*&nbsp;</span><span>用药时限</span>
                    </template>
										<template slot-scope="scope">
                      <div style="display: flex">
                        <el-form-item size="small" label-width="0"	 :prop="`pthInfo.medicineName[${scope.$index}].yearsofmedicationuse`":rules="[
                        { required: true, message: '请输入用药时限', trigger: 'blur' }
                      ]">
                          <el-input size="small" type="text" style="width: 170px" placeholder="请输入"
                                    v-model="scope.row.yearsofmedicationuse">
                          </el-input>
                        </el-form-item>
                        <el-form-item size="small" label-width="0"	 :prop="`pthInfo.medicineName[${scope.$index}].unitofmedicationyears`":rules="[
                        { required: true, message: '请选择时限单位', trigger: 'change' }
                      ]">
                          <el-select style="width: 100px" size="small" v-model="scope.row.unitofmedicationyears"
                                     placeholder="请选择">
                            <el-option v-for="item in $dictUtils.getDictList('MEDICINE_TIMEUNIT')" :key="item.value"
                                       :label="item.label" :value="item.value">
                            </el-option>
                          </el-select>
                        </el-form-item>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column prop="medicationcompliance" width="242" align="center"
                                   show-overflow-tooltip>
                    <template slot="header" slot-scope="scope">
                      <span style="color: #F56C6C">*&nbsp;</span><span>服药依从性</span>

                    </template>
                    <template slot-scope="scope">
                      <el-form-item size="small" label-width="0"	 :prop="`pthInfo.medicineName[${scope.$index}].medicationcompliance`":rules="[
                        { required: true, message: '请选择服药依从性', trigger: 'change' }
                      ]">
                        <el-select size="small" v-model="scope.row.medicationcompliance" placeholder="请选择">
                          <el-option v-for="item in $dictUtils.getDictList('MEDICINE_STATE')" :key="item.value"
                                     :label="item.label" :value="item.value">
                          </el-option>
                        </el-select>
                      </el-form-item>

                    </template>
                  </el-table-column>
                  <el-table-column prop="otherinstructions" label="其他说明" width="242" align="center"
                                   show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-form-item size="small" label-width="0"	 :prop="`pthInfo.medicineName[${scope.$index}].otherinstructions`":rules="[
                      ]">
                        <el-input size="small" type="text" placeholder="请输入" v-model="scope.row.otherinstructions">
                        </el-input>
                      </el-form-item>

                    </template>
                  </el-table-column>
                  <el-table-column width="80" label="操作" fixed="right">
                    <template slot-scope="scope">
                      <el-form-item size="small" label-width="0"	 >
                        <el-button @click="medicineNameDel(scope.$index)" type="text" icon="el-icon-del" size="small">
                          删除
                        </el-button>
                      </el-form-item>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
              <el-col :span="24">
                <el-divider></el-divider>
              </el-col>
              <el-col :span="24">
                <el-form-item label="非规划接种史" :rules="[]">
                  <el-button icon="el-icon-plus" type="primary" @click="handleAddVaccineName">添加</el-button>
                </el-form-item>
              </el-col>
              <el-col :span="24" v-if="inputForm.pthInfo.vaccineName.length">
                <el-table :data="inputForm.pthInfo.vaccineName" border size="medium" class="table"
                          style="width: 850px;">
                  <el-table-column fixed="left" type="index" label="序号" width="50"></el-table-column>
                  <el-table-column prop="name" align="center" show-overflow-tooltip width="242" label="名称">
                    <template slot-scope="scope">
                      <el-input size="small" type="text" placeholder="请输入名称" v-model="scope.row.name">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column prop="date" label="接种日期" size="small" align="center" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-date-picker v-model="scope.row.date" size="small" type="date" value-format="yyyy-MM-dd"
                                      placeholder="选择日期">
                      </el-date-picker>
                    </template>
                  </el-table-column>
                  <el-table-column prop="unit" label="接种机构" width="300" align="center" show-overflow-tooltip>
                    <template slot-scope="scope">
                      <el-input size="small" type="text" placeholder="请输入" v-model="scope.row.unit">
                      </el-input>
                    </template>
                  </el-table-column>
                  <el-table-column width="80" label="操作" fixed="right">
                    <template slot-scope="scope">
                      <el-button @click="vaccineNameDel(scope.$index)" type="text" icon="el-icon-del" size="small">
                        删除
                      </el-button>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
              <el-col :span="24">
                <el-divider></el-divider>
              </el-col>
              <el-col :span="24">
                <el-form-item label="健康评价" prop="pthInfo.healthScore" :rules="[]">
                  <el-input v-model="inputForm.pthInfo.healthScore" placeholder="请填写健康评价"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="健康指导" prop="pthInfo.healthEvaluation" :rules="[]">
                  <el-checkbox v-for="(item, index) in inputForm.pthInfo.healthEvaluation" :key="index"
                               v-model="item.checked">{{
                      item.label
                    }}
                  </el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="危险因素控制"  :rules="[]">
                  <el-checkbox v-for="(item, index) in inputForm.pthInfo.dangerous" :key="index"
                               v-model="item.checked">{{
                      item.label
                    }}
                  </el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="8" v-if="inputForm.pthInfo.dangerous">
                <el-form-item label="减体重(kg)" :rules="[]" prop="pthInfo.dangerous[4].name">
                  <el-input :disabled="inputForm.pthInfo.dangerous && !inputForm.pthInfo.dangerous[4].checked"
                            size="small" type="text" placeholder="请输入" v-model="inputForm.pthInfo.dangerous[4].name">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8" v-if="inputForm.pthInfo.dangerous">
                <el-form-item label="接种疫苗名称" :rules="[]" prop="pthInfo.dangerous[5].name">
                  <el-input :disabled="inputForm.pthInfo.dangerous && !inputForm.pthInfo.dangerous[5].checked"
                            size="small" type="text" placeholder="请输入" v-model="inputForm.pthInfo.dangerous[5].name">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8" v-if="inputForm.pthInfo.dangerous">
                <el-form-item label="其他说明" :rules="[]" prop="pthInfo.dangerous[6].name">
                  <el-input :disabled="!inputForm.pthInfo.dangerous[6].checked" size="small" type="text"
                            placeholder="请输入" v-model="inputForm.pthInfo.dangerous[6].name">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-collapse-item>
        </el-collapse>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <!--      <el-button size="small" type="primary" @click="test()">test</el-button>-->
        <el-button size="small" @click="visible = false">关闭</el-button>
        <el-button size="small" type="primary" v-if="method != 'view'" @click="doSubmit()"
                   v-noMoreClick>确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import tjPhealthInfoService from '@/api/phealth/tjPhealthInfoService'
import {
  zhiYeBaoLuLabelList, medicineWays, naoXueGuanJiBingLabelList, shenZangJiBingLabelList, xinZangJiBingLabelList,
  xueGuanJiBingLabelList, yanBuJiBingLabelList, oldmanspecialtypeLabelList, eatinghabitsLabelList, symptomLabelList
} from './constants'

export default {
  data () {
    const ruleSymptom = (rule, value, callback) => {
      console.log(symptomLabelList.filter(item => item.checked), 'arr', symptomLabelList)
      if (symptomLabelList.filter(item => item.checked).length > 0) {
        callback()
      } else {
        callback(new Error('请选择症状!'))
      }
    }
    return {
      ruleSymptom: [{validator: ruleSymptom, trigger: 'change'}],
      addressPlaceholder: '正在加载中。。。',
      addressTreeData: [],
      zhiYeBaoLuLabelList,
      medicineWays,
      naoXueGuanJiBingLabelList,
      shenZangJiBingLabelList,
      xinZangJiBingLabelList,
      xueGuanJiBingLabelList,
      yanBuJiBingLabelList,
      activeNames: ['1', '2'],
      oldmanspecialtypeLabelList,
      eatinghabitsLabelList,
      symptomLabelList,
      title: '',
      method: '',
      phId: '',
      submitParam: {},
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        record: {
          id: '',
          age: '',
          tjDate: '', // 体检日期
          tjType: '', // 体检类型
          archiveId: '', // 人员档案ID
          tjState: ''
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
        pthInfo: {
          recordId: '',
          meal: '0',
          brushing: '0',
          clothes: '0',
          wc: '0',
          activity: '0',
          score: '',
          livemaintenance: '',
          oldmanspecialtype: '',
          teeth: '',
          toothles: '',
          decayedtooth: '',
          falsetooth: '',
          // [
          // {value: '0', checked: false},
          // {value: '1', checked: false},
          // {value: '2', checked: false},
          // {value: '3', checked: false}
          // ],
          olamanattentionlevel: '',
          nurseattend: '',
          eyeindex: '',
          toothincomplete: '',
          healthguide: '',
          employer: '',
          nation: '',
          career: '',
          homeType: '',
          religion: '',
          nowAddress: '',
          nativeplace: '',
          jieDao: '',
          juWeiHui: '',
          personPhone: '',
          emergencyContact: '',
          contactPhone: '',
          code: '',
          responsibilitydoctor: '',
          symptom: [],
          oldhealth: '',
          oldlife: '',
          oldcognition: '',
          oldemotional: '',
          exerciserate: '',
          exercisedate: '',
          exerciseyear: '',
          exerciseway: '',
          eatinghabits: '',
          smokinghabit: '',
          smokingnumber: '',
          smokingstart: '',
          smokingend: '',
          drinkingrate: '',
          drinkingcount: '',
          stopdrinking: '',
          stopdrinkingYear: '',
          drinkingstart: '',
          drunk: '',
          drinkingspecies: '',
          worksituation: '',
          // work: '',
          // workdate: '',
          fc: [],
          // fcfhcs: '',
          // fcfhcsy: '',
          // fswz: '',
          // fswzfhcs: '',
          // fswzfhcsy: '',
          // wlys: '',
          // wlysfhcs: '',
          // wlysfhcsy: '',
          // hxwz: '',
          // hxwzfhcs: '',
          // hxwzfhcsy: '',
          // jcsqt: '',
          // qtfhcs: '',
          // qtfhcsy: '',
          naoXueGuanJiBing: '',
          naoXueGuanJiBingStr: '',
          shenZangJiBing: '',
          shenZangJiBingStr: '',
          xinZangJiBing: '',
          xinZangJiBingStr: '',
          xueGuanJiBing: '',
          xueGuanJiBingStr: '',
          yanBuJiBing: '',
          yanBuJiBingStr: '',
          shenJingXiTongJiBing: '',
          shenJingXiTongJiBingStr: '',
          qiTaXiTongJiBing: '',
          qiTaXiTongJiBingStr: '',
          hospitalHistory: '',
          reason: '',
          sickCode: '',
          hospitaldate: '',
          familySickHistory: '',
          medicineName: [],
          vaccineName: [],
          healthScore: '',
          healthEvaluation: '',
          // [
          //         {
          //           label: '纳入慢性病患者健康管理',
          //           value: '0',
          //           checked: false
          //         },
          //         {
          //           label: '建议复查',
          //           value: '1',
          //           checked: false
          //         },
          //         {
          //           label: '建议转诊',
          //           value: '2',
          //           checked: false
          //         }
          //       ],
          dangerous: [
            {
              label: '戒烟',
              value: '0',
              checked: false
            }, {
              label: '健康饮酒',
              value: '1',
              checked: false
            }, {
              label: '饮食',
              value: '2',
              checked: false
            }, {
              label: '锻炼',
              value: '3',
              checked: false
            }, {
              label: '减体重',
              value: '4',
              checked: false,
              name: ''
            }, {
              label: '建议接种疫苗',
              value: '5',
              checked: false,
              name: ''
            }, {
              label: '其他',
              value: '6',
              checked: false,
              name: ''
            }
          ]
        }
      },
      addressSelectProps: {
        lazy: true,
        lazyLoad: this.getAddress
      },
      teethOption: {
        teethOne: '',
        teethTwo: '',
        teethThree: '',
        teethFour: ''
      },
      toothles: ['', '', '', ''],
      decayedtooth: ['', '', '', ''],
      falsetooth: ['', '', '', '']
    }
  },
  computed: {
    teeth: {
      get () {
        let str = Object.values(this.teethOption)
        return str
      },
      set (newValue) {
        // const list = newValue.split(',')
        const labelList = Object.keys(this.teethOption)
        labelList.forEach((item, index) => {
          this.teethOption[item] = newValue[index] || ''
        })
      }
    },
    symptomDisabel: function () {
      return this.symptomLabelList.some((item) => {
        if (item.index === '0' && item.checked) {
          return true
        }
      })
    }
  },
  watch: {
    // 监听正常选项，重置非正常
    'teethOption.teethOne': {
      handler (newValue, oldValue) {
        if (newValue === '1') {
          for (const key in this.teethOption) {
            if (key !== 'teethOne') {
              this.teethOption[key] = 0
            }
          }
        }
      },
      deep: true // 开启深度监听
    }
  },
  components: {},
  methods: {
    handleSymptomChange (item) {
      // 如果选择的是"无症状"(index=0)
      if (item.index === '0' && item.checked) {
        // 取消选择其他所有症状
        this.symptomLabelList.forEach(symptom => {
          if (symptom.index !== '0') {
            symptom.checked = false
          }
        });
      }
      // 如果选择了其他症状，则取消"无症状"选项
      else if (item.index !== '0' && item.checked) {
        const asymptomatic = this.symptomLabelList.find(s => s.index === '0');
        if (asymptomatic) {
          asymptomatic.checked = false;
        }
      }

      // 更新表单验证
      // this.$nextTick(() => {
      //   this.$refs.form.validateField('pthInfo.symptom');
      // });
    },
    hospitalHistoryDel (index) {
      this.inputForm.pthInfo.hospitalHistory.splice(index, 1)
    },
    familySickHistoryDel (index) {
      this.inputForm.pthInfo.familySickHistory.splice(index, 1)
    },
    medicineNameDel (index) {
      this.inputForm.pthInfo.medicineName.splice(index, 1)
    },
    vaccineNameDel (index) {
      this.inputForm.pthInfo.vaccineName.splice(index, 1)
    },
    // 齿列操作
    teethHandel (e) {
      if (e === '1') {
        this.teethOption.teethOne = '0'
      }
    },
    // 职业暴露
    handleAddFc () {
      this.inputForm.pthInfo.fc.push({
        toxicspecies: '',
        toxicdesc: '',
        protective: '',
        descripofprotective: '',
        remarks: ''
      })
    },
    worksituationHandel (e) {
      // 如果不存在职业暴露的情况，则清除危害记录
      if (e === '0') {
        this.inputForm.pthInfo.fc = []
      }
    },
    handleAddHosHis () {
      this.inputForm.pthInfo.hospitalHistory.push({
        date: [],
        resule: '',
        name: '',
        code: ''
      })
    },
    handleAddfamilySickHistory () {
      this.inputForm.pthInfo.familySickHistory.push({
        date: [],
        resule: '',
        name: '',
        code: ''
      })
    },
    handleAddMedicineName () {
      this.inputForm.pthInfo.medicineName.push({
        drugname: '',
        usage: '',
        frequency: '',
        singledose: '',
        singleusageUnit: '',
        unitofmedicationyears: '',
        yearsofmedicationuse: '',
        medicationcompliance: '',
        otherinstructions: ''
      })
    },
    handleAddVaccineName () {
      this.inputForm.pthInfo.vaccineName.push({
        name: '',
        date: '',
        unit: ''
      })
    },
    handleYSXG (e) {
      console.log(e)
    },
    getSaveData () {
      let inputForm = JSON.parse(JSON.stringify(this.inputForm.pthInfo))
      inputForm.oldmanspecialtype = JSON.stringify(inputForm.oldmanspecialtype)
      inputForm.nowAddress = JSON.stringify(inputForm.nowAddress)
      inputForm.nativeplace = JSON.stringify(inputForm.nativeplace)
      inputForm.eatinghabits = JSON.stringify(inputForm.eatinghabits)
      inputForm.naoXueGuanJiBing = inputForm.naoXueGuanJiBing.map(item => item === '999' ? inputForm.naoXueGuanJiBingStr : item)
      inputForm.naoXueGuanJiBing = JSON.stringify(inputForm.naoXueGuanJiBing)
      delete inputForm.naoXueGuanJiBingStr
      inputForm.shenZangJiBing = inputForm.shenZangJiBing.map(item => item === '999' ? inputForm.shenZangJiBingStr : item)
      inputForm.shenZangJiBing = JSON.stringify(inputForm.shenZangJiBing)
      delete inputForm.shenZangJiBingStr
      inputForm.xinZangJiBing = inputForm.xinZangJiBing.map(item => item === '999' ? inputForm.xinZangJiBingStr : item)
      inputForm.xinZangJiBing = JSON.stringify(inputForm.xinZangJiBing)
      delete inputForm.xinZangJiBingStr
      inputForm.xueGuanJiBing = inputForm.xueGuanJiBing.map(item => item === '999' ? inputForm.xueGuanJiBingStr : item)
      inputForm.xueGuanJiBing = JSON.stringify(inputForm.xueGuanJiBing)
      delete inputForm.xueGuanJiBingStr
      inputForm.yanBuJiBing = inputForm.yanBuJiBing.map(item => item === '999' ? inputForm.yanBuJiBingStr : item)
      inputForm.yanBuJiBing = JSON.stringify(inputForm.yanBuJiBing)
      delete inputForm.yanBuJiBingStr
      inputForm.shenJingXiTongJiBing = inputForm.shenJingXiTongJiBing === '999' ? inputForm.shenJingXiTongJiBingStr : inputForm.shenJingXiTongJiBing
      inputForm.qiTaXiTongJiBing = inputForm.qiTaXiTongJiBing === '999' ? inputForm.qiTaXiTongJiBingStr : inputForm.qiTaXiTongJiBing
      delete inputForm.shenJingXiTongJiBingStr
      delete inputForm.qiTaXiTongJiBingStr
      inputForm.hospitalHistory.forEach((item) => {
        item.indate = item.date[0]
        item.outdate = item.date[1]
      })
      inputForm.hospitalHistory = JSON.stringify(inputForm.hospitalHistory)
      inputForm.familySickHistory.forEach((item) => {
        item.indate = item.date[0]
        item.outdate = item.date[1]
      })
      inputForm.familySickHistory = JSON.stringify(inputForm.familySickHistory)
      inputForm.medicineName = JSON.stringify(inputForm.medicineName)
      inputForm.vaccineName = JSON.stringify(inputForm.vaccineName)
      inputForm.healthEvaluation = JSON.stringify(inputForm.healthEvaluation)
      inputForm.dangerous = JSON.stringify(inputForm.dangerous)
      inputForm.symptom = JSON.stringify(this.symptomLabelList.filter(item => item.checked).map((item) => {
        return {
          name: item.name,
          index: item.index
        }
      }))
      // 齿列数据处理
      this.teeth = this.teeth.map(item => item.toString())
      inputForm.teeth = JSON.stringify(this.teeth)
      inputForm.toothles = this.teeth[1] === '1' ? this.toothles.join(',') : ''
      inputForm.decayedtooth = this.teeth[2] === '1' ? this.decayedtooth.join(',') : ''
      inputForm.falsetooth = this.teeth[3] === '1' ? this.falsetooth.join() : ''
      // 职业暴露
      inputForm.fc = JSON.stringify(inputForm.fc)
      return inputForm
    },
    getAddress (node, resolve) {
      const {level} = node
      if (level === 0) {
        this.$http({
          url: '/crpt/tjRegion/provinceList',
          method: 'get'
        }).then(({data}) => {
          const nodes = data.map((item) => {
            return {
              value: item.name,
              label: item.name,
              type: 'province',
              id: item.id
            }
          })
          resolve(nodes)
        })
      } else if (level === 1) {
        this.$http({
          url: '/crpt/tjRegion/cityList',
          method: 'get',
          params: {
            province: node.data.id
          }
        }).then(({data}) => {
          const citynodes = data.map((item) => {
            return {
              value: item.name,
              label: item.name,
              type: 'city',
              id: item.id
            }
          })
          resolve(citynodes)
        })
      } else if (level === 2) {
        console.log(node.parent.data.id)
        this.$http({
          url: '/crpt/tjRegion/areaList',
          method: 'get',
          params: {
            province: node.parent.data.id,
            city: node.data.id
          }
        }).then(({data}) => {
          const areanodes = data.map((item) => {
            return {
              value: item.name,
              label: item.name,
              type: 'area',
              id: item.id,
              leaf: true
            }
          })
          resolve(areanodes)
        })
      }
    },
    getAddressTree () {
      this.$http({
        url: '/crpt/tjRegion/regionTreeData',
        method: 'get'
      }).then(({data}) => {
        this.addressPlaceholder = '请选择'
        this.addressTreeData = data
      })
    },
    init (method, id) {
      this.method = method
      this.inputForm.id = id
      this.getAddressTree()
      if (method === 'add') {
        this.title = `新建公卫非体检项目健康信息`
      } else if (method === 'edit') {
        this.title = '云公卫问诊信息录入'
      } else if (method === 'view') {
        this.title = '查看公卫非体检项目健康信息'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        console.log(this.$refs.inputForm)
        this.$refs.inputForm.resetFields()
        if (method === 'edit' || method === 'view') { // 修改或者查看
          this.loading = true
          tjPhealthInfoService.queryById(this.inputForm.id).then(({data}) => {
            this.inputForm.record = this.recover(this.inputForm.record, data.record)
            this.inputForm.archive = this.recover(this.inputForm.archive, data.record.archive)
            this.inputForm.pthInfo = this.recover(this.inputForm.pthInfo, data.pthInfo)
            this.dataFormat()
            if (data.pthInfo) {
              this.phId = data.pthInfo.id
              this.teeth = (data.pthInfo.teeth && JSON.parse(data.pthInfo.teeth)) || []
              this.toothles = (data.pthInfo.toothles && data.pthInfo.toothles.split(',')) || []
              this.decayedtooth = (data.pthInfo.decayedtooth && data.pthInfo.decayedtooth.split(',')) || []
              this.falsetooth = (data.pthInfo.falsetooth && data.pthInfo.falsetooth.split(',')) || []
            }
            this.loading = false
          })
        }
      })
    },
    dataFormat () {
      if (!this.inputForm.pthInfo.oldmanspecialtype) {
        this.inputForm.pthInfo.oldmanspecialtype = [
          {value: '0', checked: false},
          {value: '1', checked: false},
          {value: '2', checked: false},
          {value: '3', checked: false}
        ]
      } else {
        this.inputForm.pthInfo.oldmanspecialtype = JSON.parse(this.inputForm.pthInfo.oldmanspecialtype)
      }
      if (!this.inputForm.pthInfo.fc) {
        this.inputForm.pthInfo.fc = []
      } else {
        this.inputForm.pthInfo.fc = JSON.parse(this.inputForm.pthInfo.fc)
      }
      if (!this.inputForm.pthInfo.symptom) {
        this.inputForm.pthInfo.symptom = []
      } else {
        // this.inputForm.pthInfo.symptom = []
        let ArrB = JSON.parse(this.inputForm.pthInfo.symptom)
        for (const itemB of ArrB) {
          for (const itemA of this.symptomLabelList) {
            if (itemA.index === itemB.index) {
              itemA.checked = true
            }
          }
        }
        // console.log(this.symptomLabelList)
      }
      if (!this.inputForm.pthInfo.nowAddress) {
        this.inputForm.pthInfo.nowAddress = []
      } else {
        this.inputForm.pthInfo.nowAddress = JSON.parse(this.inputForm.pthInfo.nowAddress)
      }
      console.log(this.inputForm.pthInfo.nowAddress)
      if (!this.inputForm.pthInfo.nativeplace) {
        this.inputForm.pthInfo.nativeplace = []
      } else {
        this.inputForm.pthInfo.nativeplace = JSON.parse(this.inputForm.pthInfo.nativeplace)
      }
      if (!this.inputForm.pthInfo.eatinghabits) {
        this.inputForm.pthInfo.eatinghabits = []
      } else {
        this.inputForm.pthInfo.eatinghabits = JSON.parse(this.inputForm.pthInfo.eatinghabits)
      }
      if (!this.inputForm.pthInfo.naoXueGuanJiBing) {
        this.inputForm.pthInfo.naoXueGuanJiBing = []
      } else {
        this.inputForm.pthInfo.naoXueGuanJiBing = JSON.parse(this.inputForm.pthInfo.naoXueGuanJiBing)
      }
      if (!this.inputForm.pthInfo.shenZangJiBing) {
        this.inputForm.pthInfo.shenZangJiBing = []
      } else {
        this.inputForm.pthInfo.shenZangJiBing = JSON.parse(this.inputForm.pthInfo.shenZangJiBing)
      }
      if (!this.inputForm.pthInfo.xinZangJiBing) {
        this.inputForm.pthInfo.xinZangJiBing = []
      } else {
        this.inputForm.pthInfo.xinZangJiBing = JSON.parse(this.inputForm.pthInfo.xinZangJiBing)
      }
      if (!this.inputForm.pthInfo.xueGuanJiBing) {
        this.inputForm.pthInfo.xueGuanJiBing = []
      } else {
        this.inputForm.pthInfo.xueGuanJiBing = JSON.parse(this.inputForm.pthInfo.xueGuanJiBing)
      }
      if (!this.inputForm.pthInfo.yanBuJiBing) {
        this.inputForm.pthInfo.yanBuJiBing = []
      } else {
        this.inputForm.pthInfo.yanBuJiBing = JSON.parse(this.inputForm.pthInfo.yanBuJiBing)
      }
      if (!this.inputForm.pthInfo.hospitalHistory) {
        this.inputForm.pthInfo.hospitalHistory = []
      } else {
        this.inputForm.pthInfo.hospitalHistory = JSON.parse(this.inputForm.pthInfo.hospitalHistory)
      }
      if (!this.inputForm.pthInfo.familySickHistory) {
        this.inputForm.pthInfo.familySickHistory = []
      } else {
        this.inputForm.pthInfo.familySickHistory = JSON.parse(this.inputForm.pthInfo.familySickHistory)
      }
      if (!this.inputForm.pthInfo.medicineName) {
        this.inputForm.pthInfo.medicineName = []
      } else {
        this.inputForm.pthInfo.medicineName = JSON.parse(this.inputForm.pthInfo.medicineName)
      }
      if (!this.inputForm.pthInfo.vaccineName) {
        this.inputForm.pthInfo.vaccineName = []
      } else {
        this.inputForm.pthInfo.vaccineName = JSON.parse(this.inputForm.pthInfo.vaccineName)
      }
      if (!this.inputForm.pthInfo.healthEvaluation) {
        this.inputForm.pthInfo.healthEvaluation = [
          {
            label: '建议转诊',
            value: '0',
            checked: false
          },
          {
            label: '纳入慢性病患者健康管理',
            value: '1',
            checked: false
          },
          {
            label: '建议复查',
            value: '2',
            checked: false
          }
        ]
      } else {
        this.inputForm.pthInfo.healthEvaluation = JSON.parse(this.inputForm.pthInfo.healthEvaluation)
      }
      if (!this.inputForm.pthInfo.dangerous) {
        this.inputForm.pthInfo.dangerous = [
          {
            label: '戒烟',
            value: '0',
            checked: false
          }, {
            label: '健康饮酒',
            value: '1',
            checked: false
          }, {
            label: '饮食',
            value: '2',
            checked: false
          }, {
            label: '锻炼',
            value: '3',
            checked: false
          }, {
            label: '减体重',
            value: '4',
            checked: false,
            name: ''
          }, {
            label: '建议接种疫苗',
            value: '5',
            checked: false,
            name: ''
          }, {
            label: '其他',
            value: '6',
            checked: false,
            name: ''
          }
        ]
      } else {
        this.inputForm.pthInfo.dangerous = JSON.parse(this.inputForm.pthInfo.dangerous)
      }
    },
    // 表单提交id =
    doSubmit () {
      this.$refs['inputForm'].validate((valid, fields) => {
        if (valid) {
          let submitForm = this.getSaveData()
          submitForm.id = this.phId
          submitForm.recordId = this.inputForm.record.id
          tjPhealthInfoService.save(submitForm).then(({data}) => {
            this.visible = false
            this.$message.success(data)
            this.$emit('refreshDataList')
            this.loading = false
          }).catch((e) => {
            console.log(e, '表单校验未通过')
            this.loading = false
          })
        } else {
          let list = fields[Object.keys(fields)[0]] || []
          if (list.length > 0) {
            this.$message.warning(list[0].message)
          }
          // 获取未通过的第一个表单
          const firstErrorField = Object.keys(fields)[0]
          if (firstErrorField) {
            const formEl = this.$refs['inputForm'].$el
            // 找到对应的 DOM 元素
            const el = formEl.querySelector(`[for="${firstErrorField}"]`)
            if (el) {
              // 滚动到该元素位置
              el.scrollIntoView({behavior: 'smooth', block: 'center'})
            } else {
              console.log('未找到对应的表单项元素')
            }
          }
        }
      })
    }
  }
}
</script>
