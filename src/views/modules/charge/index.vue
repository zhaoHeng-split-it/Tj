<template>
  <div class="height-100 page-style page_main">
    <div class="dashboard">
      <h1>体检账单</h1>
      <div class="card-container">
        <!-- 使用 v-for 动态生成卡片 -->
        <router-link v-for="(item, index) in cardList" :key="index" :to="item.path" class="card">
          <img :src="item.icon" :alt="item.title" loading="lazy" />
          <h2>{{ item.title }}</h2>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data () {
    return {
      // 卡片数据统一管理
      cardList: [
        {
          title: "个人收费",
          path: "/charge/personalCharges",
          icon: require("@/assets/img/charge/icon1.png")
        },
        // {
        //   title: "单位收费",
        //   path: "/charge/depCharges",
        //   icon: require("@/assets/img/charge/icon2.png")
        // },
        {
          title: "体检收费结账",
          path: "/charge/feeSettlement",
          icon: require("@/assets/img/charge/icon3.png")
        },
        {
          title: "发票管理",
          path: "/charge/invoicesList",
          icon: require("@/assets/img/charge/icon4.png")
        }// ,
        // {
        //   title: "单位预收款管理",
        //   path: "/charge/advancePayment",
        //   icon: require("@/assets/img/charge/icon5.png")
        // },
        // {
        //   title: "体检卡管理",
        //   path: "/physicalexaminationcard/index",
        //   icon: require("@/assets/img/charge/icon6.png")
        // }
      ]
    }
  },
  activated () { }
}
</script>

<style lang="scss" scoped>
$primary-color: #86a8ff;
$card-hover-shadow: 0 4px 8px rgba(134, 168, 255, 0.6);

.page_main {
  display: flex;
  justify-content: center;
  align-items: center;
}

.dashboard {
  padding: 20px;
  width: 80%;
  height: 95%;

  h1 {
    margin-bottom: 40px;
    color: $primary-color;
  }

  .card-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;

    .card {
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: $primary-color;
      cursor: pointer;
      text-decoration: none; // 去除 router-link 默认样式
      transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;

      &:hover {
        transform: translateY(-5px);
        box-shadow: $card-hover-shadow;
        border-color: $primary-color;
      }

      img {
        height: 80px;
        width: 80px;
      }

      h2 {
        width: calc(100% - 82px);
        text-align: center;
        margin: 0 0 10px;
        font-size: 18px;
      }
    }
  }
}
</style>