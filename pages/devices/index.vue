<template>
  <div>
    <section
      class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4 mb-4"
    >
      <h1>Agregar Dispositivos</h1>
      <div class="flex flex-wrap gap-2 mt-4">
        <div class="w-1/4 min-w-[200px] max-w-[350px] flex-1">
          <label>Clientes</label>
          <el-select
            v-model="indexClient"
            class="w-full"
            placeholder="Seleccione Cliente"
            @change="loadPlants"
          >
            <el-option
              v-for="(item, index) in clients"
              :key="item._id"
              :label="item.name"
              :value="index"
            />
          </el-select>
        </div>
        <div class="w-1/4 min-w-[200px] max-w-[350px] flex-1">
          <label>Plantas</label>
          <el-select
            v-model="indexPlant"
            class="w-full"
            placeholder="Seleccione Planta"
            @change="handlePlants"
          >
            <el-option
              v-for="(item, index) in plants"
              :key="item.id"
              :label="item.name"
              :value="index"
            />
          </el-select>
        </div>
        <div class="w-1/4 min-w-[200px] max-w-[350px] flex-1">
          <label for="" class="text-gray-700 font-medium text-sm"
            >Nombre de Dispositivo</label
          >
          <BaseInput
            v-model="newDevice.name"
            placeholder="Nombre de dispositivo"
          />
        </div>
        <div class="w-1/4 min-w-[200px] max-w-[350px] flex-1">
          <label for="" class="text-gray-700 font-medium text-sm"
            >Id de Dipositivo</label
          >
          <BaseInput
            v-model="newDevice.dId"
            size=""
            placeholder="Id de dispositivo"
          />
        </div>
        <div class="w-1/4 min-w-[200px] max-w-[350px] flex-1">
          <label>Templates</label>
          <el-select
            v-model="indexTemplate"
            class="w-full"
            placeholder="Seleccione Template"
            @change="handleTemplates"
          >
            <el-option
              v-for="(item, index) in templates"
              :key="item._id"
              :label="item.name"
              :value="index"
            />
          </el-select>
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
      <Card title="Lista de Dispositivo">
        <template #main>
          <el-table :data="devices">
            <el-table-column
              v-for="item in columns"
              :key="item"
              :label="item.label"
              :prop="item.props"
              min-width="110px"
            />
            <el-table-column label="Acción" min-width="150px">
              <template #default="scope">
                <div class="flex items-center gap-2">
                  <IconDatabase
                    class="w-5 h-5 min-w-[30px]"
                    :color="scope.row.saverRule.status ? '#13ce66' : '#ccc'"
                  />
                  <el-switch
                    v-model="scope.row.saverRule.status"
                    size="small"
                    inline-prompt
                    style="
                      --el-switch-on-color: #13ce66;
                      --el-switch-off-color: #ff4949;
                    "
                    @click.prevent="updateSaverRule(scope.row.saverRule)"
                  />
                  <BaseButton class="p-1" @click="editDevice(scope.row.dId)">
                    <template #name>
                      <IconEdit class="w-5 h-5" />
                    </template>
                  </BaseButton>
                  <BaseButton
                    class="p-1"
                    @click="deleteDevice(scope.row.dId, scope.row.plantId)"
                  >
                    <template #name>
                      <IconTrash class="w-5 h-5" />
                    </template>
                  </BaseButton>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { IconPlus, IconTrash, IconEdit, IconDatabase } from '@tabler/icons-vue'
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

const indexClient = ref(null)
const indexPlant = ref(null)
const indexTemplate = ref(null)
const clients = useClientsStore().clients
const templates = useTemplateStore().templates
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
const loadPlants = () => {
  const client = computed(() => clients[indexClient.value])
  plants.value = client.value.plants
  newDevice.value.clientId = client.value._id
  newDevice.value.logoImageUrl = client.value.logoImageUrl
}
const handlePlants = () => {
  const plant = computed(() => plants.value[indexPlant.value])
  newDevice.value.plantId = plant.value.id
  newDevice.value.plantName = plant.value.name
}
const handleTemplates = () => {
  const template = computed(
    () => useTemplateStore().templates[indexTemplate.value]
  )
  newDevice.value.templateId = template.value._id
  newDevice.value.templateName = template.value.name
}
const columns = [
  {
    label: 'Nombre',
    props: 'name'
  },
  {
    label: 'Id de Dispositivo',
    props: 'dId'
  },
  {
    label: 'Contraseña',
    props: 'password'
  },
  {
    label: 'Template',
    props: 'templateName'
  },
  {
    label: 'Planta',
    props: 'plantName'
  }
]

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

const deleteDevice = (dId, plantId) => {
  Swal.fire({
    title: '¿Estás seguro?',
    text: 'Eliminarás este dispositivo permanentemente',
    footer: 'Has respaldo de los datos antes de eliminar',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Si, eliminar'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await deviceStore.deleteDevice(dId, plantId)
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
  })
}

const editDevice = (dId) => {
  router.push(`/devices/${dId}`)
}
</script>
