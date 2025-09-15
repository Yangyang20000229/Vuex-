# 🚀 Vuex 完整使用教程

这是一个完整的 Vuex 使用示例，通过一个购物车应用演示 Vuex 的核心概念和使用方法。

## 📋 项目结构

```
vuex-example/
├── store/
│   └── index.js          # Vuex store 配置
├── components/
│   ├── LoginForm.vue     # 登录组件
│   ├── ProductList.vue   # 商品列表组件
│   └── ShoppingCart.vue  # 购物车组件
├── App.vue               # 主应用组件
├── main.js               # 入口文件
└── README.md             # 使用说明
```

## 🎯 Vuex 核心概念详解

### 1. State (状态)
存储应用的所有状态数据，类似于组件的 `data`。

```javascript
state: {
  user: { id: null, name: '', isLogin: false },
  cartItems: [],
  products: [...],
  theme: 'light'
}
```

**访问方式：**
```javascript
// 直接访问
this.$store.state.user.isLogin

// 使用 mapState 辅助函数
import { mapState } from 'vuex'
computed: {
  ...mapState(['user', 'cartItems'])
}
```

### 2. Getters (计算属性)
从 state 中派生出一些状态，类似于组件的 `computed`。

```javascript
getters: {
  cartItemCount: (state) => {
    return state.cartItems.reduce((total, item) => total + item.quantity, 0)
  },
  
  getProductById: (state) => (id) => {
    return state.products.find(product => product.id === id)
  }
}
```

**使用方式：**
```javascript
// 直接访问
this.$store.getters.cartItemCount

// 使用 mapGetters 辅助函数
import { mapGetters } from 'vuex'
computed: {
  ...mapGetters(['cartItemCount', 'cartTotalPrice'])
}
```

### 3. Mutations (同步修改)
唯一修改 state 的方法，必须是同步函数。

```javascript
mutations: {
  ADD_TO_CART(state, product) {
    const existingItem = state.cartItems.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      state.cartItems.push({...product, quantity: 1})
    }
  }
}
```

**调用方式：**
```javascript
// 直接提交
this.$store.commit('ADD_TO_CART', product)

// 使用 mapMutations 辅助函数
import { mapMutations } from 'vuex'
methods: {
  ...mapMutations(['ADD_TO_CART']),
  
  addProduct() {
    this.ADD_TO_CART(product)
  }
}
```

### 4. Actions (异步操作)
处理异步操作和复杂逻辑，通过提交 mutation 来修改状态。

```javascript
actions: {
  async login({ commit }, loginData) {
    commit('SET_LOADING', true)
    try {
      // 异步 API 调用
      const response = await api.login(loginData)
      commit('LOGIN', response.data)
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    } finally {
      commit('SET_LOADING', false)
    }
  }
}
```

**调用方式：**
```javascript
// 直接分发
const result = await this.$store.dispatch('login', loginData)

// 使用 mapActions 辅助函数
import { mapActions } from 'vuex'
methods: {
  ...mapActions(['login']),
  
  async handleLogin() {
    const result = await this.login(loginData)
  }
}
```

## 🛠️ 使用最佳实践

### 1. 命名规范
- **State**: 使用小驼峰命名 `userInfo`, `cartItems`
- **Getters**: 使用小驼峰命名 `cartItemCount`, `isLogin`
- **Mutations**: 使用大写下划线 `SET_USER`, `ADD_TO_CART`
- **Actions**: 使用小驼峰命名 `login`, `fetchProducts`

### 2. 状态设计原则
- 只把需要在多个组件间共享的状态放在 store 中
- 组件私有状态仍然使用组件的 `data`
- 保持状态结构扁平，避免深层嵌套

