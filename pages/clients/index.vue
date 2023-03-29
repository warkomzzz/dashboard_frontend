<template>
  <div>
    <Card title="Lista de Clientes">
      <template #main>
        <div class="flex justify-end">
          <BaseButton class="py-2 px-3" @click="$router.push('/clients/create')">
            <template #name>
              <div class="flex items-center">
                <IconPlus class="w-5 h-5" />
                <span class="ml-2 text-xs">Nuevo cliente</span>
              </div>
            </template>
          </BaseButton>
        </div>
        <BaseTable :data="clients" :headers="header" :columns="columns" :actions="true" @selected="selectRow">
          <template #actions>
            <BaseButtonIcon @click="editClient()">
              <IconEdit class="w-5 h-5" />
            </BaseButtonIcon>
            <BaseButtonIcon @click="deleteClient()">
              <IconTrash class="w-5 h-5" />
            </BaseButtonIcon>
          </template>
        </BaseTable>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import BaseButtonIcon from '../../components/BaseButtonIcon.vue'
import BaseTable from '~~/components/BaseTable.vue'
import { useClientsStore } from '@/store/clients'

definePageMeta({
  title: 'Clientes',
  description: 'Clientes page',
  middleware: ['authentication']
})
const router = useRouter()
const clientsState = useClientsStore()
const clients = clientsState.clients
const clientId = ref('')

const selectRow = (row) => {
  clientId.value = row._id
}

const deleteClient = () => {
  Swal.fire({
    title: '¿Estas seguro?',
    text: 'El cliente sera eliminado permanentemente',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Si, eliminar',
    cancelButtonText: 'No, cancelar'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await clientsState.deleteClient(clientId.value)
        Swal.fire('Eliminado!', 'El cliente ha sido eliminado.', 'success')
      } catch (error) {
        Swal.fire('Error!', 'El cliente no ha sido eliminado.', 'error')
      }
    }
  })
}
const editClient = () => {
  Swal.fire({
    title: '¿Estas seguro?',
    text: 'El cliente sera editado',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Si, editar',
    cancelButtonText: 'No, cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      router.push(`clients/${clientId.value}`)
    }
  })
}

const header = ['Nombre', 'Direccion', 'Telefono']
const columns = ['name', 'address', 'phone']
</script>
