<template>
  <Card title="Editar dispositivo">
    <template #main>
      <div class="flex flex-wrap gap-2 mt-4">
        <div class="w-1/4">
          <label>Clientes</label>
          <n-select
            :options="clients"
            placeholder="Seleccione la empresa"
            label-field="name"
            value-field="name"
            :default-value="client.name"
            @update:value="loadPlants"
          />
        </div>
        <div class="w-1/4">
          <label>Plantas</label>
          <n-select
            :options="plants"
            placeholder="Seleccione la planta"
            label-field="name"
            value-field="name"
            :default-value="plant.name"
            @update:value="handlePlants"
          />
        </div>
        <div class="w-1/4">
          <label for="" class="text-gray-700 font-medium text-sm"
            >Nombre de Dispositivo</label
          >
          <BaseInput
            v-model="newDevice.name"
            size="small"
            placeholder="Nombre de dispositivo"
          />
        </div>
        <div class="w-1/4">
          <label for="" class="text-gray-700 font-medium text-sm"
            >Id de Dipositivo</label
          >
          <BaseInput
            v-model="newDevice.dId"
            size=""
            placeholder="Id de dispositivo"
          />
        </div>
        <div class="w-1/4">
          <label>Templates</label>
          <n-select
            :options="templates"
            placeholder="Seleccione el template"
            label-field="name"
            value-field="name"
            :default-value="template.name"
            @update:value="handleTemplates"
          />
        </div>
      </div>
      <div class="flex justify-end">
        <BaseButton class="px-3 py-2" @click="updateDevice">
          <template #name>
            <span class="text-xs">Guargar Cambios</span>
          </template>
        </BaseButton>
      </div>
    </template>
  </Card>
</template>

<script setup>
import { NSelect } from 'naive-ui'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { useTemplateStore } from '~~/store/templates'
import { useClientsStore } from '~~/store/clients'
import { useDevicesStore } from '~~/store/devices'

const router = useRouter()
const clientStore = useClientsStore()
const templateStore = useTemplateStore()
const deviceStore = useDevicesStore()
const clients = clientStore.clients
const templates = templateStore.templates
const device = deviceStore.getDeviceBydId(router.currentRoute.value.params.id)
const client = clientStore.getClientById(device.clientId)
const plants = ref(client.plants)
const plant = plants.value.filter((plant) => plant.id === device.plantId)[0]
const template = templates.filter(
  (template) => template._id === device.templateId
)[0]
const newDevice = ref({})
onMounted(() => {
  newDevice.value = {
    name: device.name,
    dId: device.dId,
    templateId: device.templateId,
    templateName: device.templateName,
    plantName: device.plantName,
    password: device.password,
    clientId: device.clientId,
    plantId: device.plantId,
    logoImageUrl: device.logoImageUrl
  }
})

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

const updateDevice = async () => {
  try {
    await deviceStore.updateDevice(newDevice.value)
    Swal.fire({
      icon: 'success',
      title: 'Dispositivo actualizado',
      showConfirmButton: false,
      timer: 1500
    }).then(() => {
      router.push('/devices')
    })
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salió mal!'
    })
  }
}
</script>