### 3. 异步操作处理
```javascript
// ✅ 推荐：在 action 中处理异步操作
actions: {
  async fetchData({ commit }) {
    commit('SET_LOADING', true)
    try {
      const data = await api.getData()
      commit('SET_DATA', data)
    } catch (error) {
      commit('SET_ERROR', error.message)
    } finally {
      commit('SET_LOADING', false)
    }
  }
}

// ❌ 不推荐：在组件中直接处理异步操作
async created() {
  this.$store.commit('SET_LOADING', true)
  const data = await api.getData()
  this.$store.commit('SET_DATA', data)
  this.$store.commit('SET_LOADING', false)
}
```

### 4. 辅助函数的使用
```javascript
// ✅ 推荐：使用辅助函数简化代码
import { mapState, mapGetters, mapMutations, mapActions } from 'vuex'

export default {
  computed: {
    ...mapState(['user', 'products']),
    ...mapGetters(['cartItemCount'])
  },
  methods: {
    ...mapMutations(['ADD_TO_CART']),
    ...mapActions(['login', 'checkout'])
  }
}
```

## 🎮 如何运行示例

1. **安装依赖**
```bash
npm install vue vuex
```

2. **运行项目**
```bash
npm run serve
```

3. **测试功能**
   - 使用用户名 `admin`，密码 `123456` 登录
   - 浏览商品列表，点击"加入购物车"
   - 在购物车中修改数量、移除商品
   - 登录后可以进行结算
   - 点击主题切换按钮体验暗色模式

## 🔍 调试技巧

### 1. Vue Devtools
安装 Vue Devtools 浏览器扩展，可以：
- 查看 Vuex 状态树
- 时间旅行调试（查看状态变化历史）
- 直接修改状态进行测试

### 2. 控制台调试
```javascript
// 在浏览器控制台中访问 store
$vm0.$store.state      // 查看当前状态
$vm0.$store.getters    // 查看所有 getters
$vm0.$store.commit('MUTATION_NAME', payload)  // 直接提交 mutation
$vm0.$store.dispatch('ACTION_NAME', payload)  // 直接分发 action
```

### 3. 开发模式日志
```javascript
// 在 store 中启用严格模式（开发环境）
export default new Vuex.Store({
  strict: process.env.NODE_ENV !== 'production',
  // ...
})
```

## 🚨 常见错误和解决方案

### 1. 直接修改状态
```javascript
// ❌ 错误：直接修改状态
this.$store.state.user.name = 'new name'

// ✅ 正确：通过 mutation 修改
this.$store.commit('SET_USER_NAME', 'new name')
```

### 2. 在 mutation 中执行异步操作
```javascript
// ❌ 错误：在 mutation 中执行异步操作
mutations: {
  async FETCH_DATA(state) {
    const data = await api.getData()  // 异步操作
    state.data = data
  }
}

// ✅ 正确：在 action 中执行异步操作
actions: {
  async fetchData({ commit }) {
    const data = await api.getData()
    commit('SET_DATA', data)
  }
}
```

### 3. 忘记注册 store
```javascript
// ❌ 错误：忘记在 main.js 中注册 store
new Vue({
  render: h => h(App),
}).$mount('#app')

// ✅ 正确：注册 store
import store from './store'
new Vue({
  store,  // 注册 store
  render: h => h(App),
}).$mount('#app')
```

## 📚 进阶主题

### 1. 模块化 (Modules)
当应用变得复杂时，可以将 store 分割成模块：

```javascript
const userModule = {
  namespaced: true,
  state: { ... },
  mutations: { ... },
  actions: { ... }
}

export default new Vuex.Store({
  modules: {
    user: userModule
  }
})
```

### 2. 插件系统
Vuex 支持插件来扩展功能：

```javascript
const myPlugin = store => {
  store.subscribe((mutation, state) => {
    // 每次 mutation 后调用
    console.log(mutation.type, mutation.payload)
  })
}

export default new Vuex.Store({
  plugins: [myPlugin]
})
```

这个示例涵盖了 Vuex 的所有核心概念和常用场景，是学习 Vuex 的完整参考！
