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
        <n-data-table
          class="mt-4"
          :virtual-scroll="true"
          :max-height="600"
          :scroll-x="800"
          :columns="columns"
          :data="clients"
          :pagination="false"
          :bordered="false"
        />
      </template>
    </Card>
  </div>
</template>

<script setup>
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import { NDataTable } from 'naive-ui'
import BaseButtonIcon from '../../components/BaseButtonIcon.vue'
import { useClientsStore } from '@/store/clients'

definePageMeta({
  title: 'Clientes',
  description: 'Clientes page',
  middleware: ['authentication']
})
const router = useRouter()
const clientsState = useClientsStore()
const clients = clientsState.clients

const columns = [
  {
    title: 'Nombre',
    key: 'name'
  },
  {
    title: 'Direccion',
    key: 'address'
  },
  {
    title: 'Telefono',
    key: 'phone'
  },
  {
    title: 'Acciones',
    key: 'actions',
    render (row) {
      return h('div', { class: 'flex items-center gap-1' }, [
        h(
          BaseButtonIcon,
          {
            onClick: () => editClient(row)
          },
          {
            default: () => h(IconEdit, { class: 'w-4 h-4' })
          }
        ),
        h(
          BaseButtonIcon,
          {
            onClick: () => deleteClient(row)
          },
          {
            default: () => h(IconTrash, { class: 'w-4 h-4' })
          }
        )
      ])
    }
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
