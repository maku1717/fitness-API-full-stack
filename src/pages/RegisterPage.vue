<template>
  <div class="container-fluid bg-light min-vh-100">
    <h1 class="mb-3 pt-5 text-center fw-bold text-uppercase text-brown">
      Register Now!
    </h1>

    <div class="row d-flex justify-content-center">
      <div
        class="col-md-5 shadow-lg bg-white rounded-4 p-5 border border-2 form-container"
      >
        <form v-on:submit="handleSubmit">
          <div class="mb-3">
            <label for="fName" class="form-label fw-semibold text-brown">
              First Name
            </label>
            <input
              type="text"
              class="form-control border-2 border-light-brown"
              id="fName"
              v-model="firstName"
              placeholder="Enter your First Name"
            />

            <label for="lName" class="form-label fw-semibold mt-3 text-brown">
              Last Name
            </label>
            <input
              type="text"
              class="form-control border-2 border-light-brown"
              id="lName"
              v-model="lastName"
              placeholder="Enter your Last Name"
            />

            <label for="mobile" class="form-label fw-semibold mt-3 text-brown">
              Mobile Number
            </label>
            <input
              type="text"
              class="form-control border-2 border-light-brown"
              id="mobile"
              v-model="mobileNo"
              placeholder="Enter your 11 digit mobile number"
            />

            <label
              for="emailInput"
              class="form-label fw-semibold mt-3 text-brown"
            >
              Email Address
            </label>
            <input
              type="email"
              class="form-control border-2 border-light-brown"
              id="emailInput"
              v-model="email"
              placeholder="Enter your email"
            />
          </div>

          <div class="mb-3">
            <label
              for="passwordInput"
              class="form-label fw-semibold text-brown"
            >
              Password
            </label>
            <input
              type="password"
              class="form-control border-2 border-light-brown"
              id="passwordInput"
              v-model="password"
              placeholder="Enter your password"
            />
          </div>

          <div class="mb-3">
            <label
              for="cpasswordInput"
              class="form-label fw-semibold text-brown"
            >
              Confirm Password
            </label>
            <input
              type="password"
              class="form-control border-2 border-light-brown"
              id="cpasswordInput"
              v-model="confirmPass"
              placeholder="Verify your password"
            />
          </div>

          <div class="d-grid mt-5" id="regButton">
            <div class="d-grid mt-5" id="regButton">
              <button type="submit" class="btn-custom-active" v-if="isEnabled">
                Join Now
              </button>

              <button type="submit" class="btn-custom-disabled" v-else disabled>
                Join Now
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>



<script setup>
import { watch, ref, onBeforeMount } from "vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global.js";

import { Notyf } from "notyf";
import axios from "axios";

import api from "../api"; // Everytime, you want to do the shorten syntax in creating a request to server, import api

const firstName = ref("");
const lastName = ref("");
const mobileNo = ref("");
const email = ref("");
const password = ref("");
const confirmPass = ref("");

const isEnabled = ref(false);
const router = useRouter();
const { user } = useGlobalStore();

const notyf = new Notyf();

watch(
  [firstName, lastName, mobileNo, email, password, confirmPass],
  (currentValue, oldValue) => {
    if (
      currentValue.every((input) => input !== "") &&
      currentValue[4] === currentValue[5]
    ) {
      isEnabled.value = true;
    } else {
      isEnabled.value = false;
    }
  }
);

async function handleSubmit(e) {
  e.preventDefault();

  try {
    let res = await api.post("users/register", {
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      mobileNo: mobileNo.value,
      password: password.value,
    });

    if (res.data.message == "Register successfully") {
      notyf.success("Registration Successful");

      firstName.value = "";
      lastName.value = "";
      mobileNo.value = "";
      email.value = "";
      password.value = "";
      confirmPass.value = "";

      router.push({ path: "/login" });
    }
  } catch (err) {
    // Check first if the error has a response (server replied)
    if (err.response) {
      if (
        err.response.status === 404 ||
        err.response.status === 401 ||
        err.response.status === 400
      ) {
        notyf.error(err.response.data.message);
      } else {
        notyf.error("Registration failed. Please contact administrator");
      }
    } else if (err.request) {
      // Request was sent but no response from server
      notyf.error("No response from server. Please check your connection.");
    } else {
      // Something else went wrong setting up the request
      notyf.error("Unexpected error occurred.");
    }
  }

  // console.log(email.value);
  // console.log(password.value);
  // console.log(confirmPass.value);
}

onBeforeMount(() => {
  if (user.email) {
    router.push({ path: "/login" });
  }
});
</script>

<style scope>
/* Active Button */
.btn-custom-active {
  background: linear-gradient(135deg, #6a4bff, #9a73ff);
  border: none;
  color: white;
  font-weight: 600;
  padding: 14px 0;
  border-radius: 12px;
  font-size: 1.1rem;
  transition: 0.25s ease;
  cursor: pointer;
}

.btn-custom-active:hover {
  background: linear-gradient(135deg, #5736ff, #845bff);
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(120, 90, 255, 0.3);
}

.btn-custom-active:active {
  transform: scale(0.97);
}

/* Disabled Button */
.btn-custom-disabled {
  background: #c7c7c7;
  border: none;
  color: white;
  font-weight: 600;
  padding: 14px 0;
  border-radius: 12px;
  font-size: 1.1rem;
  opacity: 0.7;
  cursor: not-allowed;
}
</style>