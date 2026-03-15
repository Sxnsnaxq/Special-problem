import { reactive } from "vue";

export const userState = reactive({
  current: JSON.parse(localStorage.getItem("user") || "{}")
});

export function setUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
  userState.current = user;
}
