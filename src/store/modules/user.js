export default {
  namespaced: true,
  state: {
    id: '',
    name: '',
    loginName: '',
    no: '',
    office: {
      id: '',
      name: ''
    },
    discount: {
      // 组合折扣
      zhMoney: 10,
      // 套餐折扣
      tcMoney: 10,
      // 总折扣
      begMoney: 10
    },
    company: {
      id: '',
      name: ''
    },
    photo: '',
    userTheme: ''
  },
  mutations: {
    updateId (state, id) {
      state.id = id
    },
    updateName (state, name) {
      state.name = name
    },
    updateLoginName (state, loginName) {
      state.loginName = loginName
    },
    updatePhoto (state, photo) {
      state.photo = photo
    },
    updateUserTheme (state, userTheme) {
      state.userTheme = userTheme
    },
    updateUser (state, user) {
      state.id = user.id
      state.name = user.name
      state.loginName = user.loginName
      state.company = user.companyDTO
      state.office = user.officeDTO
      state.no = user.no
      state.photo = user.photo
      state.discount.zhMoney = Number(user.zhMoney)
      state.discount.tcMoney = Number(user.tcMoney)
      state.discount.begMoney = Number(user.begMoney)
      state.userTheme = user.userTheme
      localStorage.setItem('user', JSON.stringify(user))
    }
  }
}
