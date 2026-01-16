<template>
  <div>
    <el-breadcrumb separator="/">
      <el-breadcrumb-item :to="{ path: item.href || '/', query: item.query || {} }"
                          v-for="(item, index) in breadMenuList"
                          :key="item.id"

      >
        <span :class="index === breadMenuList.length -1 ? 'colorStyle' : ''">{{ item.name }}</span>
         </el-breadcrumb-item>
<!--      <el-breadcrumb-item><a href="/" style="color: #0243FF">子页</a></el-breadcrumb-item>-->
    </el-breadcrumb>
  </div>

</template>

<script>
export default {
  data () {
    return {
    }
  },
  computed: {
    /**
     * 2023/12/19 20:56
     * 作者：赵小赵先生
     * 组装面包屑list
     **/
    breadMenuList () {
      // 先拿到当前路由信息
      let route = this.$route
      let menuDate = JSON.parse(localStorage.getItem('routerFrontList'))
      // 根据fullPath在menuDate查询当前菜单信息
      let menuInfo = this.searchNode(menuDate, decodeURI(route.fullPath))
      // 将查询结果赋值导vuexx
      this.$store.commit('menu/SET_MENU_INFO', menuInfo)
      // /level2Menu/level2Menu菜单设置meta信息
      if (menuInfo.href.includes('/level2Menu/level2Menu')) {
        this.$route.meta.menuId = menuInfo.id
        this.$route.meta.title = menuInfo.name
        this.$route.meta.parentIds = menuInfo.parentIds
        this.$route.meta.isAlive = true
      }
      //  获取到当前菜单父级
      let arr = menuInfo.parentIds.split(',')
      let arr1 = []
      arr.forEach((item) => {
        // 循环父级id查找菜单信息
        let obj = this.getMenuInfo(item)
        if (obj) {
          obj.name = obj.name === '系统前台' ? '首页' : obj.name
          arr1.push(obj)
        }
      })
      arr1.push({
        id: menuInfo.id,
        name: menuInfo.name,
        href: menuInfo.href
      })
      return arr1
    }
  },
  methods: {
    searchNode (treeData, fullPath) {
      for (let node of treeData) {
        if (node.href === fullPath) {
          return node
        }

        if (node.children && node.children.length > 0) {
          const result = this.searchNode(node.children, fullPath)
          if (result) {
            return result
          }
        }
      }
      return null
    },
    /**
     * 2023/12/19 17:54
     * 作者：赵小赵先生
     * @param 菜单id
     * 递归查找菜单
     **/
    getMenuInfo (id) {
      let menuList = JSON.parse(localStorage.getItem('routerFrontList'))
      let res = findNodeById(menuList[0], id)
      return res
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
</script>

<style scoped>
.colorStyle{
  color: #0243FF;
}
</style>
