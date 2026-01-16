export default {
  namespaced: true,
  state: {
    // 侧边栏, 折叠状态，个人登记
    sidebarFoldIndividualRegistration: false,
    // 科室录入侧边栏
    departmentEntrySide: false,
    unitSidebarStatus: true,
    consultationStatus: false,
    systemFontSize: 100
  },
  mutations: {
    updateSidebarFoldIndividualRegistration (state, fold) {
      state.sidebarFoldIndividualRegistration = fold
    },
    updateDepartmentEntrySide (state, fold) {
      state.departmentEntrySide = fold
    },
    UPDATE_UNITSIDEBAR (state, fold) {
      state.unitSidebarStatus = fold
    },
    UPDATE_CONSULTATIONSTATUS (state, fold) {
      state.consultationStatus = fold
    },
    SET_SIZE (state, size) {
      state.systemFontSize = 100 + Number(size)
    }
  }
}
