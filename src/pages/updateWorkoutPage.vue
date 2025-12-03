<template>
  <div class="add-workout-page">
    <h1>Update Workout</h1>

    <form @submit.prevent="handleUpdate">
      <div class="input-group">
        <label>Workout Name</label>
        <input
          type="text"
          v-model="workoutName"
          placeholder="Enter workout name"
          required
        />
      </div>

      <div class="input-group">
        <label>Duration (minutes)</label>
        <input
          type="string"
          v-model="duration"
          placeholder="Enter duration"
          required
        />
      </div>

      <button type="submit">Update Workout</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "../api"; // ← your axios instance

const route = useRoute();
const router = useRouter();

const workoutId = route.params.id;

const workoutName = ref("");
const duration = ref("");

// Submit updated workout
const handleUpdate = async () => {
  try {
    await api.patch(`/workouts/updateWorkout/${workoutId}`, {
      name: workoutName.value,
      duration: duration.value,
    });
    console.log("workoutName:", workoutName.value);
    console.log("durationName:", duration.value);
    alert("Workout updated successfully!");

    router.push("/workouts"); // redirect back
  } catch (err) {
    console.error("Update failed", err);
  }
};
</script>

<style scoped>
.add-workout-page {
  max-width: 400px;
  margin: 30px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.input-group {
  margin-bottom: 15px;
}

input {
  width: 100%;
  padding: 8px;
}
</style>
