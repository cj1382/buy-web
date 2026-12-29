<template>
  <div class="stock-page">
    <div class="stock-header">
      <button class="back-btn" @click="$emit('go-back')">← 返回点餐</button>
      <h2 class="title">📦 库存管理</h2>
      <span class="tip">管理员：可修改菜品库存</span>
    </div>

    <div class="stock-list">
      <div v-for="dish in dishes" :key="dish.id" class="stock-item">
        <div class="dish-info">
          <span class="dish-emoji">{{ dish.emoji }}</span>
          <div class="dish-detail">
            <div class="dish-name">{{ dish.name }}</div>
            <div class="dish-category">{{ dish.category }} · ¥{{ dish.price }}</div>
          </div>
        </div>
        
        <div class="stock-control">
          <button class="stock-btn minus" @click="changeStock(dish, -1)">−</button>
          <input 
            type="number" 
            class="stock-input" 
            :value="dish.stock"
            @change="onStockChange(dish, $event)"
            min="0"
          >
          <button class="stock-btn plus" @click="changeStock(dish, 1)">+</button>
        </div>
        
        <!-- 库存状态标签 -->
        <div class="stock-status">
          <span v-if="dish.stock <= 0" class="tag tag-soldout">已售罄</span>
          <span v-else-if="dish.stock <= 5" class="tag tag-low">库存不足</span>
          <span v-else class="tag tag-ok">库存正常</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StockManage',
  props: {
    dishes: {
      type: Array,
      default: () => []
    }
  },
  emits: ['update-stock', 'go-back'],
  methods: {
    // 加减按钮修改库存
    changeStock(dish, delta) {
      const newStock = Math.max(0, dish.stock + delta)
      this.$emit('update-stock', { dishId: dish.id, newStock })
    },
    // 输入框直接修改
    onStockChange(dish, event) {
      let value = parseInt(event.target.value)
      if (isNaN(value) || value < 0) {
        value = 0
      }
      this.$emit('update-stock', { dishId: dish.id, newStock: value })
    }
  }
}
</script>

<style scoped>
.stock-page {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: var(--bg);
  z-index: 500;
  overflow-y: auto;
}
.stock-header {
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white;
  padding: 16px 22px;
  display: flex;
  align-items: center;
  gap: 15px;
  position: sticky;
  top: 0;
  flex-wrap: wrap;
}
.back-btn {
  background: rgba(255,255,255,0.18);
  border: none;
  color: white;
  padding: 8px 14px;
  border-radius: 16px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}
.back-btn:hover { background: rgba(255,255,255,0.3); }
.title { font-size: 18px; font-weight: bold; }
.tip { margin-left: auto; font-size: 12px; opacity: 0.85; }
.stock-list {
  max-width: 800px;
  margin: 18px auto;
  padding: 0 20px 40px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.stock-item {
  background: white;
  border-radius: var(--radius);
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 15px;
  box-shadow: var(--shadow);
  flex-wrap: wrap;
}
.dish-info {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 160px;
}
.dish-emoji { font-size: 32px; }
.dish-detail { flex: 1; }
.dish-name {
  font-size: 15px;
  font-weight: bold;
  color: var(--text);
  margin-bottom: 2px;
}
.dish-category { font-size: 12px; color: var(--text-light); }
.stock-control {
  display: flex;
  align-items: center;
  gap: 8px;
}
.stock-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}
.stock-btn.minus { background: #f2f2f2; color: #666; }
.stock-btn.plus {
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white;
}
.stock-input {
  width: 64px;
  padding: 7px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  text-align: center;
  font-size: 14px;
  outline: none;
}
.stock-input:focus { border-color: var(--primary); }
.stock-status { min-width: 80px; text-align: right; }
.tag {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 10px;
}
.tag-soldout { background: #ffe0e0; color: #d32f2f; }
.tag-low { background: #fff3cd; color: #856404; }
.tag-ok { background: #d4edda; color: #155724; }
</style>
