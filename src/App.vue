<template>
  <!-- 登录页 -->
  <LoginPage 
    v-if="currentPage === 'login'" 
    :user-list="userList"
    @login-success="handleLoginSuccess"
    @go-register="currentPage = 'register'"
  />
  
  <!-- 注册页 -->
  <RegisterPage 
    v-else-if="currentPage === 'register'"
    :user-list="userList"
    @register-success="handleRegisterSuccess"
    @go-back="currentPage = 'login'"
  />
  
  <!-- 点餐主页 -->
  <div v-else>
    <!-- 顶部导航栏 -->
    <div class="navbar">
      <span class="title">🍜 自助点餐</span>
      <div class="nav-right">
        <span class="username">你好，{{ username }} 👋</span>
        <button v-if="isAdmin" class="nav-btn" @click="currentPage = 'stock'">📦 库存管理</button>
        <button class="nav-btn" @click="currentPage = 'history'">📋 我的订单</button>
        <button class="cart-btn" @click="showCart = true">
          🛒 购物车 ({{ totalCount }})
        </button>
        <button class="nav-btn logout" @click="handleLogout">🚪 退出</button>
        <button class="nav-btn delete" @click="handleDeleteAccount">🗑 注销账号</button>
      </div>
    </div>

    <!-- 菜品分类Tab -->
    <div class="category-tabs">
      <div
        v-for="cat in categories"
        :key="cat"
        class="tab-item"
        :class="{ active: activeCategory === cat }"
        @click="activeCategory = cat"
      >
        {{ cat }}
      </div>
    </div>

    <!-- 菜品列表 -->
    <div class="dish-list">
      <DishCard
        v-for="dish in filteredDishes"
        :key="dish.id"
        :dish="dish"
        :count="getCartCount(dish.id)"
        @add="addDish"
        @remove="decDish"
      />
    </div>

    <!-- 底部悬浮结算栏（点餐页直接提交） -->
    <div v-if="currentPage === 'main' && totalCount > 0" class="bottom-bar">
      <div class="bottom-left">
        <span class="bottom-count">共 {{ totalCount }} 份</span>
        <span class="bottom-price">¥{{ totalPrice }}</span>
      </div>
      <button class="submit-bottom-btn" @click="showPayDialog = true">去结算</button>
    </div>

    <!-- 购物车抽屉 -->
    <CartDrawer 
      v-model:show="showCart"
      :cart-list="cartList"
      :total-count="totalCount"
      :total-price="totalPrice"
      @add="addDish"
      @remove="decDish"
      @clear="clearCart"
      @submit="showCart = false; showPayDialog = true"
    />

    <!-- 支付弹窗 -->
    <PayDialog 
      v-model:show="showPayDialog"
      :total-price="totalPrice"
      :total-count="totalCount"
      @paid="handlePaid"
    />

    <!-- 订单历史页（只显示当前用户的订单） -->
    <OrderHistory 
      v-if="currentPage === 'history'"
      :orders="myOrderHistory"
      @go-back="currentPage = 'main'"
    />

    <!-- 库存管理页 -->
    <StockManage 
      v-if="currentPage === 'stock'"
      :dishes="dishes"
      @update-stock="updateDishStock"
      @go-back="currentPage = 'main'"
    />
  </div>
</template>

<script>
import LoginPage from './components/LoginPage.vue'
import RegisterPage from './components/RegisterPage.vue'
import DishCard from './components/DishCard.vue'
import CartDrawer from './components/CartDrawer.vue'
import OrderHistory from './components/OrderHistory.vue'
import StockManage from './components/StockManage.vue'
import PayDialog from './components/PayDialog.vue'

