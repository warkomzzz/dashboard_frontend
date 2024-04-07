<script setup lang="ts">
import Badge from './BadgeComponent.vue'
import FormTaskComponent from '~~/components/management/FormTaskComponent.vue'

interface Props {
  task: {
    id: number
    name: string
    date: string
    type: string
    assignedTo?: string
    priority?: string
    status?: string
    assetId?: {
      id: string
      name: string
    }
    workOrderId?: {
      id: string
      orderNumber: string
    }
    userId?: {
      id: string
      name: string
    }
  }
}

const props = defineProps<Props>()

const isOpen = ref<boolean>(false)

const badgeColorPriority = computed(() => {
  switch (props.task.priority) {
    case 'Crítico':
      return 'red'
    case 'Alto':
      return 'orange'
    case 'Medio':
      return 'yellow'
    case 'Bajo':
      return 'green'
    default:
      return 'gray'
  }
})

const badgeColorType = computed(() => {
  switch (props.task.type) {
    case 'Inspección':
      return 'red'
    case 'Mantenimiento':
      return 'green'
    case 'Reparación':
      return 'yellow'
    case 'Instalación':
      return 'blue'
    default:
      return 'gray'
  }
})


</script>

<template>
  <div
    class="flex flex-col p-5 max-w-md bg-white rounded-2xl shadow-sm transform cursor-move"
  >
    <div class="flex justify-between items-center pb-4">
      <p class="text-gray-700 font-semibold font-sans tracking-wide text-sm">
        {{ props.task.name }}
      </p>
        <UButton
          variant="solid"
          color="white"
          class="flex items-center gap-2"
          icon="i-heroicons-solid-pencil"
          @click="isOpen = true"
        />

    </div>
    <div class="flex mt-4 justify-between items-center">
      <div>
        <span class="text-sm text-gray-600">{{ props.task.userId?.name }}</span>
        <Badge v-if="props.task.type" :color="badgeColorType">
          {{
            props.task.type
          }}
        </Badge>
      </div>
      <div>
        <span class="text-sm text-gray-600">{{
          props.task.workOrderId?.orderNumber
        }}</span>
        <Badge v-if="props.task.priority" :color="badgeColorPriority">
          {{
            props.task.priority
          }}
        </Badge>
      </div>
    </div>
    <UModal v-model="isOpen">

        <FormTaskComponent
          :task="{
            ...props.task,
            workOrderId: props.task.workOrderId?.id as string,
            userId: props.task.userId?.id as string,
            assetId: props.task.assetId?.id as string,
          }"
          :edit="true"
          @task="isOpen = false"
        />

    </UModal>
  </div>
</template>
