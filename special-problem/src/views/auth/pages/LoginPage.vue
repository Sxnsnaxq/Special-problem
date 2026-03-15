<template>
  <div class="container">
    <div class="card">
      <img :src="kuLogo" alt="KU Logo" class="logo" />
      <input type="text" placeholder="Email" v-model="email" />
      <input type="password" placeholder="Password" v-model="password" />
      <button @click="login">Login</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import kuLogo from '@/assets/logo_ku.png'
import { userState } from '@/stores/user.js'

const email = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  try {
    const res = await axios.post(
      'http://localhost:3000/v1/management/auth/login',
      { email: email.value, password: password.value }
    )

    const user = res.data.data.user
    const token = res.data.data.token.accessToken

    localStorage.setItem('access_token', token)
    localStorage.setItem('user', JSON.stringify(user))

    userState.current = user

    alert('เข้าสู่ระบบสำเร็จ')
    router.push('/home')
  } catch (err) {
    console.error(err)
    alert('Email หรือ Password ไม่ถูกต้อง')
  }
}
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background: gray;
}

.card {
  background: white;
  padding: 30px;
  border-radius: 10px;
  width: 400px;
  text-align: center;
  color: white;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.logo {
  width: 100px;
  margin-bottom: 20px;
}

.card input {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid black;
  border-radius: 5px;
  background: white;
  color: black;
  box-sizing: border-box;
}

.card button {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 5px;
  background: limegreen;
  color: white;
  font-weight: bold;
  cursor: pointer;
}
</style>
