<template>
  <div>
    <Header />

    <div class="page-wrapper">
      <div class="detail-header">
        <v-btn text color="primary" @click="confirmBack">← ย้อนกลับ</v-btn>
        <div class="datetime">{{ formattedDateTime }}</div>
      </div>
    </div>

    <v-container fluid class="profile-page">
      <v-card class="profile-card" elevation="10">
        <h2 class="text-center mb-6">Profile</h2>

        <div class="avatar-wrapper">
          <v-avatar class="avatar" color="transparent">
            <v-icon class="avatar-icon" color="black"
              >mdi-account-circle-outline</v-icon
            >
          </v-avatar>
        </div>

        <v-form class="mt-8">
          <v-row>
            <v-col cols="12">
              <v-text-field
                v-model="profile.fullName"
                label="Full Name"
                variant="outlined"
                density="comfortable"
                class="form-input"
                @keydown.enter.prevent="onEnter('fullName')"
                @blur="onBlur('fullName')"
              />
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="profile.email"
                label="Email"
                variant="outlined"
                density="comfortable"
                class="form-input"
                @keydown.enter.prevent="onEnter('email')"
                @blur="onBlur('email')"
              />
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="profile.role"
                label="Role"
                variant="outlined"
                density="comfortable"
                class="form-input"
                readonly
              />
            </v-col>
          </v-row>
        </v-form>

        <div class="d-flex justify-center mt-8">
          <v-btn color="red-darken-1" size="large" @click="confirmLogout">
            ออกจากระบบ
          </v-btn>
        </div>
      </v-card>
    </v-container>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import Header from "@/components/Header.vue";
import axios from "axios";
import { userState, setUser } from "@/stores/user.js";

const router = useRouter();
const profile = reactive({
  fullName: "",
  email: "",
  role: "",
});
const originalProfile = reactive({ ...profile });
const savingField = ref("");

const now = ref(new Date());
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

onMounted(() => {
  setInterval(() => (now.value = new Date()), 1000);
  loadProfile();
});

const loadProfile = async () => {
  try {
    const token = localStorage.getItem("access_token");
    const id = userState.current.id;
    if (!id) throw new Error("ไม่พบผู้ใช้ในระบบ");
    const res = await axios.get(
      `http://localhost:3000/v1/management/user/find/profile/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    profile.fullName = res.data.data.fullName;
    profile.email = res.data.data.email;
    profile.role = res.data.data.role;

    originalProfile.fullName = profile.fullName;
    originalProfile.email = profile.email;
    originalProfile.role = profile.role;

    setUser(res.data.data);
  } catch (err) {
    console.error("โหลด Profile ไม่สำเร็จ", err);
    alert("ไม่พบผู้ใช้ กรุณาเข้าสู่ระบบใหม่");
    router.push("/login");
  }
};

const autoSave = async (field: keyof typeof profile) => {
  try {
    const token = localStorage.getItem("access_token");
    const id = userState.current.id;
    let body: any = {};
    if (field === "fullName") {
      const [firstName, ...rest] = profile.fullName.split(" ");
      body.firstName = firstName;
      body.lastName = rest.join(" ");
    } else {
      body[field] = profile[field];
    }

    await axios.put(`http://localhost:3000/v1/management/user/${id}`, body, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setUser({
      ...userState.current,
      fullName: profile.fullName,
      email: profile.email,
    });

    originalProfile[field] = profile[field];
    alert("อัปเดตเรียบร้อยแล้ว");
  } catch (err) {
    console.error("อัปเดตไม่สำเร็จ", err);
    alert("อัปเดตไม่สำเร็จ");
  }
};

const confirmSave = async (field: keyof typeof profile) => {
  if (profile[field] !== originalProfile[field]) {
    if (confirm(`คุณต้องการอัปเดต ${field} ใช่หรือไม่?`)) {
      await autoSave(field);
    } else {
      profile[field] = originalProfile[field];
    }
  }
};

const onEnter = (field: keyof typeof profile) => {
  if (savingField.value !== field) {
    savingField.value = field;
    confirmSave(field).finally(() => (savingField.value = ""));
  }
};
const onBlur = onEnter;

const confirmLogout = () => {
  if (confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
    logout();
  }
};

const confirmBack = () => {
  if (
    profile.fullName !== originalProfile.fullName ||
    profile.email !== originalProfile.email
  ) {
    if (confirm("คุณยังไม่ได้บันทึกการแก้ไข ต้องการย้อนกลับหรือไม่?")) {
      router.back();
    }
  } else router.back();
};

const logout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("user");
  userState.current = {};
  router.push("/login");
};
</script>

<style scoped>
.page-wrapper {
  padding: 16px 24px 8px 24px;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.profile-page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: auto;
  padding: 16px;
  box-sizing: border-box;
}

.profile-card {
  width: 450px;
  max-width: 100%;
  padding: 24px;
  border-radius: 16px;
  box-sizing: border-box;
}

.avatar-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}

.avatar {
  width: 50%;
  height: auto;
}

.avatar-icon {
  width: 100%;
  height: auto;
  font-size: 5rem;
}

.form-input {
  margin-bottom: 16px;
}

.datetime {
  font-weight: 500;
  font-size: 0.95rem;
}
</style>
