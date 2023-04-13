<template>
  <div>
    <Card title="Lista de Usuarios">
      <template #main>
        <div class="flex justify-end">
          <BaseButton class="py-2 px-3" @click="router.push('/users/register')">
            <template #name>
              <div class="flex items-center">
                <IconPlus class="w-5 h-5" />
                <span class="ml-2 text-xs">Nuevo usuario</span>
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
          :data="users"
          :pagination="false"
          :bordered="false"
        />
      </template>
    </Card>
  </div>
</template>

<script setup>
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-vue'
import { NDataTable } from 'naive-ui'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import BaseButtonIcon from '~~/components/BaseButtonIcon.vue'
import { useUsersStore } from '@/store/users'
definePageMeta({
  title: 'Usuarios',
  description: 'Usuarios page',
  middleware: ['authentication']
})
const userState = useUsersStore()
const router = useRouter()
const users = userState.users
console.log(users)
const columns = [
  {
    title: 'Nombre',
    key: 'name'
  },
  {
    title: 'Email',
    key: 'email'
  },
  {
    title: 'Telefono',
    key: 'cellphone'
  },
  {
    title: 'Rol',
    key: 'role'
  },
  {
    title: 'Cliente',
    key: 'clientName'
  },
  {
    title: 'Acciones',
    key: 'actions',
    render (row) {
      return h('div', { class: 'flex items-center gap-1' }, [
        h(
          BaseButtonIcon,
          {
            onClick: () => editUser(row)
          },
          {
            default: () => h(IconEdit, { class: 'w-4 h-4' })
          }
        ),
        h(
          BaseButtonIcon,
          {
            onClick: () => deleteUser(row)
          },
          {
            default: () => h(IconTrash, { class: 'w-4 h-4' })
          }
        )
      ])
    }
  }
]
const deleteUser = (row) => {
  Swal.fire({
    title: '¿Estas seguro?',
    text: 'El usuario sera eliminado permanentemente',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Si, eliminar',
    cancelButtonText: 'Cancelar'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await userState.deleteUser(row._id)
        Swal.fire('Eliminado', 'El usuario ha sido eliminado.', 'success')
      } catch (error) {
        Swal.fire('Error!', 'El usuario no ha sido eliminado.', 'error')
      }
    }
  })
}
const editUser = (row) => {
  Swal.fire({
    title: '¿Estas seguro?',
    text: 'El usuario sera editado',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Si, editar',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      router.push(`/users/${row._id}`)
    }
  })
}
</script>
