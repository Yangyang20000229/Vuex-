import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  // 🏪 State: 存储应用的状态数据
  state: {
    // 用户信息
    user: {
      id: null,
      name: '',
      isLogin: false
    },
    // 购物车商品
    cartItems: [],
    // 商品列表
    products: [
      { id: 1, name: 'iPhone 14', price: 5999, stock: 10 },
      { id: 2, name: 'MacBook Pro', price: 12999, stock: 5 },
      { id: 3, name: 'AirPods', price: 1299, stock: 20 }
    ],
    // 界面设置
    theme: 'light', // light 或 dark
    loading: false
  },

  // 🔍 Getters: 类似于计算属性，用于获取派生状态
  getters: {
    // 购物车商品总数
    cartItemCount: (state) => {
      return state.cartItems.reduce((total, item) => total + item.quantity, 0)
    },

    // 购物车总价
    cartTotalPrice: (state) => {
      return state.cartItems.reduce((total, item) => {
        return total + (item.price * item.quantity)
      }, 0)
    },

    // 根据ID获取商品
    getProductById: (state) => (id) => {
      return state.products.find(product => product.id === id)
    },

    // 是否为暗色主题
    isDarkTheme: (state) => {
      return state.theme === 'dark'
    },

    // 用户欢迎信息
    welcomeMessage: (state) => {
      return state.user.isLogin ? `欢迎回来，${state.user.name}！` : '请先登录'
    }
  },

  // 🔧 Mutations: 同步修改状态的方法（唯一修改状态的方式）
  mutations: {
    // 设置用户信息
    SET_USER(state, user) {
      state.user = { ...state.user, ...user }
    },

    // 用户登录
    LOGIN(state, userData) {
      state.user = {
        id: userData.id,
        name: userData.name,
        isLogin: true
      }
    },

    // 用户登出
    LOGOUT(state) {
      state.user = {
        id: null,
        name: '',
        isLogin: false
      }
      state.cartItems = [] // 登出时清空购物车
    },

    // 添加商品到购物车
    ADD_TO_CART(state, product) {
      const existingItem = state.cartItems.find(item => item.id === product.id)
      
      if (existingItem) {
        // 如果商品已存在，增加数量
        existingItem.quantity++
      } else {
        // 如果商品不存在，添加新商品
        state.cartItems.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1
        })
      }
    },

    // 从购物车移除商品
    REMOVE_FROM_CART(state, productId) {
      const index = state.cartItems.findIndex(item => item.id === productId)
      if (index > -1) {
        state.cartItems.splice(index, 1)
      }
    },

    // 更新购物车商品数量
    UPDATE_CART_QUANTITY(state, { productId, quantity }) {
      const item = state.cartItems.find(item => item.id === productId)
      if (item) {
        if (quantity <= 0) {
          // 如果数量为0或负数，移除商品
          const index = state.cartItems.findIndex(item => item.id === productId)
          state.cartItems.splice(index, 1)
        } else {
          item.quantity = quantity
        }
      }
    },

    // 清空购物车
    CLEAR_CART(state) {
      state.cartItems = []
    },

    // 切换主题
    TOGGLE_THEME(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
    },

    // 设置加载状态
    SET_LOADING(state, loading) {
      state.loading = loading
    },

    // 更新商品库存
    UPDATE_PRODUCT_STOCK(state, { productId, stock }) {
      const product = state.products.find(p => p.id === productId)
      if (product) {
        product.stock = stock
      }
    }
  },

  // ⚡ Actions: 异步操作和复杂逻辑
  actions: {
    // 异步登录
    async login({ commit }, loginData) {
      commit('SET_LOADING', true)
      
      try {
        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // 模拟登录验证
        if (loginData.username === 'admin' && loginData.password === '123456') {
          const userData = {
            id: 1,
            name: loginData.username
          }
          commit('LOGIN', userData)
          return { success: true, message: '登录成功！' }
        } else {
          throw new Error('用户名或密码错误')
        }
      } catch (error) {
        return { success: false, message: error.message }
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // 登出
    logout({ commit }) {
      commit('LOGOUT')
    },

    // 添加商品到购物车（带库存检查）
    addToCart({ commit, state, getters }, product) {
      const existingItem = state.cartItems.find(item => item.id === product.id)
      const currentQuantity = existingItem ? existingItem.quantity : 0
      
      if (currentQuantity < product.stock) {
        commit('ADD_TO_CART', product)
        return { success: true, message: '商品已添加到购物车' }
      } else {
        return { success: false, message: '库存不足' }
      }
    },

    // 结算购物车
    async checkout({ commit, state, getters }) {
      if (state.cartItems.length === 0) {
        return { success: false, message: '购物车为空' }
      }

      if (!state.user.isLogin) {
        return { success: false, message: '请先登录' }
      }

      commit('SET_LOADING', true)

      try {
        // 模拟结算API调用
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // 更新库存
        state.cartItems.forEach(item => {
          const product = state.products.find(p => p.id === item.id)
          if (product) {
            commit('UPDATE_PRODUCT_STOCK', {
              productId: item.id,
              stock: product.stock - item.quantity
            })
          }
        })

        // 清空购物车
        commit('CLEAR_CART')
        
        return { 
          success: true, 
          message: `结算成功！总金额：¥${getters.cartTotalPrice}` 
        }
      } catch (error) {
        return { success: false, message: '结算失败，请重试' }
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },

  // 📦 Modules: 模块化管理（可选）
  modules: {
    // 这里可以添加子模块
  }
})