export default {
  components: { LoginPage, RegisterPage, DishCard, CartDrawer, OrderHistory, StockManage, PayDialog },
  data() {
    return {
      currentPage: 'login',
      username: '',
      
      // 用户列表（从localStorage读取）
      userList: this.loadUserList(),
      
      // 购物车
      cart: {},
      
      // 购物车弹窗
      showCart: false,
      
      // 支付弹窗
      showPayDialog: false,
      
      // 分类
      categories: ['全部', '热菜', '凉菜', '主食', '饮品'],
      activeCategory: '全部',
      
      // 订单历史（从localStorage读取）
      orderHistory: this.loadOrderHistory(),
      
      // 菜品数据（从localStorage读取）
      dishes: this.loadDishes(),
    }
  },
  computed: {
    isAdmin() {
      const user = this.userList.find(u => u.username === this.username)
      return user && user.role === 'admin'
    },
    // 当前用户的订单（按用户隔离）
    myOrderHistory() {
      return this.orderHistory.filter(o => o.username === this.username)
    },
    filteredDishes() {
      if (this.activeCategory === '全部') return this.dishes
      return this.dishes.filter(d => d.category === this.activeCategory)
    },
    cartList() {
      return this.dishes
        .filter(d => this.cart[d.id])
        .map(d => ({ ...d, count: this.cart[d.id] }))
    },
    totalCount() {
      return Object.values(this.cart).reduce((sum, n) => sum + n, 0)
    },
    totalPrice() {
      return this.cartList.reduce((sum, item) => sum + item.price * item.count, 0)
    }
  },
  methods: {
    // =====  localStorage 读取函数  =====
    loadUserList() {
      const saved = localStorage.getItem('order_userList')
      if (saved) return JSON.parse(saved)
      // 默认用户
      return [
        { username: 'admin', password: '123456', role: 'admin' },
        { username: 'user', password: '123456', role: 'user' }
      ]
    },
    loadOrderHistory() {
      const saved = localStorage.getItem('order_history')
      if (saved) return JSON.parse(saved)
      return []
    },
    loadDishes() {
      const saved = localStorage.getItem('order_dishes')
      if (saved) return JSON.parse(saved)
      // 默认菜品
      return [
        { id: 1, name: '宫保鸡丁', price: 28, stock: 10, emoji: '🥘', desc: '经典川菜，微辣', category: '热菜' },
        { id: 2, name: '麻婆豆腐', price: 18, stock: 15, emoji: '🍲', desc: '麻辣鲜香，下饭神器', category: '热菜' },
        { id: 3, name: '红烧肉', price: 38, stock: 8, emoji: '🥩', desc: '肥而不腻，入口即化', category: '热菜' },
        { id: 4, name: '干炒牛河', price: 32, stock: 12, emoji: '🍜', desc: '广式风味，锅气十足', category: '热菜' },
        { id: 5, name: '凉拌黄瓜', price: 10, stock: 20, emoji: '🥒', desc: '清爽开胃，夏日必备', category: '凉菜' },
        { id: 6, name: '凉拌木耳', price: 15, stock: 18, emoji: '🥗', desc: '爽脆可口，营养丰富', category: '凉菜' },
        { id: 7, name: '口水鸡', price: 25, stock: 10, emoji: '🍗', desc: '麻辣鲜香，皮爽肉嫩', category: '凉菜' },
        { id: 8, name: '米饭', price: 3, stock: 50, emoji: '🍚', desc: '东北大米，香甜软糯', category: '主食' },
        { id: 9, name: '牛肉面', price: 22, stock: 15, emoji: '🍜', desc: '汤浓肉烂，面条劲道', category: '主食' },
        { id: 10, name: '韭菜盒子', price: 12, stock: 12, emoji: '🥟', desc: '外酥里嫩，香气扑鼻', category: '主食' },
        { id: 11, name: '酸梅汤', price: 8, stock: 30, emoji: '🥤', desc: '冰镇解腻，自制饮品', category: '饮品' },
        { id: 12, name: '柠檬水', price: 6, stock: 40, emoji: '🍋', desc: '新鲜柠檬，酸甜解渴', category: '饮品' },
        { id: 13, name: '豆浆', price: 5, stock: 25, emoji: '🥛', desc: '现磨豆浆，香浓醇厚', category: '饮品' },
      ]
    },
    
    // =====  保存到 localStorage  =====
    saveData() {
      localStorage.setItem('order_userList', JSON.stringify(this.userList))
      localStorage.setItem('order_history', JSON.stringify(this.orderHistory))
      localStorage.setItem('order_dishes', JSON.stringify(this.dishes))
    },
    
    // =====  业务方法  =====
    handleLoginSuccess(username) {
      this.username = username
      this.currentPage = 'main'
    },
    handleRegisterSuccess(newUser) {
      newUser.role = 'user'
      this.userList.push(newUser)
      this.saveData()  // 保存到本地
      alert('注册成功！请登录')
      this.currentPage = 'login'
    },
    getCartCount(dishId) {
      return this.cart[dishId] || 0
    },
    addDish(dish) {
      const current = this.cart[dish.id] || 0
      if (dish.stock <= 0) { alert('这道菜已经卖完啦！'); return }
      if (current >= dish.stock) { alert('库存不足啦！'); return }
      this.cart[dish.id] = current + 1
    },
    decDish(dish) {
      const current = this.cart[dish.id] || 0
      if (current <= 1) delete this.cart[dish.id]
      else this.cart[dish.id] = current - 1
    },
    clearCart() {
      if (this.totalCount === 0) { alert('购物车已经是空的啦！'); return }
      if (confirm('确定要清空购物车吗？')) this.cart = {}
    },
    
    // 支付完成后的处理
    handlePaid() {
      // 1. 创建订单
      const order = {
        id: Date.now(),
        time: new Date().toLocaleString(),
        items: [...this.cartList],
        totalCount: this.totalCount,
        totalPrice: this.totalPrice,
        username: this.username
      }
      
      // 2. 扣减库存
      this.cartList.forEach(item => {
        const dish = this.dishes.find(d => d.id === item.id)
        if (dish) dish.stock -= item.count
      })
      
      // 3. 保存订单历史
      this.orderHistory.unshift(order)
      
      // 4. 保存到localStorage
      this.saveData()
      
      // 5. 清空购物车
      this.cart = {}
      
      alert(`支付成功！\n共 ${order.totalCount} 份，总价 ¥${order.totalPrice}\n感谢您的点餐~`)
    },
    
    // 修改库存
    updateDishStock({ dishId, newStock }) {
      const dish = this.dishes.find(d => d.id === dishId)
      if (dish) {
        dish.stock = newStock
        this.saveData()
      }
    },
    
    // 退出登录
    handleLogout() {
      if (confirm('确定要退出登录吗？')) {
        this.username = ''
        this.cart = {}
        this.currentPage = 'login'
      }
    },
    
    // 注销账号
    handleDeleteAccount() {
      if (!confirm('确定要注销账号吗？\n你的账号信息和所有订单记录都会被删除，此操作不可恢复！')) {
        return
      }
      if (!confirm('再次确认：真的要删除账号 "' + this.username + '" 吗？')) {
        return
      }
      
      // 1. 从用户列表删除当前用户
      this.userList = this.userList.filter(u => u.username !== this.username)
      
      // 2. 删除当前用户的所有订单
      this.orderHistory = this.orderHistory.filter(o => o.username !== this.username)
      
      // 3. 保存到localStorage
      this.saveData()
      
      // 4. 返回登录页
      alert('账号已注销，感谢使用')
      this.username = ''
      this.cart = {}
      this.currentPage = 'login'
    }
  }
}
</script>

