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
        <el-table :data="users">
          <el-table-column v-for="item in columns" :key="item" :label="item.label" :prop="item.prop" />
          <el-table-column label="Acción">
            <template #default="scope">
              <div class="flex items-center gap-2">
                <BaseButton class="p-1" @click="editUser(scope.row)">
                  <template #name>
                    <IconEdit class="w-5 h-5" />
                  </template>
                </BaseButton>
                <BaseButton class="p-1" @click="deleteUser(scope.row)">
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
</template>

<script setup>
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-vue'
/* import { NDataTable } from 'naive-ui' */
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
const columns = [
  {
    label: 'Nombre',
    prop: 'name'
  },
  {
    label: 'Email',
    prop: 'email'
  },
  {
    label: 'Telefono',
    prop: 'cellphone'
  },
  {
    label: 'Rol',
    prop: 'role'
  },
  {
    label: 'Cliente',
    prop: 'clientName'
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
