<script setup lang="ts">
import { IconArrowBack } from '@tabler/icons-vue';
import { IconPdf } from '@tabler/icons-vue';
import { BaseButton } from '~~/components/shared';

definePageMeta({
  middleware: ['authentication', 'demo'],
  layout: 'default',
})

const { presentations, fileDownloadSupervisorMutation, fileDownloadMutation } = useFile()
const { $toast } = useNuxtApp()
const loading = ref(false)

watch(() => loading.value, (value) => {
  if (value) {
    $toast({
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
    })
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

    $toast({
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
    })
  }
}
</script>

<template>

  <div class="flex flex-col justify-center">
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
    <section class="flex flex-col items-center justify-center mb-4">
      <img
          src="https://res.cloudinary.com/dwnzoup02/image/upload/v1683226647/assets_project/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.png"
          width="100"
          height="100"
          alt="Ingelsa Logo"
        />
      <h1 class="text-2xl md:text-4xl font-bold mb-4 text-primary dark:text-whiteContent text-center">Bienvenido a Ingelsa</h1>

      <video id="videoPlayer" controls loop autoplay class="max-w-4xl w-full rounded-md mt-2">
        <source :src="`${config.BASE_URL_API}/videos/INGELSA_PRESENTACION_VIDEO (COMPLETA).mp4`" type="video/mp4" />
      </video>
      <div>
        <h2 class="text-md text-center text-primary my-2">Puedes descargar nuestras presentaciones para mayor información.</h2>
        <ul class="flex flex-col sm:flex-row gap-2 justify-around w-full">
          <li v-for="(item, index) in presentations" :key="index" class="flex items-center gap-2 rounded-full p-2 bg-white/50 dark:bg-darkCard cursor-pointer hover:bg-slate-300 dark:hover:bg-slate-700" @click="donwloadFile(item._id, item.filename)">
            <IconPdf class="w-4 h-4 text-primary dark:text-whiteContent"/>
            <span class="text-xs text-primary dark:text-whiteContent">
              {{ item.filename }}
            </span>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
