<template>
  <div class="w-full flex justify-center">
    <Card class="w-4/5" title="Registrar Usuario">
      <template #main>
        <form
          class="flex flex-col gap-5 items-center"
          action=""
          @submit.prevent
        >
          <div class="flex gap-5 flex-wrap justify-center items-center">
            <BaseInput
              id="name"
              v-model="name"
              label="Nombre"
              placeholder="Ingrese el nombre de usuario"
              class="w-2/5 min-w-[140px]"
            />
            <BaseInput
              id="email"
              v-model="email"
              input-type="email"
              label="Email"
              placeholder="Ingrese su email"
              class="w-2/5 min-w-[140px]"
            />
            <BaseInput
              id="phone"
              v-model="phone"
              input-type="number"
              label="Telefono"
              placeholder="Ingrese un numero de telefono"
              class="w-2/5 min-w-[140px]"
            />
            <BaseInput
              id="password"
              v-model="password"
              input-type="password"
              label="Contraseña"
              placeholder="Ingrese una contraseña"
              class="w-2/5 min-w-[140px]"
            />
            <BaseSelect
              label="Compañia"
              :data="clients"
              class="w-2/5 min-w-[140px]"
              @selected="selectedClient"
            />
            <BaseSelect
              label="Planta"
              :data="plants"
              class="w-2/5 min-w-[140px]"
              @selected="selectedPlant"
            />
            <BaseSelect
              label="Rol"
              :data="rol"
              class="w-2/5 min-w-[140px]"
              @selected="selectedRol"
            />
          </div>
          <BaseButton class="max-w-md" @click="registerUser()">
            <template #name> Registrar Usuario </template>
          </BaseButton>
        </form>
      </template>
    </Card>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import { useUsersStore } from '~~/store/users'
import { useClientsStore } from '~~/store/clients'
import { useTemplateStore } from '~~/store/templates'

definePageMeta({
  title: 'Registrar Usuario',
  description: 'Registrar Usuario page',
  middleware: ['authentication']
})
const router = useRouter()
const rol = [
  { name: 'Seleccione un rol', id: 0 },
  { name: 'Administrador', value: 'admin' },
  { name: 'Usuario', value: 'user' }
]
const clients = ref([
  { name: 'Seleccione un cliente', id: 0 },
  ...useClientsStore().clients
])
const phone = ref('')
const plants = ref([{ name: 'Seleccione una planta', id: 0 }])
const name = ref('')
const email = ref('')
const password = ref('')
const clientId = ref('')
const plantId = ref('')
const clientName = ref('')
const rolValue = ref('')

const selectedClient = (item) => {
  plants.value = item.plants
  clientId.value = item._id
  clientName.value = item.name
}
const selectedPlant = (item) => {
  plantId.value = item.id
}
const selectedRol = (item) => {
  rolValue.value = item.value
}
const templates = useTemplateStore().templates

const registerUser = () => {
  console.log(templates)
  const data = {
    name: name.value,
    email: email.value,
    password: password.value,
    clientId: clientId.value,
    plantId: plantId.value,
    role: rolValue.value,
    cellphone: phone.value,
    clientName: clientName.value
  }
  useUsersStore()
    .registerUser(data)
    .then(() => {
      Swal.fire({
        title: 'Usuario registrado',
        text: 'El usuario se ha registrado correctamente',
        icon: 'success',
        showConfirmButton: false,
        timer: 2000
      }).then(() => {
        router.push({ path: '/users' })
      })
    })
    .catch(() => {
      Swal.fire({
        title: 'Error al registrar usuario',
        text: 'Ha ocurrido un error al registrar el usuario',
        icon: 'error',
        confirmButtonText: 'Aceptar'
      })
    })
}
</script>
