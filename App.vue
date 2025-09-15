<template>
  <div id="app" :class="{ 'dark-theme': isDarkTheme }">
    <header class="app-header">
      <h1>🛒 Vuex 购物车示例</h1>
      
      <div class="header-controls">
        <button @click="toggleTheme" class="theme-btn">
          {{ isDarkTheme ? '🌞 浅色' : '🌙 深色' }}
        </button>
        
        <div class="cart-badge" v-if="cartItemCount > 0">
          🛒 {{ cartItemCount }}
        </div>
      </div>
    </header>

    <!-- 消息提示 -->
    <div v-if="message" :class="['message', message.type]">
      {{ message.text }}
    </div>

    <main class="app-main">
      <!-- 登录组件 -->
      <LoginForm />
      
      <!-- 商品列表 -->
      <ProductList @message="showMessage" />
      
      <!-- 购物车 -->
      <ShoppingCart />
    </main>

    <!-- 加载遮罩 -->
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner">加载中...</div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapMutations } from 'vuex'
import LoginForm from './components/LoginForm.vue'
import ProductList from './components/ProductList.vue'
import ShoppingCart from './components/ShoppingCart.vue'

export default {
  name: 'App',
  
  components: {
    LoginForm,
    ProductList,
    ShoppingCart
  },

  data() {
    return {
      message: null
    }
  },

  computed: {
    // 映射 state
    ...mapState([
      'loading'
    ]),
    
    // 映射 getters
    ...mapGetters([
      'cartItemCount',
      'isDarkTheme'
    ])
  },

  methods: {
    // 映射 mutations
    ...mapMutations([
      'TOGGLE_THEME'
    ]),

    // 切换主题
    toggleTheme() {
      this.TOGGLE_THEME()
    },

    // 显示消息
    showMessage(msg) {
      this.message = msg
      setTimeout(() => {
        this.message = null
      }, 3000)
    }
  },

  // 生命周期钩子中使用 store
  created() {
    console.log('应用启动，当前状态:', this.$store.state)
    
    // 监听窗口大小变化（示例：响应式处理）
    window.addEventListener('resize', () => {
      // 可以在这里更新 store 中的屏幕尺寸信息
    })
  }
}
</script>

<style>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  min-height: 100vh;
  background-color: #f5f5f5;
  transition: all 0.3s ease;
}

/* 暗色主题 */
#app.dark-theme {
  background-color: #1a1a1a;
  color: #ffffff;
}

#app.dark-theme .product-card,
#app.dark-theme .cart-item,
#app.dark-theme .cart-summary,
#app.dark-theme .login-form {
  background-color: #2d2d2d;
  border-color: #444;
  color: #ffffff;
}

.app-header {
  background-color: white;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.dark-theme .app-header {
  background-color: #2d2d2d;
  color: white;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 15px;
}

.theme-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 20px;
  background-color: #007bff;
  color: white;
  cursor: pointer;
  font-size: 14px;
}

.theme-btn:hover {
  background-color: #0056b3;
}

.cart-badge {
  background-color: #e74c3c;
  color: white;
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: bold;
}

.app-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.message {
  padding: 15px;
  margin: 20px;
  border-radius: 4px;
  text-align: center;
  font-weight: bold;
}

.message.success {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.message.error {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.loading-spinner {
  background-color: white;
  padding: 20px 40px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: bold;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .app-header {
    flex-direction: column;
    gap: 10px;
  }
  
  .header-controls {
    width: 100%;
    justify-content: center;
  }
  
  .app-main {
    padding: 0 10px;
  }
}
</style>
