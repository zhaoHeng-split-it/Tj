<template>
  <div class="con" v-loading="loading">
    <div class="top-left-triangle" :style="{'--color': themeColor}">
      <span class="top-title-text">{{menu.name[0]}}</span>
    </div>
    <div class="flow">
<!--      循环二维数组第一层-->
      <template v-for="(item, index) in flowList">
        <div>
<!--          主分支流程 循环二维数组第二层 用以展示两个菜单同级的情况-->
          <div v-for="(items, indexs) in item" class="flow-item">
            <div class="flow-item-contnent" @click="pageJump(items)">
              <div>
                <img :src="(isDevelopment ? 'http://192.168.251.234:8088' : '') + items.picUrl" alt="">
              </div>
              <div class="flow-item-name">
<!--                <el-tooltip class="item" effect="dark" :content="items.name" placement="top-start">-->
                  <span>{{items.name}}</span>
<!--                </el-tooltip>-->

              </div>
            </div>
<!--            子分支流程-->
            <div v-if="items.children && items.children.length"
            class="child-item" :style="{'left': -( 80 * items.children.length / 2 - 40 + (8 * items.children.length / 2 * 2)) + 'px'}">
<!--              子分支箭头-->
              <div class="child-arrow">
                <arrow :themeColor="themeColor"></arrow>
<!--                :rotate="90"-->
              </div>
              <div class="child-item-flow">
                <div v-for="itemChild in items.children" class="child-item-flow-item">
                  <div class="flow-item-contnent" @click="pageJump(itemChild)">
                    <div>
                      <img :src="(isDevelopment ? 'http://192.168.251.234:8088' : '') + items.picUrl" alt="">
                    </div>
                    <div class="flow-item-name">
<!--                      <el-tooltip class="item" effect="dark" :content="itemChild.name" placement="top-start">-->
                        <span>{{itemChild.name}}</span>
<!--                      </el-tooltip>-->
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
<!--        主分支箭头-->
        <template v-if="index !== flowList.length - 1" >
          <div v-if="item.length === 1" class="arrow-style">
<!--            普通箭头-->
            <arrow :themeColor="themeColor"></arrow>
          </div>
          <div v-else style="margin: 0 8px;">
<!--            两个菜单同级的箭头-->
            <arrow2 :themeColor="themeColor"></arrow2>
          </div>
        </template>
      </template>
    </div>
  </div>
</template>

