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
        <n-data-table
          class="mt-4"
          :virtual-scroll="true"
          :max-height="600"
          :scroll-x="800"
          :columns="columns"
          :data="templates"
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
import { useTemplateStore } from '@/store/templates'
definePageMeta({
  title: 'Templates',
  description: 'Templates page',
  middleware: ['authentication']
})
const router = useRouter()

const templateStore = useTemplateStore()
const templates = computed(() => templateStore.templates)

const columns = [
  {
    title: 'Nombre',
    key: 'name'
  },
  {
    title: 'Descripción',
    key: 'description'
  },
  {
    title: 'Widgets',
    key: 'widgets.length'
  },
  {
    title: 'Acciones',
    key: 'actions',
    render (row) {
      return h('div', { class: 'flex items-center gap-1' }, [
        h(
          BaseButtonIcon,
          {
            onClick: () => editTemplate(row)
          },
          {
            default: () => h(IconEdit, { class: 'w-4 h-4' })
          }
        ),
        h(
          BaseButtonIcon,
          {
            onClick: () => deleteTemplate(row)
          },
          {
            default: () => h(IconTrash, { class: 'w-4 h-4' })
          }
        )
      ])
    }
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
