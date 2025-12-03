<template>
  <div class="add-workout-page">
    <h1>Add Workout</h1>

    <form @submit.prevent="handleSubmit">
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

      <button type="submit">Add Workout</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import api from "../api";

const workoutName = ref("");
const duration = ref("");

const handleSubmit = async () => {
  try {
    const res = await api.post("/workouts/addWorkout", {
      name: workoutName.value,
      duration: duration.value,
    });

    console.log("Workout added:", res.data);

    alert("Workout added successfully!");

    // Clear inputs
    workoutName.value = "";
    duration.value = "";
  } catch (error) {
    console.error(error);
    alert("Failed to add workout");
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
