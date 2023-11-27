<script setup lang="ts">
import { IconArrowBack, IconChevronDown } from '@tabler/icons-vue'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue'
import { File } from '@/interfaces/files'
import CardContainer from '@/components/shared/CardContainer.vue'
import { useFile } from '~~/composables/useFile'
import BaseButton from '@/components/shared/BaseButton.vue'
import Toastify from 'toastify-js'
import 'toastify-js/src/toastify.css'

interface Props {
  files: File[] | [] | undefined
  title?: string
  loading: boolean
}
const props = defineProps<Props>()
const { fileDownloadMutation } = useFile()

const categories = computed(() => {
  return Array.from(new Set(props.files?.map((item: any) => item.category)))
})

const categoriesFilter = (index: number) => {
  return props.files?.filter(
    (item: any) => item.category === categories.value[index],
  )
}

const subcategories = (index: number) => {
  return Array.from(
    new Set(categoriesFilter(index)?.map((item: any) => item.subName)),
  )
}

const subCategoryFilter = (indexCat: number, indexSub: number) => {
  return props.files?.filter(
    (item: File) => item.subName === subcategories(indexCat)[indexSub],
  )
}

const loading = ref(false)

watch(() => loading.value, (value) => {
  if (value) {
    Toastify({
      duration: 5000,
      gravity: 'top',
      position: 'center',
      node: (() => {
        const node = document.createElement('div')
        node.classList.add(
          'flex',
          'items-center',
          'gap-2',
        )
        node.innerHTML = `
          <svg
            class="animate-spin -ml-1 mr-3 h-5 w-5 text-primary dark:text-whiteContent"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24">
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4">
              </circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0
                5.373 0 12h4zm2 5.291A7.962 7.962
                0 014 12H0c0 3.042 1.135 5.824
                3 7.938l3-2.647z">
              </path>
          </svg>
          <div class="flex flex-col">
            <span class="text-sm font-bold">Descargando...</span>
            <span class="text-xs">Por favor espere</span>
          </div>
        `
        return node
      })(),
      stopOnFocus: true,
      style: {
        borderRadius: '10px',
      }
    }).showToast()
  }
})

