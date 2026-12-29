<template>
  <div class="login-container">
    <div class="login-box">
      <h2 class="login-title">🍜 自助点餐系统</h2>
      <p class="login-subtitle">请登录后开始点餐</p>
      
      <div class="form-group">
        <label>用户名</label>
        <input 
          v-model="username" 
          placeholder="请输入用户名"
          @keyup.enter="handleLogin"
        >
      </div>
      
      <div class="form-group">
        <label>密码</label>
        <input 
          v-model="password" 
          type="password" 
          placeholder="请输入密码"
          @keyup.enter="handleLogin"
        >
      </div>
      
      <div class="btn-group">
        <button class="login-btn" @click="handleLogin">登 录</button>
        <button class="register-btn" @click="$emit('go-register')">注 册</button>
      </div>
      
      <p class="tip">测试账号：admin / 123456</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  props: {
    // 从父组件传进来的用户列表
    userList: {
      type: Array,
      default: () => []
    }
  },
  emits: ['login-success', 'go-register'],
  data() {
    return {
      username: '',
      password: ''
    }
  },
  methods: {
    handleLogin() {
      // 1. 校验输入是否为空
      if (!this.username.trim()) {
        alert('请输入用户名！')
        return
      }
      if (!this.password.trim()) {
        alert('请输入密码！')
        return
      }
      
      // 2. 查找用户是否存在
      const user = this.userList.find(u => u.username === this.username)
      if (!user) {
        alert('用户名不存在，请先注册！')
        return
      }
      
      // 3. 校验密码是否正确
      if (user.password !== this.password) {
        alert('密码错误，请重新输入！')
        return
      }
      
      // 4. 登录成功，通知父组件
      this.$emit('login-success', this.username)
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ff8a65 0%, #ff5e3a 100%);
  padding: 20px;
}
.login-box {
  background: white;
  padding: 42px 36px;
  border-radius: 22px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  width: 100%;
  max-width: 380px;
}
.login-title {
  text-align: center;
  font-size: 24px;
  color: var(--text);
  margin-bottom: 8px;
}
.login-subtitle {
  text-align: center;
  color: var(--text-light);
  font-size: 14px;
  margin-bottom: 30px;
}
.form-group { margin-bottom: 20px; }
.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #666;
  font-size: 14px;
}
.form-group input {
  width: 100%;
  padding: 13px 15px;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.form-group input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(255, 107, 74, 0.12);
}
.btn-group {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}
.login-btn {
  flex: 1;
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white;
  border: none;
  padding: 13px;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  font-weight: bold;
  box-shadow: 0 4px 14px rgba(255, 94, 58, 0.3);
  transition: transform 0.15s;
}
.login-btn:hover { transform: translateY(-1px); }
.register-btn {
  flex: 1;
  background: white;
  color: var(--primary);
  border: 1px solid var(--primary);
  padding: 13px;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
}
.register-btn:hover { background: var(--primary-light); }
.tip {
  text-align: center;
  color: #bbb;
  font-size: 12px;
  margin-top: 22px;
}
</style>
