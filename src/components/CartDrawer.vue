<template>
  <!-- 遮罩层 -->
  <div v-if="show" class="modal-mask" @click="$emit('update:show', false)">
    <!-- 购物车面板 -->
    <div class="cart-panel" @click.stop>
      <div class="cart-header">
        <h3>🛒 我的购物车</h3>
        <div class="header-right">
          <button 
            v-if="cartList.length > 0" 
            class="clear-btn" 
            @click="$emit('clear')"
          >
            🗑 清空
          </button>
          <span class="close" @click="$emit('update:show', false)">✕</span>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="cartList.length === 0" class="empty-cart">
        <div class="empty-icon">🍽️</div>
        <p>购物车还是空的</p>
        <p class="empty-tip">快去点几道好吃的吧~</p>
      </div>

      <!-- 购物车列表 -->
      <div v-else class="cart-items">
        <div v-for="item in cartList" :key="item.id" class="cart-item">
          <div class="item-info">
            <div class="item-name">{{ item.emoji }} {{ item.name }}</div>
            <div class="item-price">¥{{ item.price }} × {{ item.count }}</div>
          </div>
          <div class="qty-control">
            <button class="qty-btn minus" @click="$emit('remove', item)">−</button>
            <span class="qty-num">{{ item.count }}</span>
            <button class="qty-btn plus" @click="$emit('add', item)">+</button>
          </div>
        </div>
      </div>

      <!-- 底部结算栏 -->
      <div v-if="cartList.length > 0" class="checkout-bar">
        <div class="total-info">
          <span class="total-count">共 {{ totalCount }} 份</span>
          <span class="total-price">¥{{ totalPrice }}</span>
        </div>
        <button class="submit-btn" @click="$emit('submit')">提交订单</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CartDrawer',
  props: {
    show: {
      type: Boolean,
      default: false
    },
    cartList: {
      type: Array,
      default: () => []
    },
    totalCount: {
      type: Number,
      default: 0
    },
    totalPrice: {
      type: Number,
      default: 0
    }
  },
  emits: ['update:show', 'add', 'remove', 'clear', 'submit']
}
</script>

<style scoped>
.modal-mask {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.45);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.cart-panel {
  background: white;
  width: 100%;
  max-width: 600px;
  max-height: 78vh;
  border-radius: 22px 22px 0 0;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.28s ease;
  box-shadow: 0 -8px 30px rgba(0,0,0,0.15);
}
@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}
.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 22px;
  border-bottom: 1px solid #f0f0f0;
}
.cart-header h3 { font-size: 17px; color: var(--text); }
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.clear-btn {
  background: var(--primary-light);
  border: none;
  color: var(--primary);
  padding: 6px 14px;
  border-radius: 15px;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s;
}
.clear-btn:hover { background: #ffe0d8; }
.close {
  font-size: 20px;
  color: #999;
  cursor: pointer;
  padding: 5px;
}
.empty-cart {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-light);
}
.empty-icon { font-size: 52px; margin-bottom: 15px; }
.empty-tip { font-size: 13px; margin-top: 8px; color: #ccc; }
.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 10px 22px;
}
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #f5f5f5;
}
.item-name {
  font-size: 15px;
  color: var(--text);
  margin-bottom: 4px;
}
.item-price { font-size: 14px; color: var(--primary); }
.qty-control {
  display: flex;
  align-items: center;
  gap: 8px;
}
.qty-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}
.qty-btn.minus { background: #f2f2f2; color: #666; }
.qty-btn.plus {
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white;
}
.qty-num {
  min-width: 24px;
  text-align: center;
  font-weight: bold;
}
.checkout-bar {
  padding: 16px 22px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.total-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.total-count { font-size: 12px; color: var(--text-light); }
.total-price {
  font-size: 23px;
  color: var(--primary);
  font-weight: bold;
}
.submit-btn {
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white;
  border: none;
  padding: 13px 32px;
  border-radius: 25px;
  font-size: 15px;
  cursor: pointer;
  font-weight: bold;
  box-shadow: 0 4px 14px rgba(255, 94, 58, 0.3);
}
.submit-btn:hover { transform: translateY(-1px); }
</style>
