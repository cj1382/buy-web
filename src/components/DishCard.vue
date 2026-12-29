<template>
  <div class="dish-card" :class="{ soldout: dish.stock <= 0 }">
    <div class="dish-emoji">
      {{ dish.emoji }}
      <!-- 售罄标签 -->
      <span v-if="dish.stock <= 0" class="soldout-tag">已售罄</span>
    </div>
    <div class="dish-info">
      <div class="dish-name">
        {{ dish.name }}
        <!-- 库存预警：低于5份显示警告 -->
        <span v-if="dish.stock > 0 && dish.stock <= 5" class="low-stock">仅剩{{ dish.stock }}份</span>
      </div>
      <div class="dish-desc">{{ dish.desc }}</div>
      <div class="dish-bottom">
        <span class="dish-price">¥{{ dish.price }}</span>
        <span class="dish-stock">库存 {{ dish.stock }}</span>
      </div>
    </div>
    <div class="qty-control">
      <!-- 减号：数量大于0才显示 -->
      <button 
        v-if="count > 0" 
        class="qty-btn minus" 
        @click="$emit('remove', dish)"
      >−</button>
      <span v-if="count > 0" class="qty-num">{{ count }}</span>
      <button 
        class="qty-btn plus" 
        @click="$emit('add', dish)"
        :disabled="count >= dish.stock || dish.stock <= 0"
      >+</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DishCard',
  props: {
    dish: {
      type: Object,
      required: true
    },
    count: {
      type: Number,
      default: 0
    }
  },
  emits: ['add', 'remove']
}
</script>

<style scoped>
.dish-card {
  background: white;
  border-radius: var(--radius);
  padding: 16px;
  display: flex;
  gap: 15px;
  align-items: center;
  box-shadow: var(--shadow);
  transition: transform 0.18s, box-shadow 0.2s;
  position: relative;
}
.dish-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-hover);
}
/* 售罄状态：灰色 */
.dish-card.soldout { opacity: 0.55; }
.dish-card.soldout:hover { transform: none; }
.dish-emoji {
  width: 72px;
  height: 72px;
  border-radius: 14px;
  background: var(--primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 38px;
  flex-shrink: 0;
  position: relative;
}
/* 售罄标签 */
.soldout-tag {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #999;
  color: white;
  font-size: 10px;
  padding: 3px 8px;
  border-radius: 10px;
}
.dish-info { flex: 1; min-width: 0; }
.dish-name {
  font-size: 16px;
  font-weight: bold;
  color: var(--text);
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
}
/* 库存预警标签 */
.low-stock {
  font-size: 11px;
  background: #fff3cd;
  color: #856404;
  padding: 2px 8px;
  border-radius: 8px;
  font-weight: normal;
}
.dish-desc {
  font-size: 13px;
  color: var(--text-light);
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dish-bottom {
  display: flex;
  align-items: center;
  gap: 10px;
}
.dish-price {
  color: var(--primary);
  font-size: 19px;
  font-weight: bold;
}
.dish-stock { color: #bbb; font-size: 12px; }
.qty-control {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.qty-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  font-size: 18px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
}
.qty-btn.minus {
  background: #f2f2f2;
  color: #666;
}
.qty-btn.minus:hover { background: #e6e6e6; }
.qty-btn.plus {
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white;
  box-shadow: 0 3px 10px rgba(255, 94, 58, 0.3);
}
.qty-btn.plus:disabled {
  background: #ccc;
  box-shadow: none;
  cursor: not-allowed;
}
.qty-num {
  min-width: 20px;
  text-align: center;
  font-weight: bold;
  color: var(--text);
}
</style>
