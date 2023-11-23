<script setup lang="ts">
import { IconArrowBack } from '@tabler/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import CardContainer from '@/components/shared/CardContainer.vue'
import { useAuth } from '@/composables/useAuth'
import BaseButton from '@/components/shared/BaseButton.vue'
import InputComponent from '@/components/shared/InputComponent.vue'

definePageMeta({
  middleware: ['authentication'],
})

useHead({
  title: 'Editar Usuario',
  meta: [
    {
      name: 'description',
      content:
        'En esta seccion podrá editar la informacion personal de su cuenta de usuario',
    },
    { name: 'keywords', content: 'Editar Usuario, IoT, ingelsa chile' },
  ],
})

const { user, editUser } = useAuth()

const form = ref({
  name: '',
  username: '',
  cellphone: 0,
})

watch(
  () => user.value,
  () => {
    form.value.name = user.value.userData.name
    form.value.username = user.value?.userData.username
    form.value.cellphone = user.value?.userData.cellphone
  },
  {
    immediate: true,
  },
)

watch(
  () => form.value?.password,
  (value) => {
    form.value.password = value.trim() === '' ? null : value
  },
)

const updateInformation = async () => {
  try {
    await editUser(form.value)

    ElNotification({
      title: 'Datos actualizados',
      message: 'Los datos fuerón actualizados exitosamente',
      type: 'success',
    })
    window.location.href = '/'
  } catch (error) {
    console.log(error)
    ElNotification({
      title: 'Error',
      message: 'Error al actualizar los datos de usuarios',
      type: 'error',
    })
  }
}
</script>

<template>
  <div
    class="h-auto min-h-[calc(100vh-140px)] flex flex-col justify-between items-center"
  >
    <BaseButton
      class="ml-4 py-1 px-3 flex items-center w-fit my-4 self-start"
      @click="$router.back()"
    >
      <template #name>
        <IconArrowBack class="w-6 h-6" />
        <span class="ml-2">Volver</span>
      </template>
    </BaseButton>
    <CardContainer class="w-[80%]" title="Editar Información">
      <template #main>
        <div
          class="grid grid-cols-none grid-flow-row lg:grid-cols-2 my-4 gap-4 items-center"
        >
          <InputComponent
            id="name"
            v-model="form.name"
            label="Nombre"
            placeholder="Ingrese el nombre de usuario"
            form-type="input"
            required
            type="text"
          />

          <InputComponent
            id="username"
            v-model="form.username"
            label="Nombre de Usuario"
            placeholder="Ingrese su nombre de usuario"
            required
            type="text"
            form-type="input"
          />

          <InputComponent
            id="cellphone"
            v-model="form.cellphone"
            type="number"
            label="Telefono"
            placeholder="Ingrese un numero de telefono"
            form-type="input"
            :required="false"
          />

          <InputComponent
            id="password"
            v-model="form.password"
            label="Contraseña"
            placeholder="Ingrese una contraseña"
            form-type="input"
            :required="false"
            type="password"
          />
        </div>

        <BaseButton
          class="max-w-md mx-auto"
          @click="updateInformation()"
        >
          <template #name> Editar Usuario </template>
        </BaseButton>
      </template>
    </CardContainer>
    <div></div>
  </div>
</template>
