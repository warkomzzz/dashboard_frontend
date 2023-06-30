<template>
  <FileComponent :files="manuals" title="Manuales"/>
</template>

<script lang="ts" setup>
import { useFile } from '~~/composables/useFile';
definePageMeta({
  middleware: ['authentication'],
})

const route = useRoute()

useHead({
  title: 'Manuales',
  meta: [ { name: 'description', content: 'En esta seccion podrás ver los manuales clasificados por las distintas categorias exitentes en su planta.' },
          { name: 'keywords', content: 'Manuales, electrónica, IoT, ingelsa chile' },
        ],
  htmlAttrs: { lang: 'es_CL' },
  link: [ { rel: 'canonical', href: `${useRuntimeConfig().siteUrl}${route.fullPath}`}]
})

const { manuals } = useFile()

</script>
