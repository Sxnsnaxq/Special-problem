<template>
  <div class="checkin-container">
    <v-row>
      <v-col cols="12" md="5" lg="4">
        <v-card class="summary-card pa-4" height="100%">
          <h2 class="card-header">QR Code สำหรับเช็คชื่อ</h2>
          <div class="text-center my-4">
            <div v-if="qrUrl" class="qr-container">
              <qrcode-vue :value="qrUrl" :size="250" level="H" />
              <div
                v-if="qrCountdown > 0"
                class="text-red font-weight-medium mt-2 text-caption"
              >
                <v-icon small>mdi-timer-sand</v-icon>
                (QR Code จะหมดอายุใน {{ qrTimeText }})
              </div>

              <div
                v-else
                class="text-grey font-weight-medium mt-2 text-caption"
              >
                <v-icon small>mdi-timer-sand-empty</v-icon>
                (QR Code หมดอายุแล้ว)
              </div>
            </div>
            <div
              v-else
              class="d-flex align-center justify-center text-grey"
              style="height: 280px"
            >
              <div>
                <v-icon size="64">mdi-qrcode-scan</v-icon>
                <p class="mt-2">กดปุ่ม "เริ่มเช็คชื่อ" เพื่อสร้าง QR Code</p>
              </div>
            </div>
          </div>
          <v-btn
            @click="startCheckinSession"
            :loading="qrLoading"
            block
            size="large"
            color="green"
            variant="flat"
          >
            <v-icon start>mdi-qrcode-plus</v-icon>
            {{ qrUrl ? "สร้าง QR Code ใหม่" : "เริ่มเช็คชื่อ" }}
          </v-btn>
          <v-alert
            v-if="qrError"
            type="error"
            density="compact"
            class="mt-3 text-caption"
            closable
          >
            {{ qrError }}
          </v-alert>
        </v-card>
      </v-col>

      <v-col cols="12" md="7" lg="8">
        <v-card class="summary-card pa-4" height="100%">
          <div class="d-flex justify-space-between align-center mb-2">
            <h2 class="card-header">รายชื่อนิสิต ({{ todayDateString }})</h2>
            <v-btn
              @click="fetchAttendanceList"
              icon="mdi-refresh"
              variant="text"
              :loading="listLoading"
              title="รีเฟรชข้อมูล"
            ></v-btn>
          </div>

          <v-chip-group
            v-model="statusFilter"
            mandatory
            class="mb-2"
            selected-class="text-primary"
          >
            <v-chip
              v-for="s in statusOptions"
              :key="s.value"
              :value="s.value"
              filter
              label
              size="small"
            >
              {{ s.label }} ({{ getStatusCount(s.value) }})
            </v-chip>
          </v-chip-group>

          <div class="student-list-container">
            <v-list lines="two" bg-color="transparent">
              <v-list-item
                v-for="student in filteredStudents"
                :key="student.id"
              >
                <template v-slot:prepend>
                  <v-avatar
                    :color="getStatusInfo(student.status).color"
                    size="36"
                  >
                    <v-icon color="white">{{
                      getStatusInfo(student.status).icon
                    }}</v-icon>
                  </v-avatar>
                </template>
                <v-list-item-title class="font-weight-medium"
                  >{{ student.first_name }}
                  {{ student.last_name }}</v-list-item-title
                >
                <v-list-item-subtitle>
                  <span v-if="student.status">
                    {{ mapStatus(student.status) }}
                    <span v-if="student.checkinTime"
                      >เวลา {{ formatThaiTime(student.checkinTime) }}</span
                    >
                  </span>
                </v-list-item-subtitle>
              </v-list-item>

              <v-list-item v-if="!listLoading && filteredStudents.length === 0">
                <v-list-item-title class="text-center text-grey"
                  >-- ไม่พบรายชื่อ --</v-list-item-title
                >
              </v-list-item>

              <div v-if="listLoading" class="text-center pa-4">
                <v-progress-circular indeterminate color="primary" />
              </div>
            </v-list>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { ref, onUnmounted, computed, watch, onMounted } from "vue";
import { useRoute, onBeforeRouteLeave } from "vue-router";
import axios from "axios";
import QrcodeVue from "qrcode.vue";

const props = defineProps({ course: { type: Object, required: true } });

const route = useRoute();

const qrUrl = ref("");
const qrLoading = ref(false);
const qrError = ref("");
const qrCountdown = ref(0);
const qrTimeText = ref("");
let qrInterval = null;

const listLoading = ref(false);
const attendanceList = ref([]);

const todayDateString = computed(() =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Bangkok" })
);

const statusOptions = [
  { value: "all", label: "ทั้งหมด" },
  { value: "PRESENT", label: "มาเรียน", color: "green", icon: "mdi-check" },
  { value: "LATE", label: "มาสาย", color: "blue", icon: "mdi-timer-sand" },
];

const getStatusInfo = (status) =>
  statusOptions.find((s) => s.value === status) || {
    color: "grey",
    icon: "mdi-clock-outline",
  };

const mapStatus = (status) =>
  statusOptions.find((s) => s.value === status)?.label || "ยังไม่เช็ค";

const statusFilter = ref("all");

