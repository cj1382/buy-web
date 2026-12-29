<template>
  <div class="history-page">
    <div class="history-header">
      <button class="back-btn" @click="$emit('go-back')">← 返回点餐</button>
      <h2 class="title">📋 历史订单</h2>
    </div>

    <!-- 空状态 -->
    <div v-if="orders.length === 0" class="empty-state">
      <div class="empty-icon">📭</div>
      <p>还没有订单记录</p>
      <p class="empty-tip">快去点几道好吃的吧~</p>
    </div>

    <!-- 订单列表 -->
    <div v-else class="order-list">
      <div v-for="order in orders" :key="order.id" class="order-card">
        <div class="order-header">
          <span class="order-id">订单号：{{ order.id }}</span>
          <span class="order-time">{{ order.time }}</span>
        </div>
        
        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <span class="item-emoji">{{ item.emoji }}</span>
            <span class="item-name">{{ item.name }}</span>
            <span class="item-count">× {{ item.count }}</span>
            <span class="item-price">¥{{ item.price * item.count }}</span>
          </div>
        </div>
        
        <div class="order-footer">
          <span class="order-user">下单人：{{ order.username }}</span>
          <span class="order-total">共 {{ order.totalCount }} 份，合计 ¥{{ order.totalPrice }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrderHistory',
  props: {
    orders: {
      type: Array,
      default: () => []
    }
  },
  emits: ['go-back']
}
</script>

<style scoped>
.history-page {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: var(--bg);
  z-index: 500;
  overflow-y: auto;
}
.history-header {
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white;
  padding: 16px 22px;
  display: flex;
  align-items: center;
  gap: 15px;
  position: sticky;
  top: 0;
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
.empty-state {
  text-align: center;
  padding: 100px 20px;
  color: var(--text-light);
}
.empty-icon { font-size: 60px; margin-bottom: 15px; }
.empty-tip { font-size: 13px; margin-top: 8px; color: #ccc; }
.order-list {
  max-width: 800px;
  margin: 18px auto;
  padding: 0 20px 40px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.order-card {
  background: white;
  border-radius: var(--radius);
  padding: 18px;
  box-shadow: var(--shadow);
}
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 10px;
}
.order-id { font-size: 13px; color: var(--text-light); }
.order-time { font-size: 13px; color: var(--text-light); }
.order-items { margin-bottom: 10px; }
.order-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  font-size: 14px;
}
.item-emoji { font-size: 20px; }
.item-name { flex: 1; color: var(--text); }
.item-count { color: var(--text-light); font-size: 13px; }
.item-price {
  color: var(--primary);
  font-weight: bold;
  min-width: 60px;
  text-align: right;
}
.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}
.order-user { font-size: 13px; color: var(--text-light); }
.order-total {
  font-size: 15px;
  color: var(--primary);
  font-weight: bold;
}
</style>
