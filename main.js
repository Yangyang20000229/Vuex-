import Vue from 'vue'
import App from './App.vue'
import store from './store'

Vue.config.productionTip = false

// 在 Vue 原型上添加全局方法（可选）
Vue.prototype.$log = function(message) {
  console.log(`[${new Date().toLocaleTimeString()}] ${message}`)
}

new Vue({
  store, // 注入 store，使所有子组件都能通过 this.$store 访问
  render: h => h(App),
}).$mount('#app')
