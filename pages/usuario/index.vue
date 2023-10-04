<script setup lang="ts">
import { IconArrowBack } from '@tabler/icons-vue';
import Swal from 'sweetalert2';
import type { FormInstance, FormRules } from 'element-plus';
import CardContainer from '@/components/shared/CardContainer.vue';
import { useAuth } from '@/composables/useAuth';
import BaseButton from '@/components/shared/BaseButton.vue';

definePageMeta({
  middleware: ['authentication'],
});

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

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid) => {
    if (valid) {
      editUser({
        name: name.value,
        username: username.value,
        cellphone: cellphone.value,
        password: password.value.length === 0 ? undefined : password.value,
      })
        .then(() => {
          Swal.fire({
            title: 'Usuario editado',
            text: 'El usuario se edito correctamente',
            icon: 'success',
            confirmButtonText: 'Aceptar',
          }).then((result) => {
            if (result.isConfirmed) {
              window.location.href = '/';
            }
          });
        })
        .catch(() => {
          Swal.fire({
            title: 'Error',
            text: 'Ocurrio un error al editar el usuario',
            icon: 'error',
            confirmButtonText: 'Aceptar',
          });
        });
    } else {
      Swal.fire({
        title: 'Error',
        text: 'Ocurrio un error al editar el usuario',
        icon: 'error',
        confirmButtonText: 'Aceptar',
      });
    }
  });
};

const ruleFormRef = ref<FormInstance>();

const rules = reactive<FormRules>({
  name: [
    {
      required: true,
      message: 'Por favor, ingrese un nombre',
      trigger: 'blur',
    },
    {
      min: 3,
      max: 50,
      message: 'La longitud del nombre debe ser entre 3 a 10 caracteres',
      trigger: 'blur',
    },
  ],
  username: [
    {
      required: true,
      message: 'Por favor, ingrese un nombre de usuario',
      trigger: 'blur',
    },
    {
      min: 3,
      max: 10,
      message: 'La longitud del nombre debe ser entre 3 a 10 caracteres',
      trigger: 'blur',
    },
  ],
  cellphone: [
    {
      required: false,
      message: 'Por favor, ingrese un numero de telefono',
      trigger: 'blur',
    },
  ],
  password: [
    {
      min: 6,
      max: 20,
      message: 'La longitud de la contraseña debe ser entre 6 a 20 caracteres',
      trigger: 'blur',
    },
  ],
});
</script>

<template>
  <div
    class="h-auto min-h-[calc(100vh-154px)] relative flex flex-col justify-center items-center"
  >
    <BaseButton
      class="ml-4 py-1 px-3 flex items-center w-fit my-4 sm:absolute sm:top-3 sm:left-3 self-start"
      color="blue"
      @click="$router.back()"
    >
      <template #name>
        <IconArrowBack class="w-6 h-6" />
        <span class="ml-2">Volver</span>
      </template>
    </BaseButton>
    <CardContainer
      class="w-[80%] my-4 flex flex-col items-center"
      title="Editar Información"
    >
      <template #main>
        <el-form
          ref="ruleFormRef"
          :model="{ name, username, cellphone, password }"
          :rules="rules"
          label-width="120px"
          label-position="top"
          class="demo-ruleForm w-full flex gap-5 flex-wrap justify-center items-center"
          status-icon
        >
          <el-form-item label="Nombre" prop="name" class="md:w-[48%]">
            <el-input
              id="name"
              v-model="name"
              label="Nombre"
              placeholder="Ingrese el nombre de usuario"
            />
          </el-form-item>
          <el-form-item
            label="Nombre de usuario"
            prop="username"
            class="md:w-[48%]"
          >
            <el-input
              id="username"
              v-model="username"
              input-type="username"
              label="Nombre de Usuario"
              placeholder="Ingrese su nombre de usuario"
            />
          </el-form-item>
          <el-form-item label="Celular" prop="cellphone" class="md:w-[48%]">
            <el-input
              id="cellphone"
              v-model="cellphone"
              type="number"
              label="Telefono"
              placeholder="Ingrese un numero de telefono"
            />
          </el-form-item>
          <el-form-item label="Contraseña" prop="password" class="md:w-[48%]">
            <el-input
              id="password"
              v-model="password"
              input-type="password"
              label="Contraseña"
              placeholder="Ingrese una contraseña"
              show-password
            />
          </el-form-item>
        </el-form>
        <BaseButton
          class="max-w-md py-2 px-3 mt-6"
          @click="submitForm(ruleFormRef)"
        >
          <template #name> Editar Usuario </template>
        </BaseButton>
      </template>
    </CardContainer>
  </div>
</template>
