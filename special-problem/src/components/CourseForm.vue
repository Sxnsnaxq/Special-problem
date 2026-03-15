<template>
  <v-dialog v-model="dialog" max-width="500">
    <v-card class="rounded-xl pa-4">
      <v-card-title class="text-center text-h6 font-weight-bold">
        {{ isEdit ? "แก้ไขรายวิชา" : "เพิ่มรายวิชา" }}
      </v-card-title>

      <v-card-text>
        <v-text-field
          v-model="form.courseCode"
          label="รหัสวิชา"
          variant="outlined"
          density="comfortable"
          type="text"
          :rules="[numberRule]"
          required
        />
        <v-text-field
          v-model="form.name"
          label="ชื่อวิชา"
          variant="outlined"
          density="comfortable"
          type="text"
        />
        <v-text-field
          v-model="form.section"
          label="หมู่เรียน"
          variant="outlined"
          density="comfortable"
          type="text"
          :rules="[numberRule]"
          required
        />
        <v-text-field
          v-model="form.year"
          label="ชั้นปี"
          variant="outlined"
          density="comfortable"
          type="text"
          :rules="[numberRule]"
          required
        />
      </v-card-text>

      <v-card-actions class="justify-center">
        <v-btn class="cancel-btn" @click="dialog = false"> ยกเลิก </v-btn>
        <v-btn class="save-btn" @click="handleSave"> บันทึก </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <v-snackbar
    v-model="snackbar.show"
    :timeout="3000"
    color="black"
    location="bottom"
    elevation="3"
    rounded="sm"
  >
    <div class="d-flex align-center">
      <v-icon color="green" class="mr-2">mdi-check-circle</v-icon>
      <span class="snackbar-text">{{ snackbar.message }}</span>
    </div>
  </v-snackbar>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import axios from "axios";

const props = defineProps({
  modelValue: Boolean,
  course: { type: Object, default: () => ({}) },
});

const emit = defineEmits(["update:modelValue", "save"]);

const dialog = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const form = ref({ name: "", courseCode: "", section: "", year: "" });
const isEdit = computed(() => !!props.course?.id);

const snackbar = ref({ show: false, message: "" });

const numberRule = (v) => {
  if (!v || v.trim() === "") return "";
  return /^\d+$/.test(v) || "กรอกได้เฉพาะตัวเลขเท่านั้น";
};

watch(
  () => props.course,
  (val) => {
    form.value = val?.id
      ? { ...val }
      : { name: "", courseCode: "", section: "", year: "" };
  },
  { immediate: true }
);

const handleSave = async () => {
  if (
    !/^\d+$/.test(form.value.courseCode) ||
    !/^\d+$/.test(form.value.section) ||
    !/^\d+$/.test(form.value.year)
  ) {
    snackbar.value.message =
      "กรุณากรอก รหัสวิชา / หมู่เรียน / ชั้นปี เป็นตัวเลขเท่านั้น";
    snackbar.value.show = true;
    return;
  }

  try {
    const payload = { ...form.value };
    const token = localStorage.getItem("access_token"); // ต้องมี token
    const config = { headers: { Authorization: `Bearer ${token}` } };

    if (isEdit.value) {
      await axios.put(
        `http://localhost:3000/v1/management/course/${form.value.id}`,
        payload,
        config
      );
      snackbar.value.message = `แก้ไขรายวิชา "${form.value.name}" สำเร็จแล้ว!`;
    } else {
      await axios.post(
        "http://localhost:3000/v1/management/course",
        payload,
        config
      );
      snackbar.value.message = `เพิ่มรายวิชา "${form.value.name}" สำเร็จแล้ว!`;
    }

    dialog.value = false;
    snackbar.value.show = true;

    // อัพเดทรายการ frontend
    emit("save", { ...form.value, isNew: !isEdit.value });

  } catch (err) {
    console.error(err);
    snackbar.value.message =
      err.response?.data?.message || "เกิดข้อผิดพลาดในการบันทึกรายวิชา";
    snackbar.value.show = true;
  }
};
</script>

<style scoped>
.save-btn {
  background: linear-gradient(45deg, #4caf50, #388e3c);
  color: white;
  font-weight: bold;
  min-width: 120px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  transition: all 0.2s;
}

.save-btn:hover {
  background: linear-gradient(45deg, #66bb6a, #2e7d32);
}

.cancel-btn {
  background: linear-gradient(45deg, #e53935, #c62828);
  color: white;
  font-weight: bold;
  min-width: 120px;
  border-radius: 10px;
  margin-right: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  transition: all 0.2s;
}

.cancel-btn:hover {
  background: linear-gradient(45deg, #ef5350, #b71c1c);
}

.snackbar-text {
  font-weight: 500;
  color: #fff;
}
</style>
