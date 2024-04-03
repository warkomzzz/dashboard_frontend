<script setup lang="ts">
import type { File } from '@/interfaces/files'

const toast = useToast()
const { token } = useAuth()
const { fileDownloadMutation } = useFile()
const search = ref('')
const urlPDF = ref('')
const isOpenViewer = ref(false)
const loading = ref(false)
let timeout: any
const fileSearched = ref<File[]>()

function searchFiles() {
  if (search.value === '')
    return (fileSearched.value = [])

  clearInterval(timeout)
  timeout = setTimeout(async () => {
    if (search.value === '')
      return (fileSearched.value = [])

    const response = await $fetch<File[]>(
      `${config.BASE_URL_API}/files/users/search/query`,
      {
        headers: {
          Authorization: token.value!,
        },
        query: {
          query: search.value,
        },
      },
    )
    fileSearched.value = response
  }, 1000)
}

const isOpen = ref(false)

function closeModal() {
  isOpen.value = false
}

function openModal() {
  isOpen.value = true
}

async function donwloadFile(id: string, filename: string) {
  try {
    loading.value = true
    const res = await fileDownloadMutation.mutateAsync(id)
    toast.add({
        title: 'Descargando archivo',
        description: 'Por favor espere...',
        icon: 'i-heroicons-solid-download',
        timeout: 5000,
        ui: {
          position: 'top-center',
        },
        color: 'indigo',
      })
    const url = window.URL.createObjectURL(new Blob([res]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', filename)
    document.body.appendChild(link)
    link.click()
    loading.value = false
  }
  catch (error) {
    loading.value = false
    toast.add({
      title: 'Error al descargar el archivo',
      description: 'Por favor intente de nuevo',
      icon: 'i-heroicons-solid-download',
      timeout: 5000,
      ui: {
        position: 'top-center',
      },
      color: 'red',
    })
  }
}

async function viewFile(id: string) {
  try {
    loading.value = true
    toast.add({
      title: 'Visualizando archivo',
      description: 'Por favor espere...',
      icon: 'i-heroicons-solid-download',
      timeout: 5000,
      ui: {
        position: 'top-center',
      },
      color: 'indigo',
    })
    const res = await fileDownloadMutation.mutateAsync(id)
    const url = window.URL.createObjectURL(new Blob([res], { type: 'application/pdf' }))
    urlPDF.value = url
    isOpenViewer.value = true
    loading.value = false
  }
  catch (error) {
    loading.value = false
    toast.add({
      title: 'Error al descargar el archivo',
      description: 'Por favor intente de nuevo',
      icon: 'i-heroicons-solid-exclamation',
      timeout: 5000,
      ui: {
        position: 'top-center',
      },
      color: 'red',
    })
  }
}
</script>

<template>
  <UButton
    icon="i-heroicons-magnifying-glass-16-solid"
    class="hidden lg:block"
    color="gray"
    variant="ghost"
    aria-label="Theme"
    @click="openModal"
  />
  <UButton
    leading-icon="i-heroicons-magnifying-glass-16-solid"
    class="lg:hidden"
    color="gray"
    variant="solid"
    aria-label="Theme"
    @click="openModal"
  >
    Busqueda de documentos
  </UButton>
  <SharedModalComponent :is-open="isOpen" :close-modal="closeModal" class="z-[9999]">
    <template #main>
      <UCard
        class="max-h-[500px] overflow-y-auto" :ui="{
          background: 'dark:bg-darkCard',
        }"
      >
        <template #header>
          <h2>Busqueda de archivos</h2>
        </template>
        <UInput v-model="search" placeholder="Escriba el nombre del archivo" leading-icon="i-heroicons-solid-search" @input="searchFiles" />
        <div v-if="fileSearched && fileSearched.length > 0" class="mt-4">
          <ul class="grid grid-cols-1 gap-4">
            <li
              v-for="item in fileSearched"
              :key="item.id"
              class="col-span-1 flex shadow-sm rounded-md"
            >
              <div
                class="flex-shrink-0 flex items-center justify-center w-16 bg-indigo-600 text-white text-sm font-medium rounded-l-md"
              >
                {{ item.filename.split('.')[item.filename.split('.').length - 1] }}
              </div>
              <div
                class="flex-1 flex items-center justify-between border-t border-r border-b border-gray-200 bg-white rounded-r-md truncate"
              >
                <span
                  class="text-gray-900 font-medium px-4 py-2 text-sm truncate"
                >
                  {{ item.filename }}
                </span>
                <div class="flex-shrink-0 pr-2">
                  <UButton
                    v-if="item.filename.split('.')[item.filename.split('.').length - 1] === 'pdf'"
                    icon="i-heroicons-solid-eye"
                    color="indigo"
                    variant="ghost"
                    @click="viewFile(item.id)"
                  />
                  <UButton
                    icon="i-heroicons-solid-download"
                    color="indigo"
                    variant="ghost"
                    @click="donwloadFile(item.id, item.filename)"
                  />
                </div>
              </div>
            </li>
          </ul>
        </div>
      </UCard>
      <UModal v-model="isOpenViewer" class="z-[9999]" >
          <div class="p-4">
            <iframe :src="urlPDF" frameborder="0" width="100%" height="800px" />
          </div>
        </UModal>
    </template>
  </SharedModalComponent>
</template>
