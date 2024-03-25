<script setup lang="ts">
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue'
import type { File } from '@/interfaces/files'

interface Props {
  files: File[] | [] | undefined
  title?: string
  loading: boolean
}

const props = defineProps<Props>()
const toast = useToast()
const urlPDF = ref('')
const isOpen = ref(false)
const { fileDownloadMutation } = useFile('download')

const categories = computed(() => {
  return Array.from(new Set(props.files?.map((item: File) => item.category)))
})

function categoriesFilter(index: number) {
  return props.files?.filter(
    (item: File) => item.category === categories.value[index],
  )
}

function subcategories(index: number) {
  return Array.from(
    new Set(categoriesFilter(index)?.map((item: File) => item.subCategory)),
  )
}

function subCategoryFilter(indexCat: number, indexSub: number) {
  return props.files?.filter(
    (item: File) => item.subCategory === subcategories(indexCat)[indexSub],
  )
}

const loading = ref(false)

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
    isOpen.value = true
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

async function downloadFile(id: string, filename: string) {
  try {
    loading.value = true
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
    const res = await fileDownloadMutation.mutateAsync(id)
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
  <div>
    <UButton
      variant="solid"
      color="white"
      class="flex items-center self-start mt-2 gap-2"
      icon="i-heroicons-solid-arrow-left"
      @click="$router.back()"
    >
      Volver
    </UButton>

    <div v-if="props.loading" class="flex w-full justify-center mt-20">
      <SharedLoaderComponent />
    </div>
    <UCard v-else class="max-w-7xl mx-auto my-10 dark:bg-darkCard">
      <template #header>
        <h2
          class="text-left text-lg font-bold dark:text-whiteContent text-grayColor"
        >
          {{ props.title?.toUpperCase() }}
        </h2>
      </template>
      <div
        v-if="props.files && props.files?.length > 0"
      >
        <Disclosure
          v-for="(category, idx) in categories"
          :key="category"
          v-slot="{ open }"
          as="div"
          class="my-2"
        >
          <DisclosureButton
            class="flex w-full justify-between items-center rounded-lg bg-whiteContent dark:bg-darkContent px-4 py-2 text-left text-sm font-medium text-primary dark:text-whiteContent hover:bg-whiteContent/70 focus:outline-none focus-visible:ring focus-visible:ring-purple-500/75"
          >
            <div class="inline-flex gap-2 items-center text-grayColor dark:text-whiteContent">
              <UIcon name="i-heroicons-solid-folder" class="w-7 h-7" />
              <span>{{ category }}</span>
            </div>
            <UIcon
              :name="open ? 'i-heroicons-minus-small-20-solid' : 'i-heroicons-plus-small-20-solid'"
              class="w-7 h-7 text-grayColor dark:text-whiteContent"
            />
          </DisclosureButton>
          <DisclosurePanel
            class="dark:bg-darkContent/50 bg-whiteContent/50 rounded-lg"
          >
            <Disclosure
              v-for="(item, index) in subcategories(idx)"
              :key="item"
              v-slot="{ open: openSub }"
            >
              <DisclosureButton
                class="flex w-full dark:bg-darkContent/80 bg-whiteContent/80 justify-between rounded-lg mt-2 px-4 py-2 text-left text-sm font-medium text-[#9ca3af] dark:hover:bg-[#1f2937] hover:bg-gray-200 focus:outline-none focus-visible:ring focus-visible:ring-opacity-75"
              >
                <div class="inline-flex items-center ml-4">
                  <UIcon name="i-heroicons-solid-folder" class="w-7 h-7 mr-2" />
                  <span>{{ item }}</span>
                </div>
                <UIcon
                  :name="openSub ? 'iheroicons-minus-small-20-solid' : 'i-heroicons-plus-small-20-solid'"
                  class="w-7 h-7"
                />
              </DisclosureButton>
              <DisclosurePanel as="ul" class="px-4 pb-2 pt-4 text-sm">
                <li
                  v-for="file in subCategoryFilter(idx, index)"
                  :key="file.id"
                  class="pl-8 text-ellipsis overflow-clip mb-1 flex items-center justify-between"
                >
                  <button
                    class="flex text-start items-center"
                    :disabled="loading"
                    @click="downloadFile(file.id, file.filename)"
                  >
                    <UIcon
                      name="i-mingcute-file-fill"
                      class="w-5 h-5 mr-2"
                    />
                    <span
                      class="hover:underline text-grayColor active:text-whiteContent dark:text-whiteContent/80 text-sm truncate"
                      :class="loading ? 'hover:no-underline cursor-wait' : ''"
                    >
                      {{ file.filename }}
                    </span>
                  </button>
                  <div>
                    <UButton
                      v-if="file.filename.split('.')[file.filename.split('.').length - 1] === 'pdf'"
                      icon="i-heroicons-solid-eye"
                      variant="solid"
                      color="white"
                      @click="viewFile(file.id)"
                    />
                    <UButton
                      icon="i-heroicons-solid-download"
                      variant="solid"
                      color="white"
                      class="ml-1"
                      @click="downloadFile(file.id, file.filename)"
                    />
                  </div>
                </li>
              </DisclosurePanel>
            </Disclosure>
          </DisclosurePanel>
        </Disclosure>
        <UModal v-model="isOpen" class="w-full h-full">
          <div class="p-4">
            <iframe :src="urlPDF" frameborder="0" width="100%" height="500px" />
          </div>
        </UModal>
      </div>

      <div v-else class="max-w-3xl mx-auto">
        <div class="flex flex-col items-center gap-4 justify-center h-[50vh]">
          <svg
            id="Layer_1"
            height="60%"
            width="60%"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 512 512"
            xml:space="preserve"
            fill="#000000"
          >
            <g id="SVGRepo_bgCarrier" stroke-width="0" />
            <g
              id="SVGRepo_tracerCarrier"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <g id="SVGRepo_iconCarrier">
              <polygon
                style="fill: #8b8892"
                points="221.633,58.851 195.072,58.851 243.21,145.999 443.265,145.999 443.265,130.327 443.265,58.851 "
              />
              <polygon
                style="fill: #ffb74d"
                points="261.703,114.659 221.635,42.108 220.559,40.164 0,40.164 0,378.891 310.443,378.891 443.27,378.891 443.27,275.528 443.27,271.165 443.27,114.659 "
              />
              <polygon
                style="fill: #ffa91e"
                points="261.703,114.659 221.635,42.108 221.635,378.891 310.443,378.891 443.27,378.891 443.27,275.528 443.27,271.165 443.27,114.659 "
              />
              <path
                style="fill: #fd7052"
                d="M512,366.446c0,58.206-47.183,105.39-105.39,105.39c-0.251,0-0.502,0-0.752-0.01 c-28.471-0.188-54.246-11.681-73.095-30.205c-16.926-16.633-28.262-38.929-30.926-63.838c-0.397-3.719-0.616-7.502-0.616-11.336 c0-31.585,13.906-59.92,35.91-79.238c0.24-0.209,0.481-0.418,0.721-0.616c8.578-7.397,18.368-13.426,29.014-17.772 c12.047-4.9,25.201-7.658,38.992-7.742c0.251-0.01,0.502-0.01,0.752-0.01C464.818,261.067,512,308.24,512,366.446z"
              />
              <path
                style="fill: #ff4f18"
                d="M512,366.446c0,58.206-47.183,105.39-105.39,105.39c-0.251,0-0.502,0-0.752-0.01V261.077 c0.251-0.01,0.502-0.01,0.752-0.01C464.818,261.067,512,308.24,512,366.446z"
              />
              <polygon
                style="fill: #ffffff"
                points="428.025,367.475 456.161,395.601 433.991,417.772 405.864,389.635 376.265,419.235 354.105,397.064 383.694,367.475 355.567,339.338 377.728,317.178 405.854,345.294 405.864,345.304 435.453,315.715 457.614,337.886 "
              />
              <polygon
                style="fill: #d9d8db"
                points="428.025,367.475 456.161,395.601 433.991,417.772 405.864,389.635 405.854,389.646 405.854,345.294 405.864,345.304 435.453,315.715 457.614,337.886 "
              />
            </g>
          </svg>
          <h2 class="text-2xl text-center text-gray-500">
            No hay archivos en esta sección
          </h2>
        </div>
      </div>
    </UCard>
  </div>
</template>
