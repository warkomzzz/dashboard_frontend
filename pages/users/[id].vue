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
              placeholder="Seleccione la empresa"
              label-field="name"
              value-field="name"
              :default-value="client.name"
              @update:value="loadPlants"
            />
            <BaseSelect
              :options="plants"
              placeholder="Seleccione la planta"
              class="w-2/5 min-w-[140px]"
              label-field="name"
              value-field="name"
              :default-value="plant.name"
              @update:value="handlePlants"
            />
            <BaseSelect
              v-model:value="rolValue"
              :options="rol"
              class="w-2/5 min-w-[140px]"
              label-field="name"
            />
          </div>
          <BaseButton class="max-w-md py-2 px-3" @click="editUser()">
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
const userState = useUsersStore()
const clientStore = useClientsStore()
const user = userState.getUserById(router.currentRoute.value.params.id)
const client = clientStore.getClientById(user.clientId)

const rol = [
  { name: 'Administrador', value: 'admin' },
  { name: 'Usuario', value: 'user' }
]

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
const clientId = ref(null)
const plantId = ref(null)
const rolValue = ref(null)
const plants = ref(client.plants)
const plant = plants.value.filter((plant) => plant.id === user.plantId)[0]

const loadPlants = (value, option) => {
  plants.value = option.plants
  clientId.value = option._id
}
const handlePlants = (value, option) => {
  plantId.value = option.id
}

const editUser = async () => {
  try {
    await userState.updateUser(router.currentRoute.value.params.id, {
      name: name.value,
      email: email.value,
      cellphone: phone.value,
      password: password.value,
      clientId: clientId.value,
      plantId: plantId.value,
      role: rolValue.value
    })

    Swal.fire({
      title: 'Usuario editado',
      text: 'El usuario se edito correctamente',
      icon: 'success',
      showConfirmButton: false,
      timer: 1500
    }).then(() => {
      router.push('/users')
    })
  } catch (error) {
    Swal.fire({
      title: 'Error al editar usuario',
      text: error,
      icon: 'error',
      showConfirmButton: false,
      timer: 1500
    })
  }
}
</script>
