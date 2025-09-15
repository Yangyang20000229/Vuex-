<template>
  <div class="product-list">
    <h2>商品列表</h2>
    
    <div class="products">
      <div 
        v-for="product in products" 
        :key="product.id" 
        class="product-card"
      >
        <h3>{{ product.name }}</h3>
        <p class="price">¥{{ product.price }}</p>
        <p class="stock">库存: {{ product.stock }}</p>
        
        <button 
          @click="addProductToCart(product)"
          :disabled="product.stock === 0"
          class="add-btn"
        >
          {{ product.stock === 0 ? '缺货' : '加入购物车' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  name: 'ProductList',
  
  computed: {
    ...mapState([
      'products'
    ])
  },

  methods: {
    ...mapActions([
      'addToCart'
    ]),

    async addProductToCart(product) {
      const result = await this.addToCart(product)
      
      // 显示结果消息
      if (result.success) {
        this.$emit('message', { type: 'success', text: result.message })
      } else {
        this.$emit('message', { type: 'error', text: result.message })
      }
    }
  }
}
</script>

<style scoped>
.product-list {
  margin: 20px;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  background-color: white;
}

.product-card h3 {
  margin: 0 0 10px 0;
  color: #333;
}

.price {
  font-size: 18px;
  font-weight: bold;
  color: #e74c3c;
  margin: 10px 0;
}

.stock {
  color: #666;
  margin: 10px 0;
}

.add-btn {
  width: 100%;
  padding: 10px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.add-btn:hover:not(:disabled) {
  background-color: #218838;
}

.add-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
