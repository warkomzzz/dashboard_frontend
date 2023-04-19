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
                class="w-2/5 min-w-[140px]"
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
              placeholder="Seleccione Rol"
            >
              <el-option
                v-for="item in ROL"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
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
const ROL = [
  { name: 'Administrador', value: 'admin' },
  { name: 'Usuario', value: 'user' }
]
const phone = ref('')
const plants = ref([])
const name = ref('')
const email = ref('')
const password = ref('')
const clientId = ref('')
const plantId = ref(null)
const clientName = ref('')
const rolValue = ref(null)

const handleClientChange = () => {
  const client = clientStore.getClientById(clientId.value)
  plants.value = client.plants
  plantId.value = null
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
