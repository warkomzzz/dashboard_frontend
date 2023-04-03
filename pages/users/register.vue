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
              :options="clientStore.clients"
              class="w-2/5 min-w-[140px]"
              label-field="name"
              value-field="name"
              placeholder="Seleccione una compañia"
              @update:value="handleClient"
            />
            <BaseSelect
              label="Planta"
              :options="plants"
              class="w-2/5 min-w-[140px]"
              label-field="name"
              value-field="name"
              placeholder="Seleccione una planta"
              @update:value="handlePlants"
            />
            <BaseSelect
              v-model:value="rolValue"
              :options="rol"
              class="w-2/5 min-w-[140px]"
              label-field="name"
              placeholder="Seleccione un rol"
            />
          </div>
          <BaseButton class="max-w-md py-2 px-3" @click="registerUser()">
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

definePageMeta({
  title: 'Registrar Usuario',
  description: 'Registrar Usuario page',
  middleware: ['authentication']
})
const router = useRouter()
const clientStore = useClientsStore()
const userState = useUsersStore()
const rol = [
  { name: 'Administrador', value: 'admin' },
  { name: 'Usuario', value: 'user' }
]
const phone = ref('')
const plants = ref([])
const name = ref('')
const email = ref('')
const password = ref('')
const clientId = ref('')
const plantId = ref([null])
const clientName = ref('')
const rolValue = ref(null)

const handleClient = (value, option) => {
  plants.value = option.plants
  clientId.value = option._id
  clientName.value = option.name
}
const handlePlants = (value, option) => {
  plantId.value = option.id
}

const registerUser = async () => {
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
  try {
    await userState.registerUser(data)
    Swal.fire({
      title: 'Usuario registrado',
      text: 'El usuario se ha registrado correctamente',
      icon: 'success',
      showConfirmButton: false,
      timer: 2000
    }).then(() => {
      router.push({ path: '/users' })
    })
  } catch (error) {
    Swal.fire({
      title: 'Error al registrar usuario',
      text: 'Ha ocurrido un error al registrar el usuario',
      icon: 'error',
      confirmButtonText: 'Aceptar'
    })
  }
}
</script>
