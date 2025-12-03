import "./assets/main.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "notyf/notyf.min.css";

import { createApp } from "vue";

import { createPinia } from "pinia";
import App from "./App.vue";

import RegisterPage from "./pages/RegisterPage.vue";
import LoginPage from "./pages/LoginPage.vue";
import LogoutPage from "./pages/LogoutPage.vue";
import addWorkout from "./pages/addWorkout.vue";
import MyWorkoutPage from "./pages/MyWorkoutPage.vue";
import updateWorkoutPage from "./pages/updateWorkoutPage.vue";
import BannerPage from "./pages/BannerPage.vue";

import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: BannerPage,
    },
    {
      path: "/register",
      name: "Register",
      component: RegisterPage,
    },
    {
      path: "/login",
      name: "Login",
      component: LoginPage,
    },
    {
      path: "/logout",
      name: "Logout",
      component: LogoutPage,
    },
    {
      path: "/addWorkout",
      name: "AddWorkout",
      component: addWorkout,
    },
    {
      path: "/workouts",
      name: "getWorkouts",
      component: MyWorkoutPage,
    },
    {
      path: "/updateWorkout/:id",
      name: "updateWorkout",
      component: updateWorkoutPage,
    },
  ],
});

const app = createApp(App);

app.use(createPinia());

app.use(router);

app.mount("#app");
