export default {
  namespaced: true,
  state: {
    menuList: [],
    checkMenu: '',
    menuInfo: {},
    miniMenuList: []
  },
  mutations: {
    DEL_ALL_MINI_MENU (state, val) {
      state.miniMenuList = []
    },
    DEL_OTHERS_MINI_MENU (state, val) {
      state.miniMenuList = state.miniMenuList.filter((item) => {
        return item.meta.menuId === val.meta.menuId
      })
    },
    DEL_MINI_MENU (state, value) {
      state.miniMenuList.splice(value, 1)
    },
    SET_MINI_MENU (state, val) {
      console.log(state.miniMenuList, val)
      let isTrue = state.miniMenuList.find((item) => {
        return item.meta.menuId === val.meta.menuId && item.fullPath === val.fullPath
      })
      if (!isTrue) {
        state.miniMenuList.push(val)
      }
    },
    SET_MENU_INFO (state, val) {
      state.menuInfo = val
    },
    getMenuList (state, menuList) {
      state.menuList = JSON.parse(menuList)
    },
    checkMenuList (state, id = '') {
      if (!id) {
        state.checkMenu = JSON.stringify(state.menuList[0] || '')
      } else {
        state.checkMenu = JSON.stringify(findNodeById(state.menuList[0], id) || '')
      }
      function findNodeById (treeList, id) {
        // 检查当前节点是否为空
        if (!treeList) {
          return null
        }

        // 检查当前节点的 ID 是否匹配
        if (treeList.id === id) {
          return treeList
        }
        // 递归查找子节点
        for (let i = 0; i < treeList.children.length; i++) {
          const result = findNodeById(treeList.children[i], id)
          if (result) {
            return result
          }
        }

        // 在子节点中未找到匹配的节点，返回 null
        return null
      }
    }
  }
}
