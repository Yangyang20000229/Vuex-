<template>
  <div class="login-form">
    <h2>用户登录</h2>
    
    <!-- 登录表单 -->
    <form @submit.prevent="handleLogin" v-if="!isLogin">
      <div class="form-group">
        <label>用户名:</label>
        <input 
          v-model="username" 
          type="text" 
          placeholder="请输入用户名 (admin)"
          required
        />
      </div>
      
      <div class="form-group">
        <label>密码:</label>
        <input 
          v-model="password" 
          type="password" 
          placeholder="请输入密码 (123456)"
          required
        />
      </div>
      
      <button type="submit" :disabled="loading">
        {{ loading ? '登录中...' : '登录' }}
      </button>
    </form>

    <!-- 已登录状态 -->
    <div v-else class="user-info">
      <h3>{{ welcomeMessage }}</h3>
      <button @click="handleLogout">登出</button>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'LoginForm',
  
  data() {
    return {
      username: '',
      password: ''
    }
  },

  computed: {
    // 📖 方式1: 直接访问 store
    // isLogin() {
    //   return this.$store.state.user.isLogin
    // },

    // 📖 方式2: 使用 mapState 辅助函数
    ...mapState({
      loading: 'loading',
      user: 'user'
    }),

    // 📖 方式3: 使用 mapGetters 辅助函数
    ...mapGetters([
      'welcomeMessage'
    ]),

    // 计算属性
    isLogin() {
      return this.user.isLogin
    }
  },

  methods: {
    // 📝 方式1: 直接调用 store 方法
    // async handleLogin() {
    //   const result = await this.$store.dispatch('login', {
    //     username: this.username,
    //     password: this.password
    //   })
    //   alert(result.message)
    // },

    // 📝 方式2: 使用 mapActions 辅助函数
    ...mapActions([
      'login',
      'logout'
    ]),

    async handleLogin() {
      const result = await this.login({
        username: this.username,
        password: this.password
      })
      
      alert(result.message)
      
      if (result.success) {
        this.username = ''
        this.password = ''
      }
    },

    handleLogout() {
      this.logout()
      alert('已登出')
    }
  }
}
</script>

<style scoped>
.login-form {
  max-width: 400px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.form-group input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background-color: #0056b3;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.user-info {
  text-align: center;
}
</style>
