<template>
  <v-container>
    <v-card class="pa-4 rounded-xl d-flex flex-column align-center">

      <div class="d-flex justify-space-between align-center mb-2" style="width:100%">
        <v-card-title class="font-weight-bold text-h6 mb-0">
          ตารางสรุปการเช็กชื่อเข้าเรียน
        </v-card-title>
        <v-btn
          icon="mdi-refresh"
          variant="text"
          :loading="loading"
          title="รีเฟรชข้อมูล"
          @click="refreshAll"
        ></v-btn>
      </div>

      <v-skeleton-loader v-if="loading" type="table-tbody, table-thead" style="width:100%"/>

      <div v-else class="table-wrapper">
        <table class="attendance-table">
          <thead>
            <tr>
              <th>ชื่อนิสิต</th>
              <th v-for="day in dates" :key="day" class="text-center">
                {{ formatDate(day) }}
              </th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="student in students" :key="student.id">
              <td class="text-left pa-2">
                {{ student.first_name }} {{ student.last_name }}
              </td>
              <td v-for="day in dates" :key="day" class="text-center">
                <v-chip
                  :color="getStatusColor(student.attendance[day])"
                  size="small"
                  variant="flat"
                  class="text-white font-weight-bold"
                >
                  {{ getStatusSymbol(student.attendance[day]) }}
                </v-chip>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mt-6">
        <v-row class="justify-center align-center" dense>
          <v-col
            v-for="(label, key) in legend"
            :key="key"
            cols="auto"
            class="d-flex align-center"
          >
            <v-chip
              :color="label.color"
              size="x-small"
              class="mr-2 text-white font-weight-bold"
              label
            >
              {{ getStatusSymbol(key) }}
            </v-chip>
            <span>{{ label.text }}</span>
          </v-col>
        </v-row>
      </div>

      <v-divider class="my-6"></v-divider>

      <v-card-title class="font-weight-bold text-h6 mb-4">
        สถิติการเข้าเรียนรายบุคคล
      </v-card-title>

      <v-skeleton-loader v-if="loadingStats" type="table-tbody, table-thead" style="width:100%"/>

      <table v-else class="attendance-table">
        <thead>
          <tr>
            <th class="text-left">รหัสนิสิต</th>
            <th class="text-left">ชื่อ</th>
            <th class="text-left">นามสกุล</th>
            <th class="text-center">มา</th>
            <th class="text-center">สาย</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="person in personalStats" :key="person.studentCode">
            <td class="text-left pa-2">{{ person.studentCode }}</td>
            <td class="text-left pa-2">{{ person.firstName }}</td>
            <td class="text-left pa-2">{{ person.lastName }}</td>
            <td class="text-center pa-2">
              <v-chip color="green" size="small" class="text-white font-weight-bold">
                {{ person.present }}
              </v-chip>
            </td>
            <td class="text-center pa-2">
              <v-chip color="deep-orange-accent-2" size="small" class="text-white font-weight-bold">
                {{ person.late }}
              </v-chip>
            </td>
          </tr>
        </tbody>
      </table>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import axios from "axios";

const props = defineProps({
  course: { type: Object, required: true },
});

const attendUrl = "http://localhost:3000/v1/management/attendence";
const personalStatUrl = "http://localhost:3000/v1/management/report/personal-stat";

const dates = ref<string[]>([]);
const students = ref<any[]>([]);
const personalStats = ref<any[]>([]);
const loading = ref(false);
const loadingStats = ref(false);

const legend = {
  PRESENT: { text: "มา", color: "green" },
  LATE: { text: "สาย", color: "deep-orange-accent-2" },
  NONE: { text: "ขาด", color: "grey" },
};

const formatDate = (d: string) =>
  new Date(d).toLocaleString("th-TH", { day: "2-digit", month: "short" });

const getStatusColor = (status: string) => legend[status]?.color || legend.NONE.color;
const getStatusSymbol = (status: string) => {
  switch (status) {
    case "PRESENT": return "✓";
    case "LATE": return "ส";
    default: return "-";
  }
};

const fetchData = async () => {
  if (!props.course?.id) return;
  loading.value = true;
  try {
    const token = localStorage.getItem("access_token");
    const config = { headers: { Authorization: `Bearer ${token}` }, params: { courseId: props.course.id } };
    const { data } = await axios.get(attendUrl, config);
    students.value = data || [];

    const dateSet = new Set<string>();
    students.value.forEach((student) => {
      Object.keys(student.attendance || {}).forEach((d) => dateSet.add(d));
    });
    dates.value = Array.from(dateSet).sort();
  } catch (err) {
    console.error("Error fetching attendance data:", err);
  } finally {
    loading.value = false;
  }
};

const fetchStats = async () => {
  if (!props.course?.id) return;
  loadingStats.value = true;
  try {
    const token = localStorage.getItem("access_token");
    const config = { headers: { Authorization: `Bearer ${token}` }, params: { courseId: props.course.id } };
    const { data } = await axios.get(personalStatUrl, config);
    personalStats.value = data?.data?.data || [];
  } catch (err) {
    console.error("Error fetching personal stats:", err);
  } finally {
    loadingStats.value = false;
  }
};

const refreshAll = async () => {
  await Promise.all([fetchData(), fetchStats()]);
};

watch(() => props.course, () => refreshAll(), { immediate: true });
</script>

<style scoped>
.table-wrapper {
  overflow-x: auto;
  width: 100%;
  margin-bottom: 16px;
}

.attendance-table {
  border-collapse: collapse;
  width: max-content;
  min-width: 600px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

th, td {
  padding: 8px 12px;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  vertical-align: middle;
  text-align: center;
  background-color: var(--v-theme-surface);
  color: var(--v-theme-on-surface);
}

td.text-left { text-align: left; }

th {
  position: sticky;
  top: 0;
  z-index: 2;
}
</style>
