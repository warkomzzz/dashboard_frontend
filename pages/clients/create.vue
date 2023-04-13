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
            <BaseInput
              id="name"
              v-model="name"
              label="Nombre"
              placeholder="Ingrese el nombre de usuario"
              class="2xl:w-[48%] w-full min-w-[140px]"
            />
            <BaseInput
              id="adress"
              v-model="address"
              label="Dirección"
              placeholder="Ingrese la dirección"
              class="2xl:w-[48%] w-full min-w-[140px]"
            />
            <BaseInput
              id="phone"
              v-model="phone"
              input-type="number"
              label="Telefono"
              placeholder="Ingrese un numero de telefono"
              class="w-full min-w-[140px]"
            />
          </div>
          <div class="flex flex-col w-full items-center gap-4">
            <BaseInput
              id="logo"
              v-model="logo"
              label="URL Logo"
              placeholder="Ingrese la URL del logo"
              class="w-full min-w-[140px]"
            />
            <img v-if="logo" :src="logo" alt="Logo" class="w-56" />
          </div>
          <div class="w-full flex items-end justify-center gap-3">
            <BaseInput
              id="plant"
              v-model="plantName"
              label="Plantas"
              placeholder="Ingrese las plantas de la compañia"
              class="w-full min-w-[140px]"
            />
            <BaseButtonIcon class="rounded-full" @click="addPlant()">
              <IconPlus class="" />
            </BaseButtonIcon>
          </div>
          <BaseTable
            :data="plants"
            :headers="['Id', 'Nombre']"
            :columns="['id', 'name']"
            :actions="true"
            @selected="selectRow"
          >
            <template #actions>
              <BaseButtonIcon class="rounded-full" @click="editPlant()">
                <IconEdit class="w-5 h-5" />
              </BaseButtonIcon>
              <BaseButtonIcon class="rounded-full" @click="deletePlant()">
                <IconTrash class="w-5 h-5" />
              </BaseButtonIcon>
            </template>
          </BaseTable>
          <BaseButton class="py-3" @click="registerClient()">
            <template #name> Registrar cliente </template>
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

definePageMeta({
  title: 'Registrar Usuario',
  description: 'Registrar Usuario page',
  middleware: ['authentication']
})
const router = useRouter()
const clientsStore = useClientsStore()

const name = ref('')
const address = ref('')
const phone = ref('')
const logo = ref('')
const plants = ref([])
const plantName = ref('')

const editPlant = () => {
  if (validateAddPant()) {
    plants.value = plants.value.map((plant) => {
      if (plant.id === plantId.value) {
        plant.name = plantName.value
      }
      return plant
    })
    plantName.value = ''
  }
}

const addPlant = () => {
  if (validateAddPant()) {
    plants.value.push({ name: plantName.value, id: uuidv4() })
    plantName.value = ''
  }
}
const plantId = ref('')
const selectRow = (row) => {
  plantId.value = row.id
}
const validateAddPant = () => {
  if (plantName.value === '') {
    Swal.fire('Error', 'El nombre de la planta no puede estar vacio', 'error')
    return false
  }
  return true
}
const deletePlant = () => {
  Swal.fire({
    title: '¿Estas seguro?',
    text: 'No podras revertir esta acción',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Si, eliminar'
  }).then((result) => {
    if (result.isConfirmed) {
      plants.value = plants.value.filter((plant) => plant.id !== plantId.value)
      Swal.fire('Eliminado', 'La planta ha sido eliminada', 'success')
    }
  })
}
const registerClient = async () => {
  try {
    await clientsStore.createClient({
      name: name.value,
      address: address.value,
      phone: phone.value,
      logoImageUrl: logo.value,
      plants: plants.value
    })
    Swal.fire('Exito', 'El cliente ha sido registrado', 'success')
    router.push('/clients')
  } catch (error) {
    Swal.fire('Error', error.message, 'error')
  }
}
</script>
