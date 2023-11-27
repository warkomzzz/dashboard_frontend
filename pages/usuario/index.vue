<script setup lang="ts">
import { IconArrowBack } from '@tabler/icons-vue'
import CardContainer from '@/components/shared/CardContainer.vue'
import { useAuth } from '@/composables/useAuth'
import BaseButton from '@/components/shared/BaseButton.vue'
import InputComponent from '@/components/shared/InputComponent.vue'
import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

definePageMeta({
  middleware: ['authentication'],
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

const submitForm = () => {
      editUser({
        name: name.value,
        username: username.value,
        cellphone: cellphone.value,
        password: password.value.length === 0 ? undefined : password.value,
      })
        .then(() => {
          Toastify({
            text: 'Datos actualizados exitosamente',
            duration: 3000,
            gravity: 'top',
            position: 'right',
            style: {
              background: 'linear-gradient(to right, #00b09b, #96c93d)',
            },
            stopOnFocus: true,
          }).showToast();
          window.location.href = '/';
        })
        .catch(() => {
          Toastify({
            text: 'Error al actualizar los datos',
            duration: 3000,
            gravity: 'top',
            position: 'right',
            style: {
              background: 'linear-gradient(to right, #ff5f6d, #ffc371)',
            },
            stopOnFocus: true,
          }).showToast();
        });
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
    <CardContainer
      class="w-[80%] my-4"
      title="Editar Información"
    >
      <template #main>
        <el-form
          ref="ruleFormRef"
          :model="{ name, username, cellphone, password }"
          :rules="rules"
          label-width="120px"
          label-position="top"
          class="grid grid-cols-none grid-flow-row lg:grid-cols-2 gap-4"
          status-icon
        >
            <InputComponent
              id="name"
              v-model="name"
              label="Nombre"
              placeholder="Ingrese el nombre de usuario"
              :required="true"
              form-type="input"
              type="text"
            />
            <InputComponent
              id="username"
              v-model="username"
              input-type="username"
              label="Nombre de Usuario"
              placeholder="Ingrese su nombre de usuario"
              :required="true"
              form-type="input"
              type="text"
            />

            <InputComponent
              id="cellphone"
              v-model="cellphone"
              type="number"
              label="Telefono"
              placeholder="Ingrese un numero de telefono"
              :required="false"
              form-type="input"

            />
            <InputComponent
              id="password"
              v-model="password"
              type="password"
              label="Contraseña"
              placeholder="Ingrese una contraseña"
              :required="false"
              form-type="input"

            />
        </el-form>

        <BaseButton
          class="max-w-md mx-auto mt-6"
          @click="submitForm()"
        >
          <template #name> Editar Usuario </template>
        </BaseButton>
      </template>
    </CardContainer>
    <div></div>
  </div>
</template>
