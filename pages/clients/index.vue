<template>
  <div>
    <Card title="Lista de Clientes">
      <template #main>
        <div class="flex justify-end">
          <BaseButton
            class="py-2 px-3"
            @click="$router.push('/clients/create')"
          >
            <template #name>
              <div class="flex items-center">
                <IconPlus class="w-5 h-5" />
                <span class="ml-2 text-xs">Nuevo cliente</span>
              </div>
            </template>
          </BaseButton>
        </div>
        <el-table :data="clients">
          <el-table-column
            v-for="item in COLUNNS"
            :key="item"
            :prop="item.prop"
            :label="item.label"
            min-width="110px"
          />
          <el-table-column label="Acción" min-width="100px">
            <template #default="{ row }">
              <div class="flex gap-1">
                <BaseButton class="p-1">
                  <template #name>
                    <IconEdit class="w-5 h-5" @click="editClient(row)" />
                  </template>
                </BaseButton>
                <BaseButton class="p-1">
                  <template #name>
                    <IconTrash class="w-5 h-5" @click="deleteClient(row)" />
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
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import { useClientsStore } from '@/store/clients'

definePageMeta({
  title: 'Clientes',
  description: 'Clientes page',
  middleware: ['authentication']
})
const router = useRouter()
const clientsState = useClientsStore()
const clients = clientsState.clients
const COLUNNS = [
  {
    label: 'Nombre',
    prop: 'name'
  },
  {
    label: 'Direccion',
    prop: 'address'
  },
  {
    label: 'Telefono',
    prop: 'cellphone'
  }
]

const deleteClient = (row) => {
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
        await clientsState.deleteClient(row._id)
        Swal.fire('Eliminado!', 'El cliente ha sido eliminado.', 'success')
      } catch (error) {
        Swal.fire('Error!', 'El cliente no ha sido eliminado.', 'error')
      }
    }
  })
}
const editClient = (row) => {
  Swal.fire({
    title: '¿Estas seguro?',
    text: 'El cliente sera editado',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Si, editar',
    cancelButtonText: 'No, cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      router.push(`clients/${row._id}`)
    }
  })
}
</script>