const donwloadFile = async (id: string, filename: string) => {
  try {
    loading.value = true
    const res = await fileDownloadMutation.mutateAsync(id)
    const url = window.URL.createObjectURL(new Blob([res]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', filename)
    document.body.appendChild(link)
    link.click()
    loading.value = false
  } catch (error) {
    loading.value = false

    Toastify({
      duration: 5000,
      gravity: 'top',
      position: 'center',
      node: (() => {
        const node = document.createElement('div')
        node.classList.add(
          'flex',
          'items-center',
          'gap-2',
        )
        node.innerHTML = `
          <svg
            class="animate-spin -ml-1 mr-3 h-5 w-5 text-primary dark:text-whiteContent"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24">
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4">
              </circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0
                5.373 0 12h4zm2 5.291A7.962 7.962
                0 014 12H0c0 3.042 1.135 5.824
                3 7.938l3-2.647z">
              </path>
          </svg>
          <div class="flex flex-col">
            <span class="text-sm font-bold">Error en la descarga</span>
            <span class="text-xs">Hubo un error en la descarga, por favor intente mas tarde</span>
          </div>
        `
        return node
      })(),
      stopOnFocus: true,
      style: {
        borderRadius: '10px',
      }
    }).showToast()
  }
}
</script>

<template>
  <div>
    <div class="flex gap-2">
      <BaseButton
        class="my-4 py-1 px-3 flex items-center"
        @click="$router.back()"
      >
        <template #name>
          <IconArrowBack class="w-6 h-6" />
          <span class="ml-2">Volver</span>
        </template>
      </BaseButton>
    </div>
    <h2
      class="text-center text-lg font-bold text-primary dark:text-whiteContent mb-4"
    >
      {{ props.title?.toUpperCase() }}
    </h2>

    <div
      v-if="props.files && props.files?.length > 0"
      class="mx-auto w-full max-w-3xl rounded-2xl dark:bg-darkCard bg-white p-2"
    >
      <Disclosure
        v-for="(category, idx) in categories"
        :key="category"
        v-slot="{ open }"
        as="div"
        class="my-2"
      >
        <DisclosureButton
          class="flex w-full justify-between rounded-lg bg-whiteContent dark:bg-darkContent px-4 py-2 text-left text-sm font-medium text-primary dark:text-whiteContent hover:bg-whiteContent/70 focus:outline-none focus-visible:ring focus-visible:ring-purple-500/75"
        >
          <span>{{ category }}</span>
          <IconChevronDown
            :size="20"
            :class="open ? 'rotate-180 transform' : ''"
          />
        </DisclosureButton>
        <DisclosurePanel
          class="dark:bg-darkContent/50 bg-whiteContent/50 rounded-lg"
        >
          <Disclosure
            v-for="(item, index) in subcategories(idx)"
            :key="item"
            v-slot="{ open }"
          >
            <DisclosureButton
              class="flex w-full dark:bg-darkContent/80 bg-whiteContent/80 justify-between rounded-lg mt-2 px-4 py-2 text-left text-sm font-medium text-[#9ca3af] dark:hover:bg-[#1f2937] hover:bg-gray-200 focus:outline-none focus-visible:ring focus-visible:ring-opacity-75"
            >
              <span class="ml-3">{{ item }}</span>
              <IconChevronDown
                :size="20"
                :class="open ? 'rotate-180 transform' : ''"
              />
            </DisclosureButton>
            <DisclosurePanel as="ul" class="px-4 pb-2 pt-4 text-sm">
              <li
                v-for="file in subCategoryFilter(idx, index)"
                :key="file._id"
                class="pl-8 text-ellipsis overflow-clip mb-1"
              >
                <button
                  class="flex text-start items-center"
                  :disabled="loading"
                  @click="donwloadFile(file._id, file.filename)"
                >
                  <img
                    v-if="file.filename.includes('pdf')"
                    src="@/static/img/pdf.svg"
                    class="mr-1"
                    width="20"
                    alt="PDF"
                  />
                  <img
                    v-else-if="
                      file.filename.includes('xlsx') ||
                      file.filename.includes('xls')
                    "
                    src="@/static/img/excel.svg"
                    class="mr-1"
                    width="20"
                    alt="Excel"
                  />
                  <img
                    v-else-if="file.filename.includes('csv')"
                    src="@/static/img/csv.svg"
                    class="mr-1"
                    width="20"
                    alt="CSV"
                  />
                  <img
                    v-else-if="file.filename.includes('txt')"
                    src="@/static/img/txt.svg"
                    class="mr-1"
                    width="20"
                    alt="TXT"
                  />
                  <img
                    v-else-if="file.filename.includes('docx')"
                    src="@/static/img/word.svg"
                    class="mr-1"
                    width="20"
                    alt="Word"
                  />
                  <img
                    v-else-if="file.filename.includes('exe')"
                    src="@/static/img/exe.svg"
                    class="mr-1"
                    width="20"
                    alt="EXE"
                  />
                  <img
                    v-else-if="file.filename.includes('xml')"
                    src="@/static/img/xml.svg"
                    class="mr-1"
                    width="20"
                    alt="XML"
                  />
                  <img
                    v-else-if="file.filename.includes('ppt')"
                    src="@/static/img/ppt.svg"
                    class="mr-1"
                    width="20"
                    alt="PPT"
                  />
                  <img
                    v-else
                    src="@/static/img/unknow.svg"
                    class="mr-1"
                    width="20"
                    alt="Unknown"
                  />
                  <span
                    class="hover:underline active:text-whiteContent dark:text-whiteContent/80 text-primary text-xs font-bold"
                    :class="loading ? 'hover:no-underline cursor-wait' : ''"
                  >
                    {{ file.filename }}
                  </span>
                </button>
              </li>
            </DisclosurePanel>
          </Disclosure>
        </DisclosurePanel>
      </Disclosure>
    </div>
    <CardContainer v-else class="max-w-3xl mx-auto">
      <template #main>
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
            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              <polygon
                style="fill: #8b8892"
                points="221.633,58.851 195.072,58.851 243.21,145.999 443.265,145.999 443.265,130.327 443.265,58.851 "
              ></polygon>
              <polygon
                style="fill: #ffb74d"
                points="261.703,114.659 221.635,42.108 220.559,40.164 0,40.164 0,378.891 310.443,378.891 443.27,378.891 443.27,275.528 443.27,271.165 443.27,114.659 "
              ></polygon>
              <polygon
                style="fill: #ffa91e"
                points="261.703,114.659 221.635,42.108 221.635,378.891 310.443,378.891 443.27,378.891 443.27,275.528 443.27,271.165 443.27,114.659 "
              ></polygon>
              <path
                style="fill: #fd7052"
                d="M512,366.446c0,58.206-47.183,105.39-105.39,105.39c-0.251,0-0.502,0-0.752-0.01 c-28.471-0.188-54.246-11.681-73.095-30.205c-16.926-16.633-28.262-38.929-30.926-63.838c-0.397-3.719-0.616-7.502-0.616-11.336 c0-31.585,13.906-59.92,35.91-79.238c0.24-0.209,0.481-0.418,0.721-0.616c8.578-7.397,18.368-13.426,29.014-17.772 c12.047-4.9,25.201-7.658,38.992-7.742c0.251-0.01,0.502-0.01,0.752-0.01C464.818,261.067,512,308.24,512,366.446z"
              ></path>
              <path
                style="fill: #ff4f18"
                d="M512,366.446c0,58.206-47.183,105.39-105.39,105.39c-0.251,0-0.502,0-0.752-0.01V261.077 c0.251-0.01,0.502-0.01,0.752-0.01C464.818,261.067,512,308.24,512,366.446z"
              ></path>
              <polygon
                style="fill: #ffffff"
                points="428.025,367.475 456.161,395.601 433.991,417.772 405.864,389.635 376.265,419.235 354.105,397.064 383.694,367.475 355.567,339.338 377.728,317.178 405.854,345.294 405.864,345.304 435.453,315.715 457.614,337.886 "
              ></polygon>
              <polygon
                style="fill: #d9d8db"
                points="428.025,367.475 456.161,395.601 433.991,417.772 405.864,389.635 405.854,389.646 405.854,345.294 405.864,345.304 435.453,315.715 457.614,337.886 "
              ></polygon>
            </g>
          </svg>
          <h2 class="text-2xl text-center text-gray-500">
            No hay archivos en esta sección
          </h2>
        </div>
      </template>
    </CardContainer>
  </div>
</template>
