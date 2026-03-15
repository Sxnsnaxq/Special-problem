<template>
  <header class="app-header d-flex align-center justify-space-between">
    <div
      class="d-flex align-center gap-2 logo-wrapper"
      @click="goHome"
      style="cursor: pointer"
    >
      <img :src="logoKU" alt="KU Logo" class="logo" />
      <span class="logo-text">KU</span>
    </div>

    <div class="d-flex align-center gap-6">
      <button class="theme-toggle-btn" @click="toggleTheme">
        <svg
          v-if="!isDark"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="36"
          height="36"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.79A9 9 0 0111.21 3 7 7 0 0021 12.79z" />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="36"
          height="36"
          fill="currentColor"
        >
          <path d="M21 12.79A9 9 0 0111.21 3 7 7 0 0021 12.79z" />
        </svg>
      </button>

      <v-menu offset-y>
        <template #activator="{ props }">
          <div v-bind="props" class="d-flex align-center gap-2 user-button">
            <span>{{ userName }}</span>
            <v-icon size="32">mdi-account-circle</v-icon>
          </div>
        </template>
        <v-list>
          <v-list-item @click="editProfile">
            <v-list-item-title>แก้ไขโปรไฟล์</v-list-item-title>
          </v-list-item>
          <v-list-item @click="logout">
            <v-list-item-title>ออกจากระบบ</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </div>
  </header>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useTheme } from "vuetify";
import logoKU from "@/assets/ku_color.png";
import { userState } from "@/stores/user.js";

const router = useRouter();
const theme = useTheme();
const isDark = computed(() => theme.global.name.value === "dark");

const userName = computed(() => userState.current.fullName || "ไม่พบผู้ใช้");

const toggleTheme = () => {
  theme.global.name.value = isDark.value ? "light" : "dark";
};

const editProfile = () => router.push("/profile");

const logout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("user");
  userState.current = {};
  router.push("/login");
};

const goHome = () => {
  router.push("/home");
};
</script>

<style scoped>
.app-header {
  width: 100vw;
  height: 64px;
  padding: 0 24px;
  background-color: #2f5d50;
  color: white;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.logo {
  height: 32px;
}
.logo-text {
  font-weight: bold;
  font-size: 1.2rem;
}
.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}
.user-button {
  cursor: pointer;
  color: white;
}
.theme-toggle-btn {
  background: none;
  border: none;
  outline: none;
  padding: 0;
  cursor: pointer;
  color: white;
  display: flex;
  align-items: center;
  margin-right: 16px;
}
.theme-toggle-btn svg {
  transition: all 0.3s ease;
}
</style>
