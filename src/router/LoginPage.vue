<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/authService'

const email = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  try {
    const result = await authService.login({ email: email.value, password: password.value })
    if (result.token) {
      alert('Login Successful!')
      router.push('/') // Redirect to home/profile
    } else {
      alert(result.message || 'Login failed')
    }
  } catch (error) {
    console.error('Login error:', error)
    alert('An error occurred during login')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-black">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 class="text-3xl font-bold text-center mb-6">Login</h2>

      <form @submit.prevent="login">
        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Email</label>
          <input
            v-model="email"
            type="email"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email"
          />
        </div>

        <div class="mb-6">
          <label class="block text-gray-700 mb-2">Password</label>
          <input
            v-model="password"
            type="password"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>
      </form>

      <p class="text-center mt-4">
        Don't have an account?
        <router-link
          to="/signup"
          class="text-blue-600 hover:underline font-semibold"
        >
          Sign Up
        </router-link>
      </p>
    </div>
  </div>
</template>
