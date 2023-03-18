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
              :index="clientIndex"
              @selected="selectedClient"
            />
            <BaseSelect
              label="Planta"
              :data="plants"
              class="w-2/5 min-w-[140px]"
              :index="plantIndex"
              @selected="selectedPlant"
            />
            <BaseSelect
              label="Rol"
              :data="rol"
              class="w-2/5 min-w-[140px]"
              :index="roleIndex"
              @selected="selectedRol"
            />
          </div>
          <BaseButton class="max-w-md" @click="editUser()">
            <template #name> Editar Usuario </template>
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
  title: 'Editar Usuario',
  description: 'Editar Usuario page',
  middleware: ['authentication']
})
const router = useRouter()
const user = useUsersStore().getUserById(router.currentRoute.value.params.id)

const clients = ref([
  { name: 'Seleccione un cliente', id: 0 },
  ...useClientsStore().clients
])
const clientIndex = clients.value.findIndex(
  (item) => item._id === user.clientId
)
const plants = ref([
  { name: 'Seleccione una planta', id: 0 },
  ...clients.value[clientIndex].plants
])
const plantIndex = plants.value.findIndex((item) => item.id === user.plantId)
const rol = [
  { name: 'Seleccione un rol', id: 0 },
  { name: 'Administrador', value: 'admin' },
  { name: 'Usuario', value: 'user' }
]
const roleIndex = rol.findIndex((item) => item.value === user.role)

onMounted(() => {
  name.value = user.name
  email.value = user.email
  phone.value = user.cellphone
  clientId.value = user.clientId
  plantId.value = user.plantId
  rolValue.value = user.role
})
const phone = ref('')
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

const editUser = () => {
  useUsersStore()
    .updateUser(router.currentRoute.value.params.id, {
      name: name.value,
      email: email.value,
      cellphone: phone.value,
      password: password.value,
      clientId: clientId.value,
      plantId: plantId.value,
      role: rolValue.value
    })
    .then(() => {
      Swal.fire({
        title: 'Usuario editado',
        text: 'El usuario se edito correctamente',
        icon: 'success',
        showConfirmButton: false,
        timer: 1500
      }).then(() => {
        router.push('/users')
      })
    })
    .catch((err) => {
      Swal.fire({
        title: 'Error al editar usuario',
        text: err,
        icon: 'error',
        showConfirmButton: false,
        timer: 1500
      })
    })
}
</script>
