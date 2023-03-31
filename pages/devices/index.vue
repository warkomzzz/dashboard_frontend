<template>
  <div>
    <section
      class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4 mb-4"
    >
      <h1>Agregar Dispositivos</h1>
      <div class="flex flex-wrap gap-2 mt-4">
        <div class="w-1/4">
          <label>Clientes</label>
          <n-select :options="clients" placeholder="Seleccione la empresa" label-field="name" value-field="name" @update:value="loadPlants" />
        </div>
        <div class="w-1/4">
          <label>Plantas</label>
          <n-select :options="plants" placeholder="Seleccione la planta" label-field="name" value-field="name" @update:value="handlePlants"/>
        </div>
        <div class="w-1/4">
          <label for="" class="text-gray-700 font-medium text-sm"
            >Nombre de Dispositivo</label
          >
          <BaseInput v-model="newDevice.name"  size="small" placeholder="Nombre de dispositivo" />
        </div>
        <div class="w-1/4">
          <label for="" class="text-gray-700 font-medium text-sm"
            >Id de Dipositivo</label
          >
          <BaseInput v-model="newDevice.dId" size="" placeholder="Id de dispositivo" />
        </div>
        <div class="w-1/4">
          <label>Templates</label>
          <n-select :options="templates" placeholder="Seleccione el template" label-field="name" value-field="name" @update:value="handleTemplates" />
        </div>
      </div>
      <div class="flex justify-end">
        <BaseButton class="px-3 py-2" @click="addDevice">
          <template #name>
            <div class="flex items-center">
              <IconPlus class="w-5 h-5" />
              <span class="ml-2 text-xs">Nuevo Dispositivo</span>
            </div>
          </template>
        </BaseButton>
      </div>
    </section>
    <div>
      <Card title="Lista de Clientes">
        <template #main>
          <table
    class="items-center w-full mb-0 align-top border-gray-200 text-slate-500 mt-4"
  >
    <thead class="align-bottom">
      <tr>
        <th
          v-for="(header, index) in headers"
          :key="index"
          class="px-6 py-3 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
        >
          {{ header }}
        </th>
        <th
          class="px-6 py-3 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
        >
          Acción
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in devices" :key="index">
          <td
            v-for="(column, idx) in columns"
            :key="idx"
            class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
          >
            <div class="flex px-2 py-1">
              <h6 class="mb-0 leading-normal text-sm">
                {{ item[column] }}
              </h6>
            </div>
          </td>
          <td
            class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
          >
          <IconDatabase size="30px" class=" inline-table" :color="[item.saverRules[0].status ? '#08f0c1' : '#ccc']"/>
              <NSwitch v-model:value="item.saverRules[0].status" size="small" class="mx-1" @click="updateSaverRule(item.saverRules[0])"/>
              <BaseButton class="p-1 mr-1" @click="editDevice(item.dId)">
                <template #name>
                  <IconEdit class="w-5 h-5" />
                </template>
              </BaseButton>
              <BaseButton class="p-1" @click="deleteDevice(item.dId)">
                <template #name>
                  <IconTrash class="w-5 h-5" />
                </template>
              </BaseButton>
          </td>
      </tr>
    </tbody>
  </table>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { IconPlus, IconTrash, IconEdit, IconDatabase } from '@tabler/icons-vue'
import { NSwitch, NSelect } from 'naive-ui'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import { useDevicesStore } from '@/store/devices'
import { useTemplateStore } from '@/store/templates'
import { useClientsStore } from '@/store/clients'
import { randomCharacters } from '@/utils/functions'

definePageMeta({
  title: 'Dispositivos',
  description: 'Dispositivos page',
  middleware: ['authentication']
})
const router = useRouter()
const deviceStore = useDevicesStore()
const devices = computed(() => deviceStore.devices)

const templates = ref([{ name: 'Seleccione un template', id: '' },
  ...useTemplateStore().templates
])
const clients = ref([
  ...useClientsStore().clients
])
const newDevice = ref({
  name: '',
  dId: '',
  password: '',
  templateId: '',
  plantId: '',
  clientId: '',
  templateName: '',
  plantName: '',
  logoImageUrl: ''
})
const plants = ref([])
const loadPlants = (value, option) => {
  plants.value = option.plants
  newDevice.value.clientId = option._id
  newDevice.value.logoImageUrl = option.logoImageUrl
}
const handlePlants = (value, option) => {
  newDevice.value.plantId = option.id
  newDevice.value.plantName = option.name
}
const handleTemplates = (value, option) => {
  newDevice.value.templateId = option._id
  newDevice.value.templateName = option.name
}
const headers = [
  'Nombre',
  'Id de Dispositivo',
  'Contraseña',
  'Template',
  'Planta'
]
const columns = ['name', 'dId', 'password', 'templateName', 'plantName']

const addDevice = async () => {
  try {
    newDevice.value.password = randomCharacters(10)
    await deviceStore.addDevice(newDevice.value)
    Swal.fire({
      icon: 'success',
      title: 'Dispositivo agregado',
      showConfirmButton: false,
      timer: 1500
    })
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salió mal!'
    })
  }
}

const updateSaverRule = async (rule) => {
  try {
    await deviceStore.updateSaverRule(rule)
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salió mal!'
    })
  }
}

const deleteDevice = async (dId) => {
  try {
    await deviceStore.deleteDevice(dId)
    Swal.fire({
      icon: 'success',
      title: 'Dispositivo eliminado',
      showConfirmButton: false,
      timer: 1500
    })
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salió mal!'
    })
  }
}

const editDevice = (dId) => {
  router.push(`/devices/${dId}`)
}
</script>
