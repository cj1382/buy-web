<template>
  <div class="register-container">
    <div class="register-box">
      <h2 class="register-title">📝 用户注册</h2>
      <p class="register-subtitle">创建新账号</p>
      
      <div class="form-group">
        <label>用户名</label>
        <input 
          v-model="username" 
          placeholder="请输入用户名"
        >
      </div>
      
      <div class="form-group">
        <label>密码</label>
        <input 
          v-model="password" 
          type="password" 
          placeholder="请输入密码"
        >
      </div>
      
      <div class="form-group">
        <label>确认密码</label>
        <input 
          v-model="confirmPassword" 
          type="password" 
          placeholder="请再次输入密码"
          @keyup.enter="handleRegister"
        >
      </div>
      
      <div class="btn-group">
        <button class="back-btn" @click="$emit('go-back')">← 返回</button>
        <button class="register-btn" @click="handleRegister">注 册</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RegisterPage',
  props: {
    userList: {
      type: Array,
      default: () => []
    }
  },
  emits: ['register-success', 'go-back'],
  data() {
    return {
      username: '',
      password: '',
      confirmPassword: ''
    }
  },
  methods: {
    handleRegister() {
      // 1. 校验输入
      if (!this.username.trim()) {
        alert('请输入用户名！')
        return
      }
      if (!this.password.trim()) {
        alert('请输入密码！')
        return
      }
      if (this.password.length < 6) {
        alert('密码长度至少6位！')
        return
      }
      if (this.password !== this.confirmPassword) {
        alert('两次输入的密码不一致！')
        return
      }
      
      // 2. 检查用户名是否已存在
      const exists = this.userList.find(u => u.username === this.username)
      if (exists) {
        alert('该用户名已被注册，请换一个！')
        return
      }
      
      // 3. 注册成功，通知父组件
      this.$emit('register-success', {
        username: this.username,
        password: this.password
      })
    }
  }
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ffa789 0%, #ff7a59 100%);
  padding: 20px;
}
.register-box {
  background: white;
  padding: 42px 36px;
  border-radius: 22px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  width: 100%;
  max-width: 380px;
}
.register-title {
  text-align: center;
  font-size: 24px;
  color: var(--text);
  margin-bottom: 8px;
}
.register-subtitle {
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
.back-btn {
  flex: 1;
  background: white;
  color: #666;
  border: 1px solid #e5e5e5;
  padding: 13px;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
}
.back-btn:hover { background: #f5f5f5; }
.register-btn {
  flex: 2;
  background: linear-gradient(135deg, #ff7a59, #ff5e3a);
  color: white;
  border: none;
  padding: 13px;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  font-weight: bold;
  box-shadow: 0 4px 14px rgba(255, 94, 58, 0.3);
}
.register-btn:hover { transform: translateY(-1px); }
</style>
