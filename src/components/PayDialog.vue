<template>
  <div v-if="show" class="pay-mask" @click="$emit('update:show', false)">
    <div class="pay-panel" @click.stop>
      <div class="pay-header">
        <h3>💰 收银台</h3>
        <span class="close" @click="$emit('update:show', false)">✕</span>
      </div>

      <div class="pay-amount">
        <span class="amount-label">应付金额</span>
        <span class="amount">¥{{ totalPrice }}</span>
        <span class="amount-count">共 {{ totalCount }} 份</span>
      </div>

      <!-- 二维码区域 -->
      <div class="qrcode-area">
        <div class="qrcode-box">
          <!-- 用在线API生成二维码 -->
          <img 
            :src="`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=订单号:${Date.now()},金额:${totalPrice}元`" 
            alt="支付二维码"
          >
          <div class="scan-tip">📱 请使用微信/支付宝扫码支付</div>
        </div>
      </div>

      <!-- 支付方式 -->
      <div class="pay-methods">
        <div class="method" :class="{ active: payMethod === 'wechat' }" @click="payMethod = 'wechat'">
          <span class="method-icon">💚</span>
          <span>微信支付</span>
        </div>
        <div class="method" :class="{ active: payMethod === 'alipay' }" @click="payMethod = 'alipay'">
          <span class="method-icon">💙</span>
          <span>支付宝</span>
        </div>
      </div>

      <button class="confirm-pay-btn" @click="handleConfirmPaid">
        我已完成支付
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PayDialog',
  props: {
    show: { type: Boolean, default: false },
    totalPrice: { type: Number, default: 0 },
    totalCount: { type: Number, default: 0 }
  },
  emits: ['update:show', 'paid'],
  data() {
    return {
      payMethod: 'wechat'  // 默认微信支付
    }
  },
  methods: {
    handleConfirmPaid() {
      this.$emit('paid')
      this.$emit('update:show', false)
    }
  }
}
</script>

<style scoped>
.pay-mask {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.45); z-index: 2000;
  display: flex; align-items: center; justify-content: center;
  padding: 20px;
}
.pay-panel {
  background: white; border-radius: 22px;
  width: 100%; max-width: 380px;
  padding: 28px;
  animation: popIn 0.28s ease;
  box-shadow: 0 20px 60px rgba(0,0,0,0.25);
}
@keyframes popIn {
  from { transform: translateY(24px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.pay-header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 18px;
}
.pay-header h3 { font-size: 18px; color: var(--text); }
.close { font-size: 20px; color: #999; cursor: pointer; }

.pay-amount {
  text-align: center;
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 20px;
}
.amount-label { display: block; font-size: 13px; color: var(--text-light); margin-bottom: 8px; }
.amount { display: block; font-size: 38px; color: var(--primary); font-weight: bold; }
.amount-count { font-size: 13px; color: var(--text-light); margin-top: 5px; }

.qrcode-area {
  display: flex; justify-content: center;
  margin-bottom: 20px;
}
.qrcode-box {
  text-align: center;
  padding: 18px;
  border: 1px solid #eee;
  border-radius: 16px;
  background: #fafafa;
}
.qrcode-box img {
  width: 180px; height: 180px;
  display: block; margin: 0 auto 10px;
  border-radius: 8px;
}
.scan-tip { font-size: 12px; color: var(--text-light); }

.pay-methods {
  display: flex; gap: 10px;
  margin-bottom: 22px;
}
.method {
  flex: 1;
  padding: 13px;
  border: 2px solid #eee;
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  transition: all 0.2s;
}
.method.active {
  border-color: var(--primary);
  background: var(--primary-light);
  color: var(--primary);
}
.method-icon { font-size: 20px; display: block; margin-bottom: 5px; }

.confirm-pay-btn {
  width: 100%;
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white; border: none;
  padding: 14px; border-radius: 25px;
  font-size: 16px; cursor: pointer;
  font-weight: bold;
  box-shadow: 0 4px 14px rgba(255, 94, 58, 0.3);
}
.confirm-pay-btn:hover { transform: translateY(-1px); }
</style>
