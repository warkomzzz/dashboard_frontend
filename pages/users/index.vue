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
        <BaseTable
          :data="users"
          :headers="header"
          :columns="columns"
          :actions="true"
          @selected="rowSelected"
        >
          <template #actions>
            <BaseButtonIcon @click="editUser()">
              <IconEdit class="w-4 h-4" />
            </BaseButtonIcon>
            <BaseButtonIcon @click="deleteUser">
              <IconTrash class="w-4 h-4" />
            </BaseButtonIcon>
          </template>
        </BaseTable>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import BaseTable from '~~/components/BaseTable.vue'
import { useUsersStore } from '@/store/users'
definePageMeta({
  title: 'Usuarios',
  description: 'Usuarios page',
  middleware: ['authentication']
})
const userState = useUsersStore()
const router = useRouter()
const users = userState.users
const header = ['Nombre', 'Email', 'Telefono', 'Rol', 'Cliente']
const columns = ['name', 'email', 'cellphone', 'role', 'clientName']
const userId = ref('')

const rowSelected = (row) => {
  userId.value = row._id
}
const deleteUser = () => {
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
        await userState.deleteUser(userId.value)
        Swal.fire('Eliminado', 'El usuario ha sido eliminado.', 'success')
      } catch (error) {
        Swal.fire('Error!', 'El usuario no ha sido eliminado.', 'error')
      }
    }
  })
}
const editUser = () => {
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
      router.push(`/users/${userId.value}`)
    }
  })
}
</script>
