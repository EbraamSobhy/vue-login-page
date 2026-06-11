<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/authService'

const name = ref('')
const email = ref('')
const password = ref('')
const router = useRouter()

const signup = async () => {
  try {
    const result = await authService.signup({
      name: name.value,
      email: email.value,
      password: password.value
    })
    if (result.message === 'User created') {
      alert('Account created! Please login.')
      router.push('/')
    } else {
      alert(result.message || 'Signup failed')
    }
  } catch (error) {
    console.error('Signup error:', error)
    alert('An error occurred during signup')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-black">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 class="text-3xl font-bold text-center mb-6">Sign Up</h2>

      <form @submit.prevent="signup">
        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Full Name</label>
          <input
            v-model="name"
            type="text"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter your name"
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Email</label>
          <input
            v-model="email"
            type="email"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter your email"
          />
        </div>

        <div class="mb-6">
          <label class="block text-gray-700 mb-2">Password</label>
          <input
            v-model="password"
            type="password"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Create a password"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Sign Up
        </button>
      </form>

      <p class="text-center mt-4">
        Already have an account?
        <router-link
          to="/"
          class="text-green-600 hover:underline font-semibold"
        >
          Login
        </router-link>
      </p>
    </div>
  </div>
</template>
