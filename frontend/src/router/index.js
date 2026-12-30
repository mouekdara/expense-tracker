// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import LoginPage from "@/pages/LoginPage.vue";
import DashboardPage from "@/pages/DashboardPage.vue";
import TransactionsPage from "@/pages/TransactionsPage.vue";
import AddTransactionPage from "@/pages/AddTransactionPage.vue";
import { currentUser } from "@/utils/auth.js";


const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/login", name: "login", component: LoginPage },
    { path: "/", name: "dashboard", component: DashboardPage },
    { path: "/transactions", name: "transactions", component: TransactionsPage },
    { path: "/transactions/new", name: "transaction-new", component: AddTransactionPage }
  ],
});

export default router;

router.beforeEach((to) => {
  if (to.name !== "login" && !currentUser.value) {
    return { name: "login" };
  }

  if (to.name === "login" && currentUser.value) {
    return { name: "dashboard" };
  }
});