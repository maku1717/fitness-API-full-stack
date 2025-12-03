<script setup>
import { watch, ref, onBeforeMount } from "vue";
import { useGlobalStore } from "../stores/global.js";
import { Notyf } from "notyf";
import { useRouter } from "vue-router";
import api from "../api";

const router = useRouter();
const store = useGlobalStore();

const email = ref("");
const password = ref("");
const isEnabled = ref(false);

const notyf = new Notyf();

watch([email, password], (currentValue, oldValue) => {
  if (currentValue.every((input) => input !== "")) {
    isEnabled.value = true;
  } else {
    isEnabled.value = false;
  }
});

async function handleSubmit(e) {
  e.preventDefault();

  try {
    let res = await api.post("users/login", {
      email: email.value,
      password: password.value,
    });

    if (res.data.message == "User logged in successfully") {
      notyf.success("Login Successful");

      localStorage.setItem("token", res.data.access);
      await store.getUserDetails(res.data.access);

      email.value = "";
      password.value = "";

      if (store.user.isAdmin) {
        return router.push({});
      }

      router.push({ path: "/workouts" });
    }
  } catch (err) {
    if (
      err.response.status === 404 ||
      err.response.status === 401 ||
      err.response.status === 400
    ) {
      notyf.error(err.response.data.message);
    } else {
      notyf.error("Login failed. Please contact administrator");
    }
  }
}

onBeforeMount(() => {
  if (store.user.token) {
    router.push({});
  }
});
</script>

<template>
  <div class="container-fluid bg-light min-vh-100">
    <h1 class="mb-5 pt-4 text-center fw-bold text-uppercase heading-text">
      Login Now!
    </h1>

    <div class="row d-flex justify-content-center">
      <div
        class="col-md-5 shadow-lg bg-white rounded-4 p-5 border border-2 mb-5 login-form"
      >
        <form v-on:submit="handleSubmit">
          <div class="mb-3">
            <label for="emailInput" class="form-label fw-semibold label-text">
              Email Address
            </label>
            <input
              type="email"
              class="form-control border-2 input-field"
              id="emailInput"
              v-model="email"
              placeholder="Enter your email"
            />
          </div>

          <div class="mb-3">
            <label
              for="passwordInput"
              class="form-label fw-semibold label-text"
            >
              Password
            </label>
            <input
              type="password"
              class="form-control border-2 input-field"
              id="passwordInput"
              v-model="password"
              placeholder="Enter your password"
            />
          </div>

          <div class="d-grid mt-5">
            <button
              type="submit"
              class="btn btn-lg text-white fw-semibold btn-active"
              v-if="isEnabled"
              style="background-color: #b5651d; border: none"
            >
              Login Now
            </button>
            <button
              type="submit"
              class="btn btn-lg fw-semibold text-white btn-disabled"
              v-else
              disabled
              style="background-color: #a7a7a7; border: none"
            >
              Login Now
            </button>
          </div>

          <p class="text-center mt-4 text-text">
            Don’t have an account yet?
            <a href="/register" class="join-link"> Join Now </a>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>