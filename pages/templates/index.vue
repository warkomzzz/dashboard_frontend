<template>
  <div>
    <Card title="Lista de Clientes">
      <template #main>
        <div class="flex justify-end">
          <BaseButton class="py-2 px-3" @click="$router.push('/templates/create')">
            <template #name>
              <div class="flex items-center">
                <IconPlus class="w-5 h-5" />
                <span class="ml-2 text-xs">Nuevo Template</span>
              </div>
            </template>
          </BaseButton>
        </div>
        <BaseTable :data="templates" :headers="header" :columns="columns" :actions="true" @selected="rowSelected">
         <template #actions>
          <BaseButtonIcon @click="editUser()">
              <IconEdit class="w-4 h-4" />
            </BaseButtonIcon>
            <BaseButtonIcon @click="deleteRowTemplate">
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
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import BaseTable from '~~/components/BaseTable.vue'
import { useTemplateStore } from '@/store/templates'
definePageMeta({
  title: 'Templates',
  description: 'Templates page',
  middleware: ['authentication']
})
const router = useRouter()

const templateStore = useTemplateStore()
const templates = computed(() => templateStore.templates)
const header = ['Nombre', 'Descripción', 'Widgets']
const columns = ['name', 'description', 'widgets.length']
const templateId = ref('')

const rowSelected = (row) => {
  templateId.value = row._id
}

const deleteRowTemplate = () => {
  Swal.fire({
    title: '¿Estas seguro?',
    text: 'El template sera eliminado permanentemente',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Si, eliminar',
    cancelButtonText: 'Cancelar'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await templateStore.deleteTemplate(templateId.value)
        Swal.fire('Eliminado!', 'El template ha sido eliminado.', 'success')
      } catch (error) {
        Swal.fire('Error', 'Ha ocurrido un error.', 'error')
      }
    }
  })
}

const editUser = () => {
  router.push(`/templates/${templateId.value}`)
}
</script>
