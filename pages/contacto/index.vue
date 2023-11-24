<script lang="ts" setup>
import {
  IconMapPinFilled,
  IconUserCircle,
  IconDeviceMobile,
  IconMail,
  IconArrowBack,
} from '@tabler/icons-vue'
import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { sendMessage } from '@/utils/functions'
import CardContainer from '@/components/shared/CardContainer.vue'
import BaseButton from '@/components/shared/BaseButton.vue'
import InputComponent from '@/components/shared/InputComponent.vue'
import SelectComponent from '~~/components/shared/SelectComponent.vue'

definePageMeta({
  middleware: ['authentication'],
})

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
})

const ruleFormRef = ref<FormInstance>()
const ruleForm = reactive({
  name: '',
  email: '',
  subject: '',
  topic: '',
  message: '',
})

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
  subject: [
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
})

const dataContact = [
  {
    icon: IconMapPinFilled,
    title: 'Dirección',
    content: 'Republica 249, Puerto Montt',
  },
  {
    icon: IconMail,
    title: 'Email',
    content: 'proyectos@ingelsa-chile.cl',
  },
  {
    icon: IconDeviceMobile,
    title: 'Telefono',
    content: '+56 9 52510554',
  },
  {
    icon: IconUserCircle,
    title: 'Contacto',
    content: 'Gustavo Cavieres Carrillo',
  },
]

const submitForm = async () => {
  /* await sendMessage(ruleForm); */
}

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
}
</script>

<template>
  <div
    class="flex flex-col gap-10 justify-between items-center p-4"
  >
    <BaseButton class="flex items-center self-start" @click="$router.back()">
      <template #name>
        <IconArrowBack class="w-6 h-6" />
        <span class="ml-2">Volver</span>
      </template>
    </BaseButton>
    <CardContainer
      title="Formulario de contacto"
      class="w-[80%] my-4 mx-auto py-4 px-3"
    >
      <template #main>
        <div class="flex flex-col gap-3 justify-between lg:flex-row">
          <div class="w-full flex flex-col gap-4">
            <InputComponent
              placeholder="Ingrese su nombre"
              v-model="ruleForm.name"
              @update:modelValue="(value) => (ruleForm.name = value)"
              :required="true"
              type="text"
              id="name"
              label="Nombre"
              formType="input"
            />
            <InputComponent
              v-model="ruleForm.email"
              placeholder="Ingrese su correo electrónico"
              type="email"
              id="email"
              label="Correo electrónico"
              :required="true"
              formType="input"
            />
            <SelectComponent
              :options="[
                {
                  label: '¿Problemas con la plataforma?',
                  value: 'issue',
                },
                {
                  label: '¿Sugerencias que nos desea proporcionar?',
                  value: 'suggestion',
                },
                {
                  label: '¿Otro tipo de asunto o consulta?',
                  value: 'other',
                },
              ]"
              @update:modelValue="(value) => (ruleForm.topic = value)"
              v-model="ruleForm.topic"
              id="topic"
              label="Asunto"
              prop="value"
              name="label"
              placeholder="Seleccione un asunto"
            />
            <InputComponent
              v-model="ruleForm.subject"
              placeholder="Ingrese el motivo de su solicitud"
              type="text"
              id="subject"
              label="Asunto"
              :required="true"
              formType="input"
            />
            <InputComponent
              v-model="ruleForm.message"
              formType="textarea"
              id="message"
              placeholder="Ingrese su mensaje"
              label="Mensaje"
              :required="true"
              type="text"
            />
            <div class="flex gap-1 justify-center w-full">
              <BaseButton class="py-2 px-6" color="blue" @click="submitForm">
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
          </div>
          <div class="flex flex-wrap lg:flex-col justify-center gap-3">
            <section
              v-for="item in dataContact"
              :key="item.title"
              class="w-[23%] min-w-[212px] flex flex-col items-center justify-center p-3 lg:py-0 gap-2"
            >
              <header class="rounded-full p-4 bg-cyan-700 w-fit">
                <component :is="item.icon" class="w-6 h-6" color="#FFF" />
              </header>
              <main>
                <h4 class="font-bold text-center text-primary dark:text-whiteContent">{{ item.title }}</h4>
                <p class="text-sm text-center dark:text-whiteContent/80 text-primary/80">
                  {{ item.content }}
                </p>
              </main>
            </section>
          </div>
        </div>
      </template>
    </CardContainer>
    <div></div>
  </div>
</template>
