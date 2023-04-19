<template>
  <div>
    <Card title="Crear Alarma">
      <template #main>
        <div class="flex gap-2 flex-wrap">
          <div class="w-[250px]">
            <label class="text-sm text-gray-500">Empresa</label>
            <el-select
              v-model="clientId"
              class="w-full"
              @change="handleClient(clientId)"
            >
              <el-option
                v-for="client in clientsStore.clients"
                :key="client._id"
                :label="client.name"
                :value="client._id"
              ></el-option>
            </el-select>
          </div>
          <div class="w-[250px]">
            <label class="text-sm text-gray-500">Planta</label>
            <el-select
              v-model="alarm.plantId"
              class="w-full"
              @change="handlePlant(alarm.plantId)"
            >
              <el-option
                v-for="plant in plants"
                :key="plant.id"
                :label="plant.name"
                :value="plant.id"
              ></el-option>
            </el-select>
          </div>
          <div class="w-[250px]">
            <label class="text-sm text-gray-500">Dispositivo</label>
            <el-select
              v-model="alarm.dId"
              class="w-full"
              @change="handleDevice(alarm.dId)"
            >
              <el-option
                v-for="item in devices"
                :key="item.dId"
                :label="item.name"
                :value="item.dId"
              ></el-option>
            </el-select>
          </div>
          <div class="w-[250px]">
            <label class="text-sm text-gray-500">Variable</label>
            <el-select
              v-model="alarm.variable"
              class="w-full"
              @change="handleVariable(alarm.variable)"
            >
              <el-option
                v-for="variable in device?.template.widgets"
                :key="variable.variable"
                :label="variable.variableFullName"
                :value="variable.variable"
              ></el-option>
            </el-select>
          </div>
          <div class="w-[250px]">
            <label class="text-sm text-gray-500">Condición</label>
            <el-select v-model="alarm.condition" class="w-full">
              <el-option
                v-for="condition in CONDITION"
                :key="condition.value"
                :label="condition.label"
                :value="condition.value"
              ></el-option>
            </el-select>
          </div>
          <div class="w-[250px]">
            <label class="text-sm text-gray-500">Valor</label>
            <el-input v-model="alarm.value" class="w-full"></el-input>
          </div>
          <div class="w-[250px]">
            <label class="text-sm text-gray-500">Activación</label>
            <el-input v-model="alarm.triggerTime" type="number"></el-input>
          </div>
        </div>
        <div class="flex justify-end mt-5">
          <BaseButton class="py-2 px-3" @click="createAlarm">
            <template #name>
              <span>Agregar Alarma</span>
            </template>
          </BaseButton>
        </div>
      </template>
    </Card>
    <Card title="Lista de Dispositivo" class="mt-6">
      <template #main>
        <el-table :data="devicesStore.getSelectedDevice.alarmRules">
          <el-table-column
            v-for="item in COLUMNS"
            :key="item"
            :prop="item.prop"
            :label="item.label"
            align="center"
          />
          <el-table-column label="Acciones" width="150px">
            <template #default="{ row }">
              <div class="flex items-center gap-1">
                <IconAlertTriangleFilled
                  :class="row.status ? 'text-orange-500' : 'text-gray-500'"
                />
                <el-switch
                  v-model="row.status"
                  size="small"
                  @click="updateAlarmRule(row)"
                />
                <BaseButton class="p-1" @click="deleteAlarm(row.emqxRuleId)">
                  <template #name>
                    <IconTrash class="w-5 h-5 min-w-5" />
                  </template>
                </BaseButton>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </Card>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'
import { IconAlertTriangleFilled, IconTrash } from '@tabler/icons-vue'
import { useClientsStore } from '~~/store/clients'
import { useDevicesStore } from '~~/store/devices'
definePageMeta({
  title: 'Alarmas',
  description: 'Alarmas page',
  middleware: ['authentication']
})
const alarm = ref({
  dId: null,
  deviceName: null,
  status: true,
  variableFullName: null,
  variable: null,
  value: null,
  condition: null,
  triggerTime: null,
  plantId: null
})

const clientsStore = useClientsStore()
const devicesStore = useDevicesStore()
const clientId = ref(null)
const plants = ref([])
const device = ref(null)
const devices = ref([])
const handleClient = (id) => {
  const client = clientsStore.clients.find((c) => c._id === id)
  plants.value = client.plants
  alarm.value.plantId = null
}
const handlePlant = (id) => {
  devices.value = devicesStore.devices.filter((d) => d.plantId === id)
  alarm.value.dId = null
}
const handleDevice = (id) => {
  device.value = devices.value.find((d) => d.dId === id)
  alarm.value.deviceName = device.value.name
  alarm.variable = null
}
const handleVariable = (variable) => {
  const widget = device.value.template.widgets.find(
    (v) => v.variable === variable
  )
  alarm.value.variableFullName = widget.variableFullName
}
const createAlarm = async () => {
  try {
    await devicesStore.addAlarm(alarm.value)
    this.$notify({
      title: 'Success',
      message: 'Alarma agregada correctamente',
      type: 'success',
      duration: 2000
    })
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salió mal!'
    })
  }
}
const updateAlarmRule = async (alarm) => {
  try {
    await devicesStore.updateAlarmRule(alarm)
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salió mal!'
    })
  }
}
const deleteAlarm = async (alarm) => {
  try {
    await devicesStore.deleteAlarmRule(alarm)
    Swal.fire({
      icon: 'success',
      title: 'Eliminado',
      text: 'Alarma eliminada correctamente'
    })
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salió mal!'
    })
  }
}

const CONDITION = [
  {
    label: 'Mayor que',
    value: '>'
  },
  {
    label: 'Menor que',
    value: '<'
  },
  {
    label: 'Igual que',
    value: '='
  },
  {
    label: 'Diferente que',
    value: '!='
  },
  {
    label: 'Mayor o igual que',
    value: '>='
  },
  {
    label: 'Menor o igual que',
    value: '<='
  }
]
const COLUMNS = [
  {
    label: 'Variable',
    prop: 'variableFullName'
  },
  {
    label: 'variable',
    prop: 'variable'
  },
  {
    label: 'Condición',
    prop: 'condition'
  },
  {
    label: 'Valor',
    prop: 'value'
  },
  {
    label: 'Activación',
    prop: 'triggerTime'
  },
  {
    label: 'Contador',
    prop: 'counter'
  }
]
</script>
