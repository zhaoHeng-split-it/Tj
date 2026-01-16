import gridSelectDialog from '@/components/gridSelectDialog/index'
import departmentEntryService from '@/api/departmentEntry/departmentEntryService'
import step from '@/components/tjStep'
import generalInspection from '@/api/generalInspection/generalInspection.js'
import ExaminationDetails from './deptResuleTable.vue'
import html2canvas from 'html2canvas'
import TjDiseaseForm from './TjDiseaseForm'
import tjDiseaseService from '@/api/diesease/tjDiseaseService'
import reportComponent from '@/components/reportComponent'
import historyRecord from './historyRecord'
export default {
  components: {
    step,
    gridSelectDialog,
    ExaminationDetails,
    TjDiseaseForm,
    reportComponent,
    historyRecord
  },
  props: {
    componentType: String
  },
  data () {
    return {
      summaryApproveDate: '',
      isShowInfo: false,
      thinkShow: false,
      AIcreateTime: 0,
      AIloading: false,
      thinkAIcreateSuggestText: '',
      AISuggestVisable: false,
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
        config: {
          deptSummaryWords: '',
          summaryDeptWords: '',
          summarySuggestWords: ''
        },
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
        isSummaryApprove: ''
      },
      deptSummaryResult: '',   // 科室小结
      AIcreateSuggestText: '',  // AI总检建议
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
      pdfurl: '',
      tabName: '1',
      tjStatus: ''
    }
  },
  created () {

  },
  activated () {
    this.$bus.$on('DEPARTQUERY', (payload = '', type) => {
      this.resetData()
      this.summaryApproveDate = this.moment().format('YYYY-MM-DD')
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
    /**
     * 2025/12/18 15:49
     * 作者：赵小赵先生
     * 使用历史总检信息
     **/
    useHistory (data) {
      this.createSuggestText = data.summarySuggest
      this.tableData = data.diseaseDTOList
      this.diseaseIds = data.diseaseDTOList.map((item) => {
        return item.diseaseId
      }).join(',')
    },
    historyRecord () {
      this.$refs.historyRecord.init(this.inputForm.id)
    },
    resetData () {
      this.tjConclusion = ''
      this.deptSummaryResult = ''
      this.createSuggestText = ''
      this.tableData = []
      this.AIcreateSuggestText = ''
    },
    /**
     * 2025/7/23 17:14
     * 作者：赵小赵先生
     * 报告打印
     **/
    printReport () {
      // 2 个检报告
      this.$refs.reportComponent.init({
        type: 2,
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
      generalInspection.saveZJ({
        tjConclusion: this.tjConclusion === '-1' ? '其他：' + this.tjConclusionQt : this.tjConclusion,
        isEndSummary: '2',
        deptSummaryResult: this.deptSummaryResult, // 科室结果
        summarySuggest: this.createSuggestText, // 总检建议
        id: this.inputForm.id, // 体检编号
        diseaseList: this.tableData.map((item) => { // 疾病集合，使用map方法对tableData数组进行遍历
          return {
            id: item.diseaseId, // 疾病ID
            deptId: item.deptId, // 科室ID
            dispOrder: item.dispOrder, // 显示顺序
            diseaseName: item.diseaseName,
            record: {
              id: this.inputForm.id // 体检编号
            }
          }
        })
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
        type: '2',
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
        summaryApproveDate: isSummaryApprove === 1 ? this.summaryApproveDate: '',
        tjConclusion: this.tjConclusion === '-1' ? '其他：' + this.tjConclusionQt : this.tjConclusion,
        isSummaryApprove: isSummaryApprove,
        deptSummaryResult: this.deptSummaryResult, // 科室结果
        summarySuggest: this.createSuggestText, // 总检建议
        id: this.inputForm.id, // 体检编号
        diseaseList: this.tableData.map((item) => { // 疾病集合，使用map方法对tableData数组进行遍历
          return {
            id: item.diseaseId, // 疾病ID
            deptId: item.deptId, // 科室ID
            dispOrder: item.dispOrder, // 显示顺序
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
      this.zjSubmit()
    },
    /**
     * 2024/4/10 10:13
     * 作者：赵小赵先生
     * 总检保存请求
     **/
    zjSubmit () {
      this.pageLoading = true
      // 调用generalInspection对象的saveZJ方法，传入一个对象作为参数
      generalInspection.saveZJ({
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
        })
      }).then(({ data }) => { // 调用then方法，处理saveZJ方法返回的Promise对象的结果
        this.pageLoading = false
        this.getBase64Image()
        this.getData(this.inputForm.id)
        this.$message.success(data)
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
    editDiseaseList (id) {
      this.$refs.TjDiseaseForm.init('edit', id)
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
      // 遍历data数组中的每个元素
      console.log(data)
      data.forEach((item) => {
        // 判断tableData数组中是否存在diseaseId等于当前元素的id的元素
        if (!this.tableData.find(items => items.diseaseId === item.id)) {
          // 如果不存在，则将当前元素的相关信息添加到tableData数组中
          this.tableData.push({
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
      this.AIcreateSuggestText = ''
      this.loadingForm = true
      this.createSuggestText = ''
      this.tableData = []
      if (this.$refs.inputForm) {
        this.$refs.inputForm.resetFields()
      }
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
        this.getData(this.inputForm.id)
        this.$message.success(data)
      })
    },
    // 请求当前人员信息
    getData (id) {
      departmentEntryService.queryById(id).then(({ data }) => {
        this.inputForm = this.recover(this.inputForm, data)
        this.comDeptId = data.comDeptId && data.comDeptId.id ? data.comDeptId.id : ''
        this.comBatch = data.comBatch && data.comBatch.id ? data.comBatch.id : ''
        this.getZj()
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
    getZj () {
      this.deptSummaryResultLoading = false
      generalInspection.getZj({
        recordId: this.inputForm.id
      }).then(({ data }) => {
        if (data.unCheckDept && this.pageType === 'generalInspection') {
          this.$alert(`当前人员未完成科室录入,未录入科室：【<strong>${data.unCheckDept}</strong>】`, '提示', {
            dangerouslyUseHTMLString: true,
            confirmButtonText: '确定'
          })
        }
        this.createSuggestText = data.summarySuggest
        this.deptSummaryResultLoading = false
        this.deptSummaryResult = data.deptSummaryResult
        this.tableData = data.diseaseList
        this.tjStatus = data.tjState
        this.isEndSummary = data.isEndSummary
        if (data.summaryApproveDate) {
          this.summaryApproveDate = data.summaryApproveDate
        }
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
    AIcreateSuggest2 () {
      // const BASE_URL = process.env.NODE_ENV !== 'production' ? process.env.VUE_APP_BASE_API : process.env.VUE_APP_SERVER_URL
      // let source = new EventSource(BASE_URL + '/record/tjRecord/askStream?recordId=' + this.inputForm.id + '&token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJleHAiOjE3NDE3NDE5MjksInVzZXJuYW1lIjoiYWRtaW4ifQ.Y5KHhkhzIx9OUHkwV-_EWK6jWRfPhuomBI3duWHu3GQ')
      // // 监听消息的传输
      // source.onmessage = (e) => {
      //   console.log(e)
      // }
      // source.onerror = (e) => {
      //   console.log(e, 'onerror')
      // }
      //
      // fetchEventSource('http://192.168.10.99:3001/api/v1/workspace/qtyx_tj/stream-chat', {
      //   method: 'post',
      //   headers: {
      //     'Authorization': 'Bearer ZBWTB75-A79428J-QC1VG0X-HKCMEAA'
      //   },
      //   body: JSON.stringify({
      //     'message': '你是谁?',
      //     'mode': 'query',
      //     'sessionId': 'identifier-to-partition-chats-by-external-id'
      //   }),
      //   openWhenHidden: true,
      //   onmessage: (msg) => {
      //     console.log(msg)
      //   },
      //   onclose: () => {
      //     console.log('connection closed')
      //   },
      //   onerror: (err) => {
      //     console.log(err)
      //   },
      //   onopen: (response) => {
      //   }
      // })
    },
    /**
     * 2025/3/5 17:11
     * 作者：赵小赵先生
     * AI生成总检建议
     **/
    AIcreateSuggest () {
      this.AISuggestVisable = true
      if (!this.AIcreateSuggestText) {
        this.AIRequest()
      }
    },
    AIRequest () {
      this.AIRequestFail = false
      this.AIloading = true
      this.$http({
        url: '/record/tjRecord/ask',
        method: 'get',
        params: {
          recordId: this.inputForm.id
        }
      }).then(({data}) => {
        this.AIloading = false
        this.AIcreateTime = data.metrics.duration
        let AIcreateSuggestText = data.textResponse.split('</think>')
        this.AIcreateSuggestText = AIcreateSuggestText[1]
        this.thinkAIcreateSuggestText = AIcreateSuggestText[0].replace('<think>', '')
      }).catch(() => {
        this.AIloading = false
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