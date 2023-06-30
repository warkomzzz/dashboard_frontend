<template>
  <FileComponent :files="documents" title="Documentos"/>
</template>

<script lang="ts" setup>
import { useFile } from '~~/composables/useFile';

definePageMeta({
  middleware: ['authentication'],
})

const route = useRoute()

useHead({
  title: 'Documentos',
  meta: [ { name: 'description', content: 'En esta seccion podrás ver los documentos clasificados por las distintas categorias exitentes en su planta.' },
          { name: 'keywords', content: 'Documentos, electrónica, IoT, ingelsa chile' },
        ],
  htmlAttrs: { lang: 'es_CL' },
  link: [ { rel: 'canonical', href: `${useRuntimeConfig().siteUrl}${route.fullPath}`}]
})

const { documents } = useFile()

</script>
