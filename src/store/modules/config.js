export default {
  namespaced: true,
  state: {
    consoleUrl: '',
    webUrl: '',
    fastReportUrl: '',
    highlightColor: '', // 高提示颜色
    lowHighlightColor: '', // 低提示颜色
    positiveAlertColor: '', // 阳性提示颜色
    reviewCount: '',     // 总检次数
    isFeePaidAllowedPhysicalExam: ''   // 未收费是否允许体检
  },
  mutations: {
    updateUrl (state, config) {
      state.consoleUrl = config.consoleUrl
      state.webUrl = config.webUrl
      state.fastReportUrl = config.fastReportUrl
      state.highlightColor = config.highlightColor
      state.lowHighlightColor = config.lowHighlightColor
      state.positiveAlertColor = config.positiveAlertColor
      state.reviewCount = config.reviewCount
      state.isFeePaidAllowedPhysicalExam = config.isFeePaidAllowedPhysicalExam
    }
  }
}