<script>
import menuService from '@/api/menu/menuService'
import arrow from './component/arrow'
import arrow2 from './component/arrow2'
export default {
  data () {
    return {
      loading: false,
      menu: {
        name: ''
      },
      flowList: [],
      menuConfig: {
      },
      themeColor: '#3871FF'
    }
  },
  components: {
    arrow,
    arrow2
  },
  created () {
    this.getData()
  },
  computed: {
    menuInfo: {
      get () {
        return this.$store.state.menu.menuInfo
      }
    },
    isDevelopment () {
      return process.env.NODE_ENV === 'development'
    }
  },
  methods: {
    pageJump (item) {
      if (!item.href) return
      this.$router.push({
        path: item.href
        // name: item.href.replace(/^\//g, '').replace(/[/]/g, '-').replace(/[?]/g, '-').replace(/&/g, '-').replace(/=/g, '-'),
        // query: this.extractQueryParams(item.href)
      })
    },
    extractQueryParams (queryString) {
      const queryParams = {}
      if (!queryString) return queryParams
      queryString = queryString.split('?')[1] || ''
      queryString.split('&').forEach(pair => {
        const [key, value] = pair.split('=')
        queryParams[decodeURIComponent(key)] = decodeURIComponent(value || '')
      })
      return queryParams
    },
    /**
     * 2023/12/19 20:55
     * 作者：赵小赵先生
     * 获取菜单信息
     **/
    getData () {
      this.loading = true
      this.$nextTick(() => {
        // 根据id获取子级菜单
        menuService.getChildMenu({id: this.menuInfo.id}).then(({data}) => {
          this.loading = false
          let tree = this.deduplicateTree(data)
          this.menu = tree[0]
          // this.themeColor = this.menu.remarks
          let menulist = this.menu.children
          // 将后台数据转为二维数组
          let flowList = menulist.reduce((acc, item) => {
            if (!acc[item.sort]) {
              acc[item.sort] = []
            }
            acc[item.sort].push(item)
            return acc
          }, []).filter(arr => arr.length > 0)
          this.flowList = flowList
          // console.log(this.flowList)
        })
      })
    },

    deduplicateTree (tree) {
      const idSet = new Set() // 用于存储已经出现过的 id
      const deduplicatedTree = []

      function deduplicateNode (node) {
        if (!idSet.has(node.id)) {
          idSet.add(node.id) // 将当前节点的 id 加入到集合中
          const newNode = { ...node } // 复制当前节点
          if (newNode.children) {
            newNode.children = newNode.children.map(child => deduplicateNode(child))
                    .filter(Boolean) // 递归处理子节点,并过滤掉 null 值
          }
          return newNode
        }
        return null // 如果当前节点的 id 已经存在,则返回 null
      }

    // 遍历树形结构,对每个节点进行去重处理
      tree.forEach(node => {
        const deduplicatedNode = deduplicateNode(node)
        if (deduplicatedNode) {
          deduplicatedTree.push(deduplicatedNode)
        }
      })

      return deduplicatedTree
    }

  }
}
</script>

<style scoped lang="scss">
div, span, img{
  cursor: pointer;
}
.con {
  //margin: 16px;
  height: 100%;
  background-color: #FFFFFF;
  border-radius: 12px;
}
.top-left-triangle{
  width: 94px;
  height: 94px;
  background-color: #F8FAFF;
  border-radius: 12px 0 12px 0;
  position: relative;
  overflow: hidden;
  .top-title-text{
    color: #fff;
    position: absolute;
    right: 16px;
    bottom: 10px;
    font-size: 24px;
    font-family: Source Han Sans CN, Source Han Sans CN-700;
    font-weight: 700;
    z-index: 10;
  }
}
.top-left-triangle::after {
  content: '';
  display: block;
  position: absolute;
  right: 0;
  bottom: 0;
  width: 0;
  height: 0;
  border-top: 94px solid transparent;
  border-right: 94px solid var(--color);
}
.person :before {

}
.flow {
  display: flex;
  align-items: center;
  justify-content: center;
}
.flow-item {
  position: relative;
  margin-top: 48px;
  img{
    width: 80px;
    height: 80px;
  }
}
.child-item{
  position: absolute;
  padding: 14px 0 0 0;
  //left: 50%;
  //width: 200px;
  //margin-left: -100px;
}
.child-item-flow{
  display: flex;
  flex-wrap: nowrap;
  margin-top: 24px;
  justify-content: space-between;
  .child-item-flow-item{
    margin: 0 8px;
  }
}
.arrow-style{
  width: 54px;
  margin: 0 22px;
  height: 38px;
}
.flow-item-name{
  margin-top: 12px;
  width: 100%;
  white-space: break-spaces;
  color: #555555;
  text-align: center;
  span{
    font-size: 20px;
    font-family: Source Han Sans CN, Source Han Sans CN-700;
    font-weight: 700;
  }
}
.child-arrow{
  width: 54px;
  height: 38px;
  transform: rotate(90deg);
  border-top: 1px solid transparent;
  margin: 0 auto;
}
.flow-item-contnent{
  width: 80px;
  overflow: hidden;
}
//.triangle {
//  width: 0;
//  height: 0;
//  border-width: 47px;
//  border-style: solid;
//  border-color: transparent transparent transparent red;
//  transform: rotate(45deg);
//  transform-origin: 0 100%;
//  //border-radius: 12px;
//}
</style>
