<template>
  <Card title="Editar dispositivo">
    <template #main>
      <div class="flex flex-wrap gap-2 mt-4">
        <div class="w-1/4">
          <label class="text-sm text-gray-500" for="client">Cliente</label>
          <el-select
            id="client"
            v-model="newDevice.clientId"
            class="w-full"
            placeholder="Seleccione la empresa"
            @change="loadPlants(newDevice.clientId)"
          >
            <el-option
              v-for="item in clientStore.clients"
              :key="item._id"
              :label="item.name"
              :value="item._id"
            />
          </el-select>
        </div>
        <div class="w-1/4">
          <label class="text-sm text-gray-500">Planta</label>
          <el-select
            v-model="newDevice.plantId"
            class="w-full"
            placeholder="Seleccione la planta"
            @change="handlePlants(newDevice.clientId)"
          >
            <el-option
              v-for="item in plants"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </div>
        <div class="w-1/4">
          <label class="text-sm text-gray-500" for="device">Dispositivo</label>
          <BaseInput
            id="device"
            v-model="newDevice.name"
            placeholder="Nombre de dispositivo"
          />
        </div>
        <div class="w-1/4">
          <label class="text-sm text-gray-500">Template</label>
          <el-select
            v-model="newDevice.templateId"
            class="w-full"
            placeholder="Seleccione el template"
            @change="handleTemplates(newDevice.templateId)"
          >
            <el-option
              v-for="item in templateStore.templates"
              :key="item._id"
              :label="item.name"
              :value="item._id"
            />
          </el-select>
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
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { useTemplateStore } from '~~/store/templates'
import { useClientsStore } from '~~/store/clients'
import { useDevicesStore } from '~~/store/devices'

const router = useRouter()
const clientStore = useClientsStore()
const templateStore = useTemplateStore()
const deviceStore = useDevicesStore()
const device = deviceStore.getDeviceBydId(router.currentRoute.value.params.id)
const client = ref(clientStore.getClientById(device.clientId))
const plants = ref(client.value.plants)
const newDevice = ref({})
onMounted(() => {
  newDevice.value = {
    id: device._id,
    name: device.name,
    templateId: device.templateId,
    templateName: device.templateName,
    plantName: device.plantName,
    password: device.password,
    clientId: device.clientId,
    plantId: device.plantId,
    logoImageUrl: device.logoImageUrl
  }
})

const loadPlants = (id) => {
  client.value = clientStore.getClientById(id)
  plants.value = client.value.plants
  newDevice.value.logoImageUrl = client.value.logoImageUrl
  newDevice.value.plantId = ''
}
const handlePlants = (id) => {
  const plant = plants.value.filter((plant) => plant.id === id)
  newDevice.value.plantName = plant.name
}
const handleTemplates = (id) => {
  const template = templateStore.templates.filter(
    (template) => template._id === id
  )
  newDevice.value.templateName = template[0].name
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
