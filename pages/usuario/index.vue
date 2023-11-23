<script setup lang="ts">
import { IconArrowBack } from '@tabler/icons-vue';
import type { FormInstance, FormRules } from 'element-plus';
import CardContainer from '@/components/shared/CardContainer.vue';
import { useAuth } from '@/composables/useAuth';
import BaseButton from '@/components/shared/BaseButton.vue';
import InputComponent from '@/components/shared/InputComponent.vue';

definePageMeta({
  middleware: ['authentication'],
});


const { user, editUser } = useAuth();

const cellphone = ref<number>(user.value.userData!.cellphone);
const name = ref<string>(user.value.userData!.name);
const username = ref<string>(user.value.userData!.username);
const password = ref<string>('');

watch(
  () => password.value,
  (value) => {
    password.value = value.trim();
  },
);

const submitForm = () => {
      editUser({
        name: name.value,
        username: username.value,
        cellphone: cellphone.value,
        password: password.value.length === 0 ? undefined : password.value,
      })
        .then(() => {
          ElNotification({
            title: 'Datos actualizados',
            message: 'Los datos fuerón actualizados exitosamente',
            type: 'success',
          });
          window.location.href = '/';
        })
        .catch(() => {
          ElNotification({
            title: 'Error',
            message: 'Error al actualizar los datos de usuarios',
            type: 'error',
          });
        });
    }



</script>

<template>
  <div
    class="h-auto min-h-[calc(100vh-154px)] relative flex flex-col justify-center items-center"
  >
    <BaseButton
      class="ml-4 py-1 px-3 flex items-center w-fit my-4 sm:absolute sm:top-3 sm:left-3 self-start"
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
  </div>
</template>
