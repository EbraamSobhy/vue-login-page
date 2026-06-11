import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from "../router/LoginPage.vue";
import SignupPage from "../router/SignupPage.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: LoginPage,
    },
    {
      path: '/signup',
      component: SignupPage,
    },

  ],
})

export default router
