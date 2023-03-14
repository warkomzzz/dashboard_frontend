<template>
  <div>
    <h1>Home</h1>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
router.push('/dashboard')

</script>