const filteredStudents = computed(() =>
  statusFilter.value === "all"
    ? attendanceList.value
    : attendanceList.value.filter((s) => s.status === statusFilter.value)
);

const getStatusCount = (status) =>
  status === "all"
    ? attendanceList.value.length
    : attendanceList.value.filter((s) => s.status === status).length;

const formatThaiTime = (utcString) => {
  if (!utcString) return "";
  const date = new Date(utcString);
  const formatter = new Intl.DateTimeFormat("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Bangkok",
  });
  const parts = formatter.formatToParts(date);
  return `${parts.find((p) => p.type === "hour")?.value}.${
    parts.find((p) => p.type === "minute")?.value
  } น.`;
};

const fetchAttendanceList = async () => {
  if (!props.course?.id || listLoading.value) return;
  const token = localStorage.getItem("access_token");
  if (!token) return;

  listLoading.value = true;
  try {
    const { data } = await axios.get(
      `http://localhost:3000/v1/management/attendence/daily`,
      {
        params: { courseId: props.course.id, date: todayDateString.value },
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    attendanceList.value = data.map((s) => ({
      ...s,
      status: s.status || "NONE",
    }));
  } catch (err) {
    console.error(err);
  } finally {
    listLoading.value = false;
  }
};

const getSessionKey = (courseId) => `qr_session_${courseId}`;
const getExpireKey = (courseId) => `qr_expire_${courseId}`;

const loadQrFromStorage = () => {
  if (!props.course?.id) return;

  const sessionId = localStorage.getItem(getSessionKey(props.course.id));
  const expireTime = parseInt(localStorage.getItem(getExpireKey(props.course.id)));

  if (sessionId && expireTime && Date.now() < expireTime) {
    qrUrl.value = `${import.meta.env.VITE_FRONTEND_URL}/checkin?s=${sessionId}`;
    qrCountdown.value = Math.floor((expireTime - Date.now()) / 1000);
    updateQrTimeText();
    startQrCountdown();
  } else {
    qrUrl.value = "";
    qrCountdown.value = 0;
    qrTimeText.value = "";
    localStorage.removeItem(getSessionKey(props.course.id));
    localStorage.removeItem(getExpireKey(props.course.id));
  }
};

const startCheckinSession = async () => {
  if (!props.course?.id) {
    qrError.value = "ไม่พบ ID ของคลาส";
    return;
  }
  const token = localStorage.getItem("access_token");
  if (!token) {
    qrError.value = "ไม่พบ Token ยืนยันตัวตน";
    return;
  }

  qrLoading.value = true;
  qrError.value = "";
  try {
    const { data } = await axios.post(
      `http://localhost:3000/v1/management/course/${props.course.id}/session`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (data.sessionId) {
      const expireTime = Date.now() + 3 * 3600 * 1000;
      localStorage.setItem(getSessionKey(props.course.id), data.sessionId);
      localStorage.setItem(getExpireKey(props.course.id), expireTime.toString());

      qrUrl.value = `${import.meta.env.VITE_FRONTEND_URL}/checkin?s=${data.sessionId}`;
      qrCountdown.value = Math.floor((expireTime - Date.now()) / 1000);
      updateQrTimeText();
      startQrCountdown();
      fetchAttendanceList();
    } else throw new Error("ไม่ได้รับ sessionId จากเซิร์ฟเวอร์");
  } catch (err) {
    qrError.value = `เกิดข้อผิดพลาด: ${
      err.response?.data?.message || err.message
    }`;
  } finally {
    qrLoading.value = false;
  }
};

const updateQrTimeText = () => {
  const hours = Math.floor(qrCountdown.value / 3600);
  const minutes = Math.floor((qrCountdown.value % 3600) / 60);
  qrTimeText.value = `${hours} ชม. ${minutes} นาที`;
};

const startQrCountdown = () => {
  clearInterval(qrInterval);
  qrInterval = setInterval(() => {
    if (qrCountdown.value > 0) {
      qrCountdown.value--;
      updateQrTimeText();
    } else {
      clearInterval(qrInterval);
      qrUrl.value = "";
      qrTimeText.value = "";
      localStorage.removeItem(getSessionKey(props.course.id));
      localStorage.removeItem(getExpireKey(props.course.id));
    }
  }, 1000);
};

onBeforeRouteLeave((to, from, next) => {
  qrUrl.value = "";
  qrCountdown.value = 0;
  qrTimeText.value = "";
  next();
});

onMounted(() => {
  fetchAttendanceList();
  qrUrl.value = "";
  qrCountdown.value = 0;
  qrTimeText.value = "";
});

watch(
  () => props.course,
  (newCourse) => {
    if (newCourse) {
      fetchAttendanceList();
      qrUrl.value = "";
    }
  }
);

onUnmounted(() => {
  clearInterval(qrInterval);
});
</script>

<style scoped>
.summary-card {
  border: 1px solid #e0e0e0;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  border-radius: 12px;
}
.card-header {
  font-size: 1.1rem;
  font-weight: 600;
  color: #374151;
}
.student-list-container {
  height: 420px;
  overflow-y: auto;
  padding-right: 4px;
}
</style>