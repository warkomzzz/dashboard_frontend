<script lang="ts" setup>
import {
  IconArrowBack,
  IconDeviceMobile,
  IconMail,
  IconMapPinFilled,
  IconUserCircle,
} from '@tabler/icons-vue'
import CardContainer from '@/components/shared/CardContainer.vue'
import BaseButton from '@/components/shared/BaseButton.vue'
import InputComponent from '@/components/shared/InputComponent.vue'
import SelectComponent from '~~/components/shared/SelectComponent.vue'

definePageMeta({
  middleware: ['authentication'],
})

const ruleForm = reactive({
  name: '',
  email: '',
  subject: '',
  topic: '',
  message: '',
})

const { $toast } = useNuxtApp()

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

async function submitForm() {
  try {
    if (!ruleForm.name)
      throw new Error('Debe ingresar un nombre')
    if (!ruleForm.email)
      throw new Error('Debe ingresar un correo electrónico')
    if (!ruleForm.email.includes('@') || !ruleForm.email.includes('.') || ruleForm.email.length < 5)
      throw new Error('Debe ingresar un correo electrónico válido')
    if (!ruleForm.subject)
      throw new Error('Debe ingresar un asunto')
    if (!ruleForm.topic)
      throw new Error('Debe seleccionar un asunto')
    if (!ruleForm.message)
      throw new Error('Debe ingresar un mensaje')

    await sendMessage(ruleForm)
    $toast({
      text: '✔️ Mensaje enviado correctamente',
      gravity: 'top',
      position: 'center',
      close: true,
      duration: 3000,
      style: {
        color: '#fff',
        borderRadius: '10px',
        background: 'linear-gradient(to right, #00b09b, #96c93d)',
      },
    })
    resetForm()
  }
  catch (error: any) {
    $toast({
      text: `⚠️ ${error.message}`,
      duration: 3000,
      gravity: 'top',
      position: 'center',
      close: true,
      style: {
        color: '#fff',
        borderRadius: '10px',
        background: 'linear-gradient(to right, #ff5f6d, #ffc371',
      },
    })
  }
}

function resetForm() {
  ruleForm.name = ''
  ruleForm.email = ''
  ruleForm.subject = ''
  ruleForm.topic = ''
  ruleForm.message = ''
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
              id="name"
              v-model="ruleForm.name"
              placeholder="Ingrese su nombre"
              :required="true"
              type="text"
              label="Nombre"
              form-type="input"
              @update:model-value="(value) => (ruleForm.name = value)"
            />
            <InputComponent
              id="email"
              v-model="ruleForm.email"
              placeholder="Ingrese su correo electrónico"
              type="email"
              label="Correo electrónico"
              :required="true"
              form-type="input"
            />
            <SelectComponent
              id="topic"
              v-model="ruleForm.topic"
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
              label="Asunto"
              prop="value"
              name="label"
              placeholder="Seleccione un asunto"
              @update:model-value="(value) => (ruleForm.topic = value)"
            />
            <InputComponent
              id="subject"
              v-model="ruleForm.subject"
              placeholder="Ingrese el motivo de su solicitud"
              type="text"
              label="Asunto"
              :required="true"
              form-type="input"
            />
            <InputComponent
              id="message"
              v-model="ruleForm.message"
              form-type="textarea"
              placeholder="Ingrese su mensaje"
              label="Mensaje"
              :required="true"
              type="text"
            />
            <div class="flex gap-1 justify-center w-full">
              <BaseButton class="py-2 px-6" color="blue" @click="submitForm">
                <template #name>
                  Enviar
                </template>
              </BaseButton>
              <BaseButton
                class="py-2 px-6"
                color="gray"
                @click="resetForm()"
              >
                <template #name>
                  Reiniciar
                </template>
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
                <h4 class="font-bold text-center text-primary dark:text-whiteContent">
                  {{ item.title }}
                </h4>
                <p class="text-sm text-center dark:text-whiteContent/80 text-primary/80">
                  {{ item.content }}
                </p>
              </main>
            </section>
          </div>
        </div>
      </template>
    </CardContainer>
    <div />
  </div>
</template>
