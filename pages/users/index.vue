<template>
  <div>
    <Card title="Lista de Clientes">
      <template #main>
        <div class="flex justify-end">
          <BaseButton @click="router.push('/users/register')">
            <template #name>
              <div class="flex items-center">
                <IconPlus class="w-5 h-5" />
                <span class="ml-2 text-xs">Nuevo usuario</span>
              </div>
            </template>
          </BaseButton>
        </div>
        <BaseTable :data="users" :headers="header" :columns="columns" />
      </template>
    </Card>
  </div>
</template>

<script setup>
import { IconPlus } from '@tabler/icons-vue'
import { useRouter } from 'vue-router'
import BaseTable from '@/components/BaseTable.vue'
import { useUsersStore } from '@/store/users'
definePageMeta({
  title: 'Usuarios',
  description: 'Usuarios page',
  middleware: ['authentication']
})
const router = useRouter()
const users = useUsersStore().users

const header = ['Nombre', 'Email', 'Telefono', 'Rol', 'Cliente']
const columns = ['name', 'email', 'cellphone', 'role', 'clientName']
</script>
