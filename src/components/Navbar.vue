<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
    <div class="container">
      <!-- Brand -->
      <router-link
        class="navbar-brand fw-bold text-warning"
        :to="{ path: '/' }"
      >
        Workout Journal
      </router-link>

      <!-- Toggler -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Right-side Nav -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link
              class="nav-link text-light"
              :to="{ path: '/workouts' }"
              v-if="user.token"
              >My Workout</router-link
            >
          </li>

          <li class="nav-item">
            <router-link
              class="nav-link text-light"
              :to="{ path: '/register' }"
              v-if="!user.token"
              >Register</router-link
            >
          </li>

          <li class="nav-item">
            <router-link
              class="nav-link text-light"
              :to="{ path: '/login' }"
              v-if="!user.token"
              >Login</router-link
            >
          </li>

          <li class="nav-item">
            <router-link
              class="nav-link text-light"
              :to="{ path: '/addWorkout' }"
              v-if="user.token"
              >Add Workout</router-link
            >
          </li>

          <li class="nav-item">
            <router-link
              class="nav-link text-light"
              :to="{ path: '/logout' }"
              v-if="user.token"
              >Logout</router-link
            >
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useGlobalStore } from "../stores/global.js";

const { user } = useGlobalStore();

// Navbar scroll state
const isScrolled = ref(false);
const handleScroll = () => {
  isScrolled.value = window.scroll > 50;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script> 