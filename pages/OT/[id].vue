<script setup lang="ts">
import { useRouter } from 'vue-router';
const route = useRouter();

</script>

<template>
  <h1>
    {{ route.currentRoute.value.params.id }}
  </h1>
</template>
