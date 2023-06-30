<template>
  <FileComponent :files="respaldos" title="Respaldos"/>
</template>

<script lang="ts" setup>
import { useFile } from '../../composables/useFile';

definePageMeta({
  middleware: ['authentication'],
})

const route = useRoute()

useHead({
  title: 'Respaldos',
  meta: [ { name: 'description', content: 'En esta seccion podrás ver los respaldos clasificados por las distintas categorias exitentes en su planta.' },
          { name: 'keywords', content: 'Respaldos, electrónica, IoT, ingelsa chile' },
        ],
  htmlAttrs: { lang: 'es_CL' },
  link: [ { rel: 'canonical', href: `${useRuntimeConfig().siteUrl}${route.fullPath}`}]
})

const { respaldos } = useFile()
</script>
