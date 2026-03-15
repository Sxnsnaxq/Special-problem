<template>
  <v-dialog v-model="dialog" max-width="420" transition="dialog-bottom-transition">
    <v-card class="rounded-xl">
      <v-card-title class="text-h6 text-center">
        <v-icon color="red" class="mr-2">mdi-alert-circle</v-icon>
        ยืนยันการลบ
      </v-card-title>

      <v-card-text class="text-center">
        คุณแน่ใจหรือไม่ที่จะลบรายวิชา <br />
        <strong class="text-black">{{ course?.name }}</strong> ?
      </v-card-text>

      <v-card-actions class="justify-center">
        <v-btn
          class="cancel-btn"
          variant="flat"
          @click="dialog = false"
        >
          <v-icon left>mdi-close</v-icon> ยกเลิก
        </v-btn>

        <v-btn
          class="delete-btn"
          variant="flat"
          @click="handleDelete"
        >
          <v-icon left>mdi-delete</v-icon> ตกลง
        </v-btn>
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
import { ref, computed } from "vue";

const props = defineProps({
  modelValue: Boolean,
  course: { type: Object, default: () => ({}) },
});

const emit = defineEmits(["update:modelValue", "delete"]);

const dialog = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const snackbar = ref({ show: false, message: "" });

const handleDelete = () => {
  emit("delete", props.course);
  dialog.value = false;
  snackbar.value.message = `ลบรายวิชา "${props.course?.name}" แล้ว!`;
  snackbar.value.show = true;
};
</script>

<style scoped>
.cancel-btn {
  background-color: #9e9e9e;
  color: white;
  min-width: 120px;
  border-radius: 9999px;
  transition: 0.2s;
}
.cancel-btn:hover {
  background-color: #757575;
}

.delete-btn {
  background-color: #d32f2f;
  color: white;
  min-width: 120px;
  border-radius: 9999px;
  transition: 0.2s;
}
.delete-btn:hover {
  background-color: #b71c1c;
}
</style>
