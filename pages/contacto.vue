<script lang="ts" setup>
import type { FormError } from '@nuxt/ui/dist/runtime/types'
import type { ContactForm } from '@/interfaces/auth'

definePageMeta({
  middleware: ['auth'],
})

const stateContactForm = reactive<ContactForm>({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const toast = useToast()

const dataContact = [
  {
    icon: 'i-heroicons-solid-map-pin',
    title: 'Dirección',
    content: 'Republica 249, Puerto Montt',
  },
  {
    icon: 'i-heroicons-solid-mail',
    title: 'Email',
    content: 'proyectos@ingelsa-chile.cl',
  },
  {
    icon: 'i-heroicons-solid-device-mobile',
    title: 'Telefono',
    content: '+56 9 52510554',
  },
  {
    icon: 'i-heroicons-solid-user-circle',
    title: 'Contacto',
    content: 'Gustavo Cavieres Carrillo',
  },
]

function validate(state: ContactForm): FormError[] {
  const errors: FormError[] = []
  if (!state.name)
    errors.push({ path: 'name', message: 'Debe ingresar un nombre' })
  if (!state.email)
    errors.push({ path: 'email', message: 'Debe ingresar un correo electrónico' })
  if (!state.subject)
    errors.push({ path: 'subject', message: 'Debe ingresar un asunto' })
  if (!state.message)
    errors.push({ path: 'message', message: 'Debe ingresar un mensaje' })
  return errors
}

async function submitForm() {
  try {
    await sendMessage(stateContactForm)
    toast.add({
      title: 'Éxito',
      description: 'El mensaje se envió correctamente',
      timeout: 5000,
      color: 'green',
      icon: 'heroicons-solid:check',
    })
    resetForm()
  }
  catch (error: any) {
    toast.add({
      title: 'Error',
      description: 'Ocurrió un error al enviar el mensaje',
      timeout: 5000,
      color: 'red',
      icon: 'heroicons-solid:exclamation',
    })
  }
}

function resetForm() {
  stateContactForm.name = ''
  stateContactForm.email = ''
  stateContactForm.subject = ''
  stateContactForm.message = ''
}
</script>

<template>
  <div
    class="flex flex-col gap-10 justify-between items-center"
  >
    <UButton
      variant="solid"
      color="white"
      class="flex items-center self-start mt-2 gap-2"
      icon="i-heroicons-solid-arrow-left"
      @click="$router.back()"
    >
      Volver
    </UButton>
    <UCard
      class="w-[80%] my-4 mx-auto dark:bg-darkCard"
    >
      <template #header>
        <h2 class="text-xl font-bold text-left text-grayColor dark:text-whiteContent">
          Formulario de contacto
        </h2>
      </template>

      <div class="flex flex-col gap-3 justify-between items-center lg:flex-row">
        <UForm :state="stateContactForm" :validate="validate" class="w-full flex flex-col gap-4" @submit="submitForm">
          <UFormGroup name="name" label="Nombre" required>
            <UInput
              v-model="stateContactForm.name"
              placeholder="Ingrese su nombre"
              required
            />
          </UFormGroup>
          <UFormGroup name="email" label="Email" required>
            <UInput
              v-model="stateContactForm.email"
              placeholder="Ingrese su correo electrónico"
              required
            />
          </UFormGroup>
          <UFormGroup name="subject" label="Asunto" required>
            <UInput
              v-model="stateContactForm.subject"
              placeholder="Ingrese asunto"
              required
            />
          </UFormGroup>
          <UFormGroup name="subject" label="Asunto" required>
            <UTextarea
              v-model="stateContactForm.message"
              placeholder="Ingrese mensaje"
              required
            />
          </UFormGroup>

          <div class="flex gap-1 justify-center w-full">
            <UButton
              variant="solid"
              color="blue"
              type="submit"
            >
              Enviar
            </UButton>
            <UButton
              variant="solid"
              color="gray"
              @click="resetForm"
            >
              Limpiar
            </UButton>
          </div>
        </UForm>
        <div class="flex flex-wrap lg:flex-col justify-center gap-3">
          <section
            v-for="item in dataContact"
            :key="item.title"
            class="w-[23%] min-w-[212px] flex flex-col items-center justify-center p-3 lg:py-0 gap-2"
          >
            <header class="rounded-full p-3 pb-[0.35rem] h-min bg-cyan-700">
              <UIcon :name="item.icon" class="w-6 h-6 text-white" />
            </header>
            <main>
              <h4 class="font-bold text-center text-grayColor dark:text-whiteContent">
                {{ item.title }}
              </h4>
              <p class="text-sm text-center dark:text-whiteContent/80 text-grayColor/80">
                {{ item.content }}
              </p>
            </main>
          </section>
        </div>
      </div>
    </UCard>
    <div />
  </div>
</template>
