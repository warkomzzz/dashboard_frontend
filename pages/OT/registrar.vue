<script setup lang="ts">
import FormOTComponent from '~~/components/management/FormOTComponent.vue';

definePageMeta({
  middleware: ['authentication', 'erp'],
  layout: 'layout-manage',
})

interface OTForm {
  value: any
  orderNumber: string
  description: string
  assignedTo: string
  assignedBy: string
  status: string
  priority: string
  tasks?: [
    {
      _id: string
      name: string
      description: string
      status: string
      duration: string
    },
  ]
}

const form = ref<OTForm>({
  orderNumber: '',
  description: '',
  assignedTo: '',
  assignedBy: '',
  status: '',
  priority: '',
  value: undefined,
})

</script>

<template>
  <FormOTComponent :workOrder="form" :edit="false" />
</template>
