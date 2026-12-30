import { ref } from "vue";

const storageKey = "expense-tracker-user";

function readStoredUser() {
  const storedUser = localStorage.getItem(storageKey);

  if (!storedUser) {
    return null;
  }

  try {
    const user = JSON.parse(storedUser);
    return typeof user?.email === "string" && typeof user?.name === "string" ? user : null;
  } catch {
    localStorage.removeItem(storageKey);
    return null;
  }
}

export const currentUser = ref(readStoredUser());

export function login(email) {
  const normalizedEmail = email.trim().toLowerCase();
  const name = normalizedEmail
    .split("@")[0]
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
  const user = { email: normalizedEmail, name };

  localStorage.setItem(storageKey, JSON.stringify(user));
  currentUser.value = user;
}

export function logout() {
  localStorage.removeItem(storageKey);
  currentUser.value = null;
}
