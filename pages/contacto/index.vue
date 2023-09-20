<script lang="ts" setup>
import {
  IconMapPinFilled,
  IconUserCircle,
  IconDeviceMobile,
  IconMail,
  IconArrowBack,
} from '@tabler/icons-vue';
import { ref, reactive } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import Swal from 'sweetalert2';
import { sendMessage } from '@/utils/functions';
import CardContainer from '@/components/shared/CardContainer.vue';
import BaseButton from '@/components/shared/BaseButton.vue';

definePageMeta({
  middleware: ['authentication'],
});

useHead({
  title: 'Contacto',
  meta: [
    {
      name: 'description',
      content:
        'Pagina de contacto, para realizar reclamos, consultas o para contratacion de nuestros servicios',
    },
    { name: 'keywords', content: 'Contacto, electrónica, IoT, ingelsa chile' },
  ],
});

const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive({
  name: '',
  email: '',
  business: '',
  topic: '',
  message: '',
});

const rules = reactive<FormRules>({
  name: [
    {
      required: true,
      message: 'Por favor, ingrese un nombre',
      trigger: 'blur',
    },
    {
      min: 3,
      max: 10,
      message: 'La longitud del nombre debe ser entre 3 a 10 caracteres',
      trigger: 'blur',
    },
  ],
  email: [
    {
      required: true,
      message: 'Por favor, ingrese un correo electrónico',
      trigger: 'blur',
    },
    {
      type: 'email',
      message: 'Por favor, ingrese un correo electrónico válido',
      trigger: ['blur', 'change'],
    },
  ],
  topic: [
    {
      required: true,
      message: 'Por favor, seleccione un asunto',
      trigger: 'change',
    },
  ],
  business: [
    {
      required: true,
      message: 'Por favor, ingrese un asunto',
      trigger: 'change',
    },
  ],
  message: [
    {
      required: true,
      message: 'Por favor, ingrese su mensaje',
      trigger: 'blur',
    },
  ],
});

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      sendMessage(ruleForm)
        .then(() => {
          resetForm(formEl);
          Swal.fire({
            title: 'Mensaje enviado',
            text: 'Su mensaje ha sido enviado con éxito, nos pondremos en contacto con usted lo antes posible.',
            icon: 'success',
            confirmButtonText: 'Aceptar',
          });
        })
        .catch(() => {
          Swal.fire({
            title: 'Error',
            text: 'Ha ocurrido un error al enviar su mensaje, por favor intente nuevamente.',
            icon: 'error',
            confirmButtonText: 'Aceptar',
          });
          window.location.reload();
        });
    } else {
      console.log('error submit!', fields);
    }
  });
};

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};
</script>

<template>
  <div
    class="h-auto min-h-[calc(100vh-154px)] flex flex-col justify-center relative"
  >
    <BaseButton
      class="ml-4 py-1 px-3 flex items-center w-fit my-4 lg:my-0 static lg:absolute top-3"
      color="blue"
      @click="$router.back()"
    >
      <template #name>
        <IconArrowBack class="w-6 h-6" />
        <span class="ml-2">Volver</span>
      </template>
    </BaseButton>
    <CardContainer title="Formulario de contacto" class="w-[80%] my-4 mx-auto">
      <template #main>
        <div class="flex flex-col justify-between lg:flex-row">
          <el-form
            ref="ruleFormRef"
            :model="ruleForm"
            :rules="rules"
            label-width="120px"
            label-position="top"
            class="demo-ruleForm lg:w-[75%]"
            status-icon
          >
            <el-form-item label="Tu Nombre" prop="name">
              <el-input
                v-model="ruleForm.name"
                placeholder="Ingrese su nombre"
              />
            </el-form-item>
            <el-form-item label="Tu Email" prop="email">
              <el-input
                v-model="ruleForm.email"
                placeholder="Ingrese su correo electrónico"
              />
            </el-form-item>
            <el-form-item label="Tema" prop="topic">
              <el-select
                v-model="ruleForm.topic"
                placeholder="¿De que se trata su solicitud?"
                class="w-full"
              >
                <el-option
                  label="¿Problemas con la plataforma?"
                  value="issue"
                />
                <el-option
                  label="¿Sugerencias que nos desea proporcionar?"
                  value="suggestion"
                />
                <el-option
                  label="¿Otro tipo de asunto o consulta"
                  value="other"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="Asunto" prop="business">
              <el-input
                v-model="ruleForm.business"
                placeholder="Ingrese el motivo de su solicitud"
              />
            </el-form-item>
            <el-form-item label="Mensaje" prop="message">
              <el-input v-model="ruleForm.message" type="textarea" />
            </el-form-item>
            <el-form-item>
              <div class="flex gap-1 justify-center w-full">
                <BaseButton
                  class="py-2 px-6"
                  color="blue"
                  @click="submitForm(ruleFormRef)"
                >
                  <template #name>Enviar</template>
                </BaseButton>
                <BaseButton
                  class="py-2 px-6"
                  color="gray"
                  @click="resetForm(ruleFormRef)"
                >
                  <template #name>Reiniciar</template>
                </BaseButton>
              </div>
            </el-form-item>
          </el-form>
          <div class="flex flex-wrap lg:flex-col justify-center gap-3">
            <section
              class="w-[23%] min-w-[212px] flex flex-col items-center justify-center p-3 lg:py-0 gap-2"
            >
              <header class="rounded-full p-5 bg-cyan-700 w-fit">
                <IconMapPinFilled class="w-6 h-6" color="#FFF" />
              </header>
              <main>
                <h4 class="font-bold text-center">Dirección</h4>
                <p class="text-sm text-center text-gray-500">
                  Republica 249, Puerto Montt
                </p>
              </main>
            </section>
            <section
              class="w-[23%] min-w-[210px] flex flex-col items-center justify-center p-3 lg:py-0 gap-2"
            >
              <header class="rounded-full p-5 bg-cyan-700 w-fit">
                <IconMail class="w-6 h-6" color="#FFF" />
              </header>
              <main>
                <h4 class="font-bold text-center">Email</h4>
                <p class="text-sm text-center text-gray-500">
                  proyectos@ingelsa-chile.cl
                </p>
              </main>
            </section>
            <section
              class="w-[23%] min-w-[210px] flex flex-col items-center justify-center p-3 lg:py-0 gap-2"
            >
              <header class="rounded-full p-5 bg-cyan-700 w-fit">
                <IconDeviceMobile class="w-6 h-6" color="#FFF" />
              </header>
              <main>
                <h4 class="font-bold text-center">Telefono</h4>
                <p class="text-sm text-center text-gray-500">+56 9 52510554</p>
              </main>
            </section>
            <section
              class="w-[23%] min-w-[210px] flex flex-col items-center justify-center p-3 lg:py-0 gap-2"
            >
              <header class="rounded-full p-5 bg-cyan-700 w-fit">
                <IconUserCircle class="w-6 h-6" color="#FFF" />
              </header>
              <main>
                <h4 class="font-bold text-center">Contacto</h4>
                <p class="text-sm text-center text-gray-500">
                  Gustavo Cavieres Carrillo
                </p>
              </main>
            </section>
          </div>
        </div>
      </template>
    </CardContainer>
  </div>
</template>
