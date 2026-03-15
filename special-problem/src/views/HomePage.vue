<template>
  <v-main class="main-container">
    <Header />

    <div class="page-wrapper">
      <div class="datetime">{{ formattedDateTime }}</div>

      <div class="header">
        <h2>รายวิชาที่สอน</h2>
        <v-btn
          color="green"
          variant="flat"
          prepend-icon="mdi-plus"
          @click="addCourse"
        >
          เพิ่มวิชา
        </v-btn>
      </div>

      <template v-for="year in ['4', '3', '2', '1']" :key="year">
        <h3 class="year-header">
          ชั้นปีที่ {{ year }}
          <span class="year-info">
            จำนวน {{ subjectsCount(getSubjectsByYear(year)) }} วิชา |
            {{ groupsCount(getSubjectsByYear(year)) }} หมู่เรียน
          </span>
        </h3>

        <div v-for="(item, i) in getSubjectsByYear(year)" :key="`${year}-${i}`">
          <v-card
            class="pa-4 mb-4 rounded-lg"
            elevation="2"
            @click="goToDetail(item.id)"
          >
            <div class="d-flex justify-space-between align-center">
              <div class="subject-text">
                <div
                  class="font-weight-medium subject-name d-flex align-center gap-2"
                >
                  <span class="course-code">{{ item.courseCode }}</span>
                  <span class="course-name">{{ item.name }}</span>
                </div>
                <div class="text-caption text-grey">
                  หมู่เรียน {{ item.section }}
                </div>
              </div>
              <div>
                <v-btn
                  icon="mdi-pencil"
                  variant="text"
                  color="primary"
                  @click.stop="editCourse(item)"
                ></v-btn>
                <v-btn
                  icon="mdi-delete"
                  variant="text"
                  color="error"
                  @click.stop="deleteCourse(item)"
                ></v-btn>
              </div>
            </div>
          </v-card>
        </div>
      </template>
    </div>

    <!-- Dialogs -->
    <CourseForm
      v-model="showCourseForm"
      :course="selectedCourse"
      @save="saveCourse"
    />
    <DeleteCourse
      v-model="showDeleteDialog"
      :course="selectedCourse"
      @delete="confirmDelete"
    />
  </v-main>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import Header from "@/components/Header.vue";
import CourseForm from "@/components/CourseForm.vue";
import DeleteCourse from "@/components/DeleteForm.vue";
import { userState, setUser } from "@/stores/user.js";

const router = useRouter();
const subjects = ref([]);
const now = ref(new Date());
let timer = null;

const token = computed(() => localStorage.getItem("access_token") || "");

const showCourseForm = ref(false);
const showDeleteDialog = ref(false);
const selectedCourse = ref(null);

const loadUser = async () => {
  if (!userState.current.id) {
    const stored = JSON.parse(localStorage.getItem("user") || "{}");
    if (!stored.id) {
      router.push("/login");
      return;
    }
    userState.current = stored;
  }

  try {
    const res = await axios.get(
      `http://localhost:3000/v1/management/user/find/profile/${userState.current.id}`,
      { headers: { Authorization: `Bearer ${token.value}` } }
    );
    setUser(res.data.data);
  } catch (err) {
    console.error("โหลด User ไม่สำเร็จ", err);
    router.push("/login");
  }
};

const fetchCourses = async () => {
  if (!userState.current.id || !token.value) return (subjects.value = []);
  try {
    const res = await axios.get("http://localhost:3000/v1/management/course", {
      headers: { Authorization: `Bearer ${token.value}` },
    });
    subjects.value = res.data.data || [];
  } catch (err) {
    console.error(err);
    subjects.value = [];
  }
};

const getSubjectsByYear = (year) =>
  subjects.value.filter((c) => c.year === year);
const subjectsCount = (subs) => new Set(subs.map((s) => s.courseCode)).size;
const groupsCount = (subs) => new Set(subs.map((s) => s.section)).size;

const addCourse = () => {
  selectedCourse.value = null;
  showCourseForm.value = true;
};
const editCourse = (course) => {
  selectedCourse.value = course;
  showCourseForm.value = true;
};
const deleteCourse = (course) => {
  selectedCourse.value = course;
  showDeleteDialog.value = true;
};

const saveCourse = async (course) => {
  try {
    if (course.id) {
      await axios.put(
        `http://localhost:3000/v1/management/course/${course.id}`,
        course,
        { headers: { Authorization: `Bearer ${token.value}` } }
      );
    } else {
      await axios.post(
        `http://localhost:3000/v1/management/course`,
        { ...course, userId: userState.current.id },
        { headers: { Authorization: `Bearer ${token.value}` } }
      );
    }
    await fetchCourses();
  } catch (err) {
    console.error("บันทึกรายวิชาไม่สำเร็จ", err);
  }
};

const confirmDelete = async (course) => {
  try {
    await axios.delete(
      `http://localhost:3000/v1/management/course/${course.id}`,
      { headers: { Authorization: `Bearer ${token.value}` } }
    );
    await fetchCourses();
  } catch (err) {
    console.error("ลบรายวิชาไม่สำเร็จ", err);
  }
};

const goToDetail = (id) =>
  router.push({ name: "CourseDetail", params: { id } });

onMounted(async () => {
  timer = setInterval(() => (now.value = new Date()), 1000);
  await loadUser();
  await fetchCourses();
});
onUnmounted(() => clearInterval(timer));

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
</script>

<style>
.main-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-wrapper {
  width: 100%;
  max-width: 1200px;
  padding: 16px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.year-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.year-info {
  font-weight: normal;
  font-size: 0.9rem;
  color: #555;
  margin-left: 12px;
}
.datetime {
  text-align: right;
  margin: 16px 0;
  font-weight: 500;
  font-size: 1rem;
  color: var(--v-theme-on-background);
}
.course-code {
  font-weight: bold;
  margin-right: 8px;
}
.course-name {
  font-weight: normal;
}
</style>