<style>
.navbar {
  background: linear-gradient(135deg, #ff7a59 0%, #ff5e3a 100%);
  color: white;
  padding: 14px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 12px rgba(255, 94, 58, 0.3);
  flex-wrap: wrap;
  gap: 10px;
}
.navbar .title { font-size: 20px; font-weight: bold; letter-spacing: 1px; }
.nav-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.username { font-size: 14px; }
.nav-btn {
  background: rgba(255,255,255,0.18); border: none; color: white;
  padding: 8px 14px; border-radius: 16px; cursor: pointer; font-size: 13px;
  transition: background 0.2s;
}
.nav-btn:hover { background: rgba(255,255,255,0.3); }
.nav-btn.logout { background: rgba(255,255,255,0.12); }
.nav-btn.logout:hover { background: rgba(255,255,255,0.25); }
.nav-btn.delete { background: rgba(0,0,0,0.18); }
.nav-btn.delete:hover { background: rgba(0,0,0,0.3); }
.cart-btn {
  background: white; color: var(--primary);
  padding: 8px 16px; border: none; border-radius: 20px;
  cursor: pointer; font-size: 14px; font-weight: bold;
  transition: transform 0.15s, box-shadow 0.2s;
}
.cart-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,0.15); }

.category-tabs {
  display: flex; gap: 10px; max-width: 860px;
  margin: 18px auto 0; padding: 0 20px; overflow-x: auto;
  scrollbar-width: none;
}
.category-tabs::-webkit-scrollbar { display: none; }
.tab-item {
  padding: 9px 22px; border-radius: 20px; background: white;
  color: #666; cursor: pointer; font-size: 14px; white-space: nowrap;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  transition: all 0.2s;
}
.tab-item.active {
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white; font-weight: bold;
  box-shadow: 0 4px 12px rgba(255, 94, 58, 0.35);
}
.tab-item:hover:not(.active) { background: var(--primary-light); }

.dish-list {
  max-width: 860px; margin: 18px auto; padding: 0 20px 110px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}
@media (min-width: 720px) {
  .dish-list { grid-template-columns: repeat(2, 1fr); }
}

/* 底部悬浮结算栏 */
.bottom-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: white; padding: 14px 24px;
  display: flex; justify-content: space-between; align-items: center;
  box-shadow: 0 -4px 20px rgba(0,0,0,0.1);
  z-index: 200;
  max-width: 860px; margin: 0 auto;
  border-radius: 20px 20px 0 0;
}
.bottom-left { display: flex; align-items: baseline; gap: 12px; }
.bottom-count { font-size: 13px; color: var(--text-light); }
.bottom-price { font-size: 24px; color: var(--primary); font-weight: bold; }
.submit-bottom-btn {
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white; border: none;
  padding: 13px 38px; border-radius: 25px; font-size: 16px; cursor: pointer;
  font-weight: bold;
  box-shadow: 0 4px 14px rgba(255, 94, 58, 0.35);
  transition: transform 0.15s, box-shadow 0.2s;
}
.submit-bottom-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(255, 94, 58, 0.45); }
</style>
