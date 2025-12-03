<template>
  <div class="workouts-page">
    <h1>My Workouts</h1>

    <div v-if="loading">Loading workouts...</div>

    <!-- No workouts yet -->
    <div v-else-if="workouts.length === 0" class="no-workouts">
      <p>No workouts yet. Add your first workout!</p>
    </div>

    <!-- Workouts list -->
    <div v-else class="workout-list">
      <div class="workout-card" v-for="workout in workouts" :key="workout._id">
        <h2>{{ workout.name }}</h2>
        <p>Duration: {{ workout.duration }} minutes</p>
        <p>
          Status: <strong>{{ workout.status }}</strong>
        </p>

        <!-- Buttons -->
        <div class="actions">
          <button @click="markComplete(workout._id)" class="complete-btn">
            Complete
          </button>

          <router-link :to="`/updateWorkout/${workout._id}`" class="update-btn">
            Update
          </router-link>

          <button @click="deleteWorkout(workout._id)" class="delete-btn">
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import api from "../api";

const workouts = ref([]);
const loading = ref(true);

// Fetch workouts
const getWorkouts = async () => {
  try {
    const res = await api.get("/workouts/getMyWorkouts");
    console.log("res.data", res.data);
    workouts.value = res.data.workouts;
    console.log("workouts.value", workouts.value);
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  getWorkouts();
});

// Mark workout as complete
const markComplete = async (id) => {
  try {
    await api.patch(`/workouts/completeWorkoutStatus/${id}`);
    getWorkouts();
  } catch (err) {
    console.error(err);
  }
};

// Delete workout
const deleteWorkout = async (id) => {
  try {
    await api.delete(`/workouts/deleteWorkout/${id}`);
    getWorkouts();
  } catch (err) {
    console.error(err);
  }
};
</script>

<style scoped>
.workouts-page {
  max-width: 600px;
  margin: 20px auto;
}

.workout-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.workout-card {
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background: #fafafa;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.complete-btn {
  background: green;
  color: white;
  padding: 6px 12px;
  border-radius: 5px;
}

.update-btn {
  background: orange;
  color: white;
  padding: 6px 12px;
  border-radius: 5px;
  text-decoration: none;
}

.delete-btn {
  background: red;
  color: white;
  padding: 6px 12px;
  border-radius: 5px;
}

/* MODAL */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  background: white;
  padding: 20px;
  width: 300px;
  border-radius: 8px;
}

.modal-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}

button {
  cursor: pointer;
  border: none;
}

.no-workouts {
  text-align: center;
  margin-top: 30px;
  font-size: 18px;
  color: #555;
}
</style>
