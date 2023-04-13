<template>
  <div>
    <section
      class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4 mb-4"
    >
      <h1>Agregar Dispositivos</h1>
      <div class="flex flex-wrap gap-2 mt-4">
        <div class="w-1/4">
          <label>Clientes</label>
          <base-select
            :options="clients"
            placeholder="Seleccione la empresa"
            label-field="name"
            value-field="name"
            @update:value="loadPlants"
          />
        </div>
        <div class="w-1/4">
          <label>Plantas</label>
          <base-select
            :options="plants"
            placeholder="Seleccione la planta"
            label-field="name"
            value-field="name"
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
          <base-select
            :options="useTemplateStore().templates"
            placeholder="Seleccione el template"
            label-field="name"
            value-field="name"
            @update:value="handleTemplates"
          />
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
          <n-data-table
            class="mt-4"
            :virtual-scroll="true"
            :max-height="600"
            :scroll-x="800"
            :columns="columns"
            :data="devices"
            :pagination="false"
            :bordered="false"
          />
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { IconPlus, IconTrash, IconEdit, IconDatabase } from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import { NDataTable } from 'naive-ui'
import { useDevicesStore } from '@/store/devices'
import { useTemplateStore } from '@/store/templates'
import { useClientsStore } from '@/store/clients'
import { randomCharacters } from '@/utils/functions'
import BaseSwitch from '~~/components/BaseSwitch.vue'
import BaseButtonIcon from '~~/components/BaseButtonIcon.vue'

definePageMeta({
  title: 'Dispositivos',
  description: 'Dispositivos page',
  middleware: ['authentication']
})
const router = useRouter()
const deviceStore = useDevicesStore()
const devices = computed(() => deviceStore.devices)

const clients = ref([...useClientsStore().clients])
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
const columns = [
  {
    title: 'Nombre',
    key: 'name'
  },
  {
    title: 'Id de Dispositivo',
    key: 'dId'
  },
  {
    title: 'Contraseña',
    key: 'password'
  },
  {
    title: 'Template',
    key: 'templateName'
  },
  {
    title: 'Planta',
    key: 'plantName'
  },
  {
    title: 'Acción',
    key: 'action',
    render: (row) => {
      return h('div', { class: 'flex flex-wrap items-center gap-1' }, [
        h(IconDatabase, {
          color: row.saverRule.status ? '#08f0c1' : '#ccc'
        },
        {
          class: 'w-6 h-6'
        }),
        h(
          BaseSwitch,
          {
            onClick: () => updateSaverRule(row.saverRule),
            size: 'small',
            value: row.saverRule.status
          }
        ),
        h(
          BaseButtonIcon,

          {
            onClick: () => {
              editDevice(row.dId)
            }
          },
          {
            default: () =>
              h(IconEdit, {
                class: 'w-4 h-4'
              })
          }
        ),
        h(
          BaseButtonIcon,
          {
            onClick: () => {
              deleteDevice(row.dId)
            }
          },
          {
            default: () =>
              h(IconTrash, {
                class: 'w-4 h-4'
              })
          }
        )
      ])
    }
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
    rule.status = !rule.status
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
