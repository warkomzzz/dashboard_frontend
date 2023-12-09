<script setup lang="ts">
import type { TaskForm } from '@/interfaces/task'
import FormTaskComponent from '~~/components/management/FormTaskComponent.vue';
definePageMeta({
  middleware: ['authentication', 'erp'],
  layout: 'layout-manage',
})

const form = ref<TaskForm>({
  name: '',
  workOrderId: '',
  assetId: '',
  description: '',
  userId: '',
  status: '',
  priority: '',
  type: '',
  observation: '',
})



</script>

<template>
  <FormTaskComponent :task="form" :edit="false" />
</template>
