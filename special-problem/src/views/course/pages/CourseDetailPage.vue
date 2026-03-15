<template>
  <v-main class="course-detail-container">
    <Header />

      <div class="page-wrapper">
        <div class="detail-header">
          <v-btn text color="primary" @click="$router.back()">← ย้อนกลับ</v-btn>
          <div class="datetime">{{ formattedDateTime }}</div>
        </div>

      <v-skeleton-loader v-if="loading" type="card, article" />

      <div v-else-if="course" class="course-content">
        <div class="course-title">
          <div class="course-code">{{ course.courseCode }}</div>
          <div class="course-name">{{ course.name }}</div>
          <div class="course-section">หมู่เรียน {{ course.section }}</div>
        </div>

        <v-card>
          <v-tabs
            v-model="tab"
            color="indigo-darken-2"
            bg-color="grey-lighten-4"
            grow
            class="custom-tabs"
          >
            <v-tab value="checkin"
              ><v-icon start>mdi-qrcode-scan</v-icon>เช็คชื่อ</v-tab
            >
            <v-tab value="summary"
              ><v-icon start>mdi-chart-bar</v-icon>สรุปผล</v-tab
            >
          </v-tabs>

          <v-window v-model="tab">
            <v-window-item value="checkin" class="pa-4">
              <CheckInTab :course="course" />
            </v-window-item>
            <v-window-item value="summary" class="pa-4">
              <SummaryTab :course="course" />
            </v-window-item>
          </v-window>
        </v-card>
      </div>

      <div v-else class="text-center mt-8">
        <v-icon size="64" color="grey">mdi-school-outline</v-icon>
        <div>ไม่พบข้อมูลรายวิชานี้</div>
      </div>
    </div>
  </v-main>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import axios from "axios";
import Header from "@/components/Header.vue";
import CheckInTab from "@/components/CheckInTab.vue";
import SummaryTab from "@/components/SummaryTab.vue";

const route = useRoute();
const router = useRouter();
const courseId = route.params.id;
const course = ref(null);
const loading = ref(true);

const tabKey = `course_tab_${courseId}`;
const tab = ref(localStorage.getItem(tabKey) || "checkin");

const now = ref(new Date());
let clockInterval = null;

const formattedDateTime = computed(
  () =>
    now.value.toLocaleDateString("th-TH", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }) +
    " เวลา " +
    now.value.toLocaleTimeString("th-TH", {
      hour: "2-digit",
      minute: "2-digit",
    }) +
    " น."
);

const confirmBack = () => {
  router.back();
};

const fetchCourse = async () => {
  loading.value = true;
  const token = localStorage.getItem("access_token");
  if (!token) {
    loading.value = false;
    return;
  }
  try {
    const res = await axios.get(
      `http://localhost:3000/v1/management/course/${courseId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    course.value = res.data.data;
  } catch (err) {
    console.error("Error fetching course:", err);
  } finally {
    loading.value = false;
  }
};

watch(tab, (newVal) => {
  localStorage.setItem(tabKey, newVal);
});

onMounted(() => {
  fetchCourse();
  clockInterval = setInterval(() => (now.value = new Date()), 1000);
});

onUnmounted(() => {
  if (clockInterval) {
    clearInterval(clockInterval);
  }
});
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  max-width: 1200px;
  padding: 16px;
  margin: 0 auto;
}
.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.course-title {
  margin-bottom: 16px;
}
.course-code {
  font-size: 1.8rem;
  font-weight: bold;
}
.course-name {
  font-size: 1.2rem;
  color: #555;
}

.custom-tabs {
  border-radius: 8px 8px 0 0;
}

:deep(.v-tab) {
  color: #616161;
  position: relative;
  overflow: hidden;
  font-weight: 500;
}

:deep(.v-tab)::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 10%;
  width: 80%;
  height: 4px;
  background-color: #4caf50;
  transform: scaleX(0);
  transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

:deep(.v-tab):not(.v-tab--selected):hover::after {
  transform: scaleX(1);
}

:deep(.v-tab--selected) {
  background-color: #2f5d50;
  color: white !important;
}

:deep(.v-tabs-slider) {
  display: none;
}
</style>