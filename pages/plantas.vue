<script setup lang="ts">
definePageMeta({
  middleware: ['auth', 'supervisor'],
})

const { token } = useAuth()
const { client } = useClient()
const isOpen = ref<boolean>(false)
const plantId = ref<string>()

async function switchPlant() {
  const response = await $fetch(
    `${config.BASE_URL_API}/users/supervisor/switch-plant`,
    {
      method: 'PATCH',
      headers: {
        Authorization: token.value!,
      },
      body: {
        plantId: plantId.value,
      },
    },
  )

  if (response)
    window.location.href = '/'
}
</script>

<template>
  <div>
    <UModal v-model="isOpen">
      <UCard class="dark:bg-darkCard">
        <div class="items-center">
          <div class="flex mb-2 gap-2 items-center">
            <UIcon name="i-fluent-chat-warning-16-filled" class="text-orange-500 w-8 h-8" />
            <h4 class="text-xl font-bold dark:text-whiteContent text-grayColor">
              Acceder a planta
            </h4>
          </div>
          <p class="text-left">
            ¿Estás seguro de acceder a otra planta?
          </p>
        </div>

        <template #footer>
          <div class="flex items-center justify-end gap-2">
            <UButton color="blue" variant="solid" @click="switchPlant()">
              Acceder
            </UButton>
            <UButton color="white" variant="solid" @click="isOpen = false">
              Cancelar
            </UButton>
          </div>
        </template>
      </UCard>
    </UModal>
    <UButton
      variant="solid"
      color="white"
      class="flex items-center self-start mt-2 gap-2"
      icon="i-heroicons-solid-arrow-left"
      @click="$router.back()"
    >
      Volver
    </UButton>
    <UCard class="max-w-7xl mx-auto my-10 dark:bg-darkCard">
      <template #header>
        <h2 class="text-2xl font-bold dark:text-whiteContent text-grayColor">
          Plantas
        </h2>
      </template>
      <section class="flex flex-col gap-2">
        <UButton
          v-for="(plant, index) in client?.plants"
          :key="index" class="justify-between items-center" color="white"
          trailing-icon="i-heroicons-arrow-right-20-solid"
          @click="plantId = plant.id; isOpen = true"
        >
          <div class="flex items-center">
            <UIcon name="i-fluent-building-factory-16-filled" />

            <span class="ml-2">
              {{ plant.name }}
            </span>
          </div>
        </UButton>
      </section>
    </UCard>
  </div>
</template>
