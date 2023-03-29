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
        <BaseTable :data="templates" :headers="header" :columns="columns" />
      </template>
    </Card>
  </div>
</template>

<script setup>
import { IconPlus } from '@tabler/icons-vue'
import BaseTable from '~~/components/BaseTable.vue'
import { useTemplateStore } from '@/store/templates'
definePageMeta({
  title: 'Templates',
  description: 'Templates page',
  middleware: ['authentication']
})

const templates = useTemplateStore().templates
const header = ['Nombre', 'Descripción', 'Widgets']
const columns = ['name', 'description', 'widgets.length']
</script>
