<template>
  <div class="shopping-cart">
    <h2>购物车 ({{ cartItemCount }})</h2>
    
    <!-- 空购物车状态 -->
    <div v-if="cartItems.length === 0" class="empty-cart">
      <p>购物车是空的</p>
    </div>
    
    <!-- 购物车商品列表 -->
    <div v-else>
      <div 
        v-for="item in cartItems" 
        :key="item.id" 
        class="cart-item"
      >
        <div class="item-info">
          <h4>{{ item.name }}</h4>
          <p class="price">¥{{ item.price }}</p>
        </div>
        
        <div class="item-controls">
          <div class="quantity-controls">
            <button @click="decreaseQuantity(item)">-</button>
            <span class="quantity">{{ item.quantity }}</span>
            <button @click="increaseQuantity(item)">+</button>
          </div>
          
          <button 
            @click="removeItem(item.id)" 
            class="remove-btn"
          >
            移除
          </button>
        </div>
        
        <div class="item-total">
          ¥{{ item.price * item.quantity }}
        </div>
      </div>
      
      <!-- 购物车总计 -->
      <div class="cart-summary">
        <div class="total">
          <strong>总计: ¥{{ cartTotalPrice }}</strong>
        </div>
        
        <div class="actions">
          <button @click="clearCart" class="clear-btn">清空购物车</button>
          <button 
            @click="checkout" 
            :disabled="loading || !isLogin"
            class="checkout-btn"
          >
            {{ loading ? '结算中...' : '结算' }}
          </button>
        </div>
        
        <p v-if="!isLogin" class="login-tip">
          请先登录才能结算
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapMutations, mapActions } from 'vuex'

export default {
  name: 'ShoppingCart',
  
  computed: {
    // 使用 mapState 获取状态
    ...mapState([
      'cartItems',
      'loading'
    ]),
    
    // 使用 mapGetters 获取计算属性
    ...mapGetters([
      'cartItemCount',
      'cartTotalPrice'
    ]),

    // 检查是否登录
    isLogin() {
      return this.$store.state.user.isLogin
    }
  },

  methods: {
    // 使用 mapMutations 获取同步方法
    ...mapMutations([
      'UPDATE_CART_QUANTITY',
      'REMOVE_FROM_CART',
      'CLEAR_CART'
    ]),

    // 使用 mapActions 获取异步方法
    ...mapActions([
      'checkout'
    ]),

    // 增加商品数量
    increaseQuantity(item) {
      this.UPDATE_CART_QUANTITY({
        productId: item.id,
        quantity: item.quantity + 1
      })
    },

    // 减少商品数量
    decreaseQuantity(item) {
      this.UPDATE_CART_QUANTITY({
        productId: item.id,
        quantity: item.quantity - 1
      })
    },

    // 移除商品
    removeItem(productId) {
      if (confirm('确定要移除这个商品吗？')) {
        this.REMOVE_FROM_CART(productId)
      }
    },

    // 清空购物车
    clearCart() {
      if (confirm('确定要清空购物车吗？')) {
        this.CLEAR_CART()
      }
    },

    // 结算
    async checkout() {
      const result = await this.checkout()
      alert(result.message)
    }
  }
}
</script>

<style scoped>
.shopping-cart {
  margin: 20px;
  max-width: 600px;
}

.empty-cart {
  text-align: center;
  padding: 40px;
  color: #666;
}

.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 10px;
  background-color: white;
}

.item-info h4 {
  margin: 0 0 5px 0;
}

.item-info .price {
  margin: 0;
  color: #666;
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 5px;
}

.quantity-controls button {
  width: 30px;
  height: 30px;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;
  border-radius: 4px;
}

.quantity-controls button:hover {
  background-color: #f0f0f0;
}

.quantity {
  min-width: 30px;
  text-align: center;
}

.remove-btn {
  padding: 5px 10px;
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.remove-btn:hover {
  background-color: #c82333;
}

.item-total {
  font-weight: bold;
  color: #e74c3c;
}

.cart-summary {
  margin-top: 20px;
  padding: 20px;
  border: 2px solid #ddd;
  border-radius: 8px;
  background-color: #f8f9fa;
}

.total {
  font-size: 18px;
  margin-bottom: 15px;
  text-align: right;
}

.actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.clear-btn {
  padding: 10px 20px;
  background-color: #6c757d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.clear-btn:hover {
  background-color: #5a6268;
}

.checkout-btn {
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.checkout-btn:hover:not(:disabled) {
  background-color: #0056b3;
}

.checkout-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.login-tip {
  margin-top: 10px;
  color: #dc3545;
  font-size: 14px;
  text-align: center;
}
</style>
