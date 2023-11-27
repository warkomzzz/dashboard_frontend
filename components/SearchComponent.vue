<script setup lang="ts">
import { IconSearch, IconDownload } from '@tabler/icons-vue';
import CardContainer from '@/components/shared/CardContainer.vue';
import BaseButton from '@/components/shared/BaseButton.vue';
import {} from '@/composables/useAuth';
import { File } from '@/interfaces/files';
import InputComponent from '@/components/shared/InputComponent.vue';
import Toastify from 'toastify-js'
import 'toastify-js/src/toastify.css'

const { fileDownloadMutation } = useFile();
const search = ref('');
const loading = ref(false);
let timeout: any;
const fileSearched = ref<File[]>();
const { user } = useAuth();

const searchFiles = () => {
  if (search.value === '') {
    return (fileSearched.value = []);
  }

  clearInterval(timeout);
  timeout = setTimeout(async () => {
    if (search.value === '') {
      return (fileSearched.value = []);
    }
    const response = await $fetch<File[]>(
      `${config.BASE_URL_API}/files/users/search/query`,
      {
        headers: {
          Authorization: `Bearer ${user.value.token}`,
        },
        query: {
          query: search.value,
        },
      },
    );
    fileSearched.value = response;
  }, 1000);
};

const isOpen = ref(false);

function closeModal() {
  isOpen.value = false;
}

function openModal() {
  isOpen.value = true;
}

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
    loading.value = true;
    const res = await fileDownloadMutation.mutateAsync(id);
    const url = window.URL.createObjectURL(new Blob([res]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    loading.value = false;
  } catch (error) {
    loading.value = false;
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
};
</script>

<template>
  <BaseButton class="flex items-center gap-2 self-start" @click="openModal">
    <template #name>
      <IconSearch :size="20" />
      <span> Buscar </span>
    </template>
  </BaseButton>
  <SharedModalComponent :is-open="isOpen" :close-modal="closeModal">
    <template #main>
      <CardContainer title="Busqueda de archivos">
        <template #main>
          <InputComponent
            v-model="search"
            id="search"
            class="w-full"
            type="text"
            form-type="input"
            placeholder="Escriba el nombre del archivo a buscar"
            required
            :icon="IconSearch"
            @input="searchFiles"
          />
          <div v-if="fileSearched && fileSearched.length > 0" class="mt-4">
            <ul class="grid grid-cols-1 gap-4">
              <li
                v-for="item in fileSearched"
                :key="item._id"
                class="col-span-1 flex shadow-sm rounded-md"
              >
                <div
                  class="flex-shrink-0 flex items-center justify-center w-16 bg-indigo-600 text-white text-sm font-medium rounded-l-md"
                >
                  {{ item.filename.split('.')[1] }}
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
                    <button
                      type="button"
                      class="w-8 h-8 inline-flex items-center justify-center text-gray-400 hover:text-gray-600"
                      :disabled="loading"
                      @click="donwloadFile(item._id, item.filename)"
                    >
                      <IconDownload :size="20" />
                    </button>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </template>
      </CardContainer>
    </template>
  </SharedModalComponent>
</template>
