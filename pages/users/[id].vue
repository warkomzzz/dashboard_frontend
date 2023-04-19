<template>
  <div class="flex justify-center">
    <Card class="w-4/5" title="Registrar Usuario">
      <template #main>
        <form
          class="flex flex-col gap-5 items-center"
          action=""
          @submit.prevent
        >
          <div class="w-full flex gap-5 flex-wrap justify-center items-center">
            <div class="w-2/5 min-w-[140px]">
              <BaseInput
                id="name"
                v-model="name"
                label="Nombre"
                placeholder="Ingrese el nombre de usuario"
              />
            </div>
            <div class="w-2/5 min-w-[140px]">
              <BaseInput
                id="email"
                v-model="email"
                input-type="email"
                label="Email"
                placeholder="Ingrese su email"
              />
            </div>
            <div class="w-2/5 min-w-[140px]">
              <BaseInput
                id="phone"
                v-model="phone"
                input-type="number"
                label="Telefono"
                placeholder="Ingrese un numero de telefono"
              />
            </div>
            <div class="w-2/5 min-w-[140px]">
              <BaseInput
                id="password"
                v-model="password"
                input-type="password"
                label="Contraseña"
                placeholder="Ingrese una contraseña"
              />
            </div>
            <el-select
              v-model="clientId"
              class="w-2/5 min-w-[140px]"
              placeholder="Seleccione Planta"
              @change="handleClientChange"
            >
              <el-option
                v-for="item in clientStore.clients"
                :key="item._id"
                :label="item.name"
                :value="item._id"
              />
            </el-select>
            <el-select
              v-model="plantId"
              class="w-2/5 min-w-[140px]"
              placeholder="Seleccione Planta"
            >
              <el-option
                v-for="item in plants"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
            <el-select
              v-model="rolValue"
              class="w-2/5 min-w-[140px]"
              placeholder="Seleccione Planta"
            >
              <el-option
                v-for="item in ROL"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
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
const ROL = [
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
const client = ref(clientStore.getClientById(user.clientId))
const plants = ref(client.value.plants)

const handleClientChange = () => {
  client.value = clientStore.getClientById(clientId.value)
  plants.value = client.value.plants
  plantId.value = null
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
