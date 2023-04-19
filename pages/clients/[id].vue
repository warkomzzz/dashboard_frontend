<template>
  <div class="w-full flex justify-center">
    <Card class="w-4/5" title="Registrar Cliente">
      <template #main>
        <form
          class="flex flex-col gap-5 items-stretch w-1/2 mx-auto"
          action=""
          @submit.prevent
        >
          <div class="flex gap-5 flex-wrap justify-center">
            <div class="2xl:w-[48%] w-full min-w-[140px]">
              <BaseInput
                id="name"
                v-model="name"
                label="Nombre"
                placeholder="Ingrese el nombre de usuario"
              />
            </div>
            <div class="2xl:w-[48%] w-full min-w-[140px]">
              <BaseInput
                id="adress"
                v-model="address"
                label="Dirección"
                placeholder="Ingrese la dirección"
              />
            </div>
            <BaseInput
              id="phone"
              v-model="phone"
              input-type="number"
              label="Telefono"
              placeholder="Ingrese un numero de telefono"
            />
          </div>
          <div class="flex flex-col w-full items-center gap-4">
            <BaseInput
              id="logo"
              v-model="logo"
              label="URL Logo"
              placeholder="Ingrese la URL del logo"
            />
            <img v-if="logo" :src="logo" alt="Logo" class="w-56" />
          </div>
          <div class="w-full flex items-end justify-center gap-3">
            <BaseInput
              id="plant"
              v-model="plantName"
              label="Plantas"
              placeholder="Ingrese las plantas de la compañia"
            />
            <BaseButton class="rounded-full p-[6px]" @click="addPlant()">
              <template #name>
                <IconPlus class="w-5 h-5" />
              </template>
            </BaseButton>
          </div>
          <el-table :data="plants">
            <el-table-column
              v-for="item in COLUNNS"
              :key="item"
              :label="item.label"
              :prop="item.prop"
            />
            <el-table-column label="Acción" width="100px">
              <template #default="scope">
                <div class="flex items-center gap-2">
                  <BaseButton
                    class="p-1"
                    @click="deletePlant(scope.row, scope.$index)"
                  >
                    <template #name>
                      <IconTrash class="w-5 h-5" />
                    </template>
                  </BaseButton>
                </div>
              </template>
            </el-table-column>
          </el-table>
          <BaseButton class="py-2 px-3 mt-2" @click="editClient()">
            <template #name> Editar cliente </template>
          </BaseButton>
        </form>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { IconPlus, IconTrash } from '@tabler/icons-vue'
import { v4 as uuidv4 } from 'uuid'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import { useClientsStore } from '~~/store/clients'
import { useDevicesStore } from '~~/store/devices'
import { useUsersStore } from '~~/store/users'

definePageMeta({
  title: 'Editar Usuario',
  description: 'Editar Usuario page',
  middleware: ['authentication']
})
const router = useRouter()
const clientsStore = useClientsStore()
const devicesStore = useDevicesStore()
const usersStore = useUsersStore()
const client = clientsStore.getClientById(router.currentRoute.value.params.id)

onMounted(() => {
  name.value = client.name
  address.value = client.address
  phone.value = client.phone
  logo.value = client.logoImageUrl
  plants.value = client.plants
})

const name = ref('')
const address = ref('')
const phone = ref('')
const logo = ref('')
const plants = ref([])
const plantName = ref('')

const addPlant = () => {
  if (validateAddPant()) {
    plants.value.push({ name: plantName.value, id: uuidv4() })
    plantName.value = ''
  }
}
const validateDeletePlant = (id) => {
  if (
    devicesStore.getDevicesByPlantId(id).length > 0 ||
    usersStore.getUsersByPlantId(id).length > 0
  ) {
    throw new Error(
      'No se puede eliminar la planta porque tiene dispositivos y/o usuarios asociados'
    )
  }
}
const validateAddPant = () => {
  if (plantName.value === '') {
    Swal.fire('Error', 'El nombre de la planta no puede estar vacio', 'error')
    return false
  }
  return true
}
const deletePlant = (row, index) => {
  Swal.fire({
    title: '¿Estas seguro?',
    text: 'No podras revertir esta acción',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Si, eliminar'
  })
    .then((result) => {
      if (result.isConfirmed) {
        validateDeletePlant(row.id)
        plants.value.splice(index, 1)
        return Swal.fire('Exito', 'La planta ha sido eliminada', 'success')
      }
    })
    .catch((error) => {
      Swal.fire('Error', error.message, 'error')
    })
}
const editClient = async () => {
  try {
    await clientsStore.updateClient(router.currentRoute.value.params.id, {
      name: name.value,
      address: address.value,
      phone: phone.value,
      logoImageUrl: logo.value,
      plants: plants.value
    })
    Swal.fire('Exito', 'El cliente ha sido editado', 'success')
    router.push('/clients')
  } catch (error) {
    Swal.fire('Error', error.message, 'error')
  }
}
const COLUNNS = [
  {
    label: 'Id',
    prop: 'id'
  },
  {
    label: 'Nombre',
    prop: 'name'
  }
]
</script>
