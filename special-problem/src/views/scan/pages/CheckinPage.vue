<template>
  <v-app>
    <v-main class="checkin-background d-flex align-center justify-center">
      <v-container class="fill-height" fluid>
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="6" lg="4">

            <div v-if="loading" class="text-center">
              <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
              <p class="mt-4 text-grey-darken-1">กำลังโหลดข้อมูลคาบเรียน...</p>
            </div>

            <v-alert
              v-else-if="error"
              type="error"
              prominent
              border="start"
              variant="tonal"
              class="pa-4"
            >
              <h3 class="mb-2">เกิดข้อผิดพลาด</h3>
              <p>{{ error }}</p>
              <v-btn @click="window.close()" color="error" class="mt-4" block>ปิดหน้าต่าง</v-btn>
            </v-alert>

            <v-card
              v-else-if="checkinSuccess"
              class="mx-auto pa-6 rounded-xl text-center fade-in"
              elevation="4"
            >
              <v-avatar color="#E0F2F1" size="80">
                <v-icon color="#009688" size="48">mdi-check-decagram</v-icon>
              </v-avatar>
              <h2 class="mt-4 text-h5 font-weight-bold">เช็คชื่อสำเร็จ!</h2>
              <p class="mt-2">คุณได้เช็คชื่อสำหรับวิชา {{ classInfo.name }} เรียบร้อยแล้ว</p>
              <v-btn @click="window.close()" color="grey" class="mt-4" block>ปิดหน้าต่าง</v-btn>
            </v-card>

            <v-card v-else class="mx-auto pa-6 rounded-xl" elevation="4">
              <v-card-title class="text-center text-h5 font-weight-bold pb-0">เช็คชื่อเข้าเรียน</v-card-title>
              <v-card-subtitle class="text-center mt-1">{{ classInfo.name }}</v-card-subtitle>

              <v-form ref="formRef" class="mt-4">
                <v-text-field
                  v-model="studentCode"
                  label="รหัสนิสิต"
                  outlined
                  dense
                  required
                ></v-text-field>
                <v-text-field
                  v-model="password"
                  label="รหัสผ่าน"
                  type="password"
                  outlined
                  dense
                  required
                ></v-text-field>
                <v-btn
                  :loading="submitting"
                  color="primary"
                  block
                  class="mt-4"
                  @click="submitLogin"
                >
                  เช็คชื่อ
                </v-btn>
              </v-form>
            </v-card>

          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const API_URL = import.meta.env.VITE_API_URL

const loading = ref(true)
const submitting = ref(false)
const error = ref('')
const checkinSuccess = ref(false)
const classInfo = ref({ name: '' })
const sessionId = ref(route.query.s)

const studentCode = ref('')
const password = ref('')

const fetchData = async () => {
  if (!sessionId.value) {
    error.value = 'Session ID ไม่ถูกต้อง'
    loading.value = false
    return
  }
  try {
    const res = await axios.get(`http://10.125.212.1:3000/v1/public/checkin/${sessionId.value}`)
    classInfo.value = res.data.courseInfo
  } catch (err) {
    console.error(err)
    error.value = err.response?.data?.message || 'ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่'
  } finally {
    loading.value = false
  }
}

const submitLogin = async () => {
  if (!studentCode.value || !password.value) {
    error.value = 'กรุณากรอก รหัสนิสิต และ รหัสผ่าน'
    return
  }
  submitting.value = true
  error.value = ''
  try {
    await axios.post(`http://10.125.212.1:3000/v1/public/checkin`, {
      sessionId: sessionId.value,
      studentCode: studentCode.value,
      password: password.value,
    })
    checkinSuccess.value = true
    setTimeout(() => window.close(), 5000)
  } catch (err) {
    console.error(err)
    error.value = err.response?.data?.message || 'ไม่สามารถบันทึกข้อมูลได้'
  } finally {
    submitting.value = false
  }
}

onMounted(fetchData)
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@400;700&display=swap');

.v-application {
  font-family: 'Sarabun', sans-serif;
}

.checkin-background {
  background-color: #eceff1;
  min-height: 100vh;
  padding: 20px;
}

.fade-in {
  animation: fadeIn 0.4s ease-in;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
