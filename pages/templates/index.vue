<template>
  <div>
    <Card title="Lista de Clientes">
      <template #main>
        <div class="flex justify-end">
          <BaseButton
            class="py-2 px-3"
            @click="$router.push('/templates/create')"
          >
            <template #name>
              <div class="flex items-center">
                <IconPlus class="w-5 h-5" />
                <span class="ml-2 text-xs">Nuevo Template</span>
              </div>
            </template>
          </BaseButton>
        </div>
        <el-table :data="templates">
          <el-table-column
            v-for="item in COLUMNS"
            :key="item"
            :label="item.label"
            :prop="item.prop"
            min-width="150px"
          />
          <el-table-column label="Acción" width="100px">
            <template #default="scope">
              <div class="flex gap-1">
                <BaseButton class="p-1">
                  <template #name>
                    <IconEdit
                      class="w-5 h-5"
                      @click="editTemplate(scope.row)"
                    />
                  </template>
                </BaseButton>
                <BaseButton class="p-1">
                  <template #name>
                    <IconTrash
                      class="w-5 h-5"
                      @click="deleteTemplate(scope.row)"
                    />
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
import { useTemplateStore } from '@/store/templates'
definePageMeta({
  title: 'Templates',
  description: 'Templates page',
  middleware: ['authentication']
})
const router = useRouter()

const templateStore = useTemplateStore()
const templates = computed(() => templateStore.templates)

const COLUMNS = [
  {
    label: 'Nombre',
    prop: 'name'
  },
  {
    label: 'Descripción',
    prop: 'description'
  },
  {
    label: 'Widgets',
    prop: 'widgets.length'
  }
]

const deleteTemplate = (row) => {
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
        await templateStore.deleteTemplate(row._id)
        Swal.fire('Eliminado!', 'El template ha sido eliminado.', 'success')
      } catch (error) {
        Swal.fire('Error', 'Ha ocurrido un error.', 'error')
      }
    }
  })
}

const editTemplate = (row) => {
  router.push(`/templates/${row._id}`)
}
</script>
