<template>
  <section class="banner">
    <div class="banner-content">
      <h1 class="title">..Push Your Limits...</h1>
      <p class="subtitle">
        Track your workouts, stay motivated, and achieve your fitness goals.
      </p>
      <router-link class="cta-btn" :to="{ path: '/login' }"
        >Start Training</router-link
      >
    </div>

    <!-- Barbell Illustration -->
    <div class="barbell-graphic">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 600 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- Left Plate -->
        <rect x="100" y="50" width="30" height="100" fill="#333" rx="4" />
        <rect x="135" y="60" width="20" height="80" fill="#555" rx="3" />

        <!-- Bar -->
        <rect x="160" y="95" width="280" height="10" fill="#888" />

        <!-- Right Plate -->
        <rect x="445" y="50" width="30" height="100" fill="#333" rx="4" />
        <rect x="420" y="60" width="20" height="80" fill="#555" rx="3" />
      </svg>
    </div>
  </section>
</template>

<script>
// import { useGlobalStore } from "../stores/global.js";

// import { useRouter } from "vue-router";

// const { user } = useGlobalStore();

export default {
  name: "BannerPage",
};
</script>

<style scoped>
.banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60px 50px;
  background: linear-gradient(135deg, #111, #222);
  color: #fff;
  position: relative;
  overflow: hidden;
  height: 94.3vh;
}

.banner-content {
  max-width: 45%;
}

.title {
  font-size: 3rem;
  font-weight: 800;
  margin: 0 0 15px;
  text-transform: uppercase;
}

.subtitle {
  font-size: 1.2rem;
  margin-bottom: 25px;
  opacity: 0.9;
}

.cta-btn {
  background: #e63946;
  border: none;
  padding: 14px 32px;
  font-size: 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s ease;
}

.cta-btn:hover {
  background: #ff505f;
}

/* Barbell graphic */
.barbell-graphic {
  width: 45%;
  opacity: 0.85;
}

@media (max-width: 900px) {
  .banner {
    flex-direction: column;
    text-align: center;
  }

  .banner-content {
    max-width: 100%;
    margin-bottom: 30px;
  }

  .barbell-graphic {
    width: 80%;
  }
}

a {
  text-decoration: none;
  color: white;
}
</style>
