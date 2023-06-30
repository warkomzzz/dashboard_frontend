<template>
  <FileComponent :files="plans" title="Planos"/>
</template>

<script lang="ts" setup>
import { useFile } from '../../composables/useFile';

definePageMeta({
  middleware: ['authentication'],
})

const route = useRoute()

useHead({
  title: 'Planos',
  meta: [ { name: 'description', content: 'En esta seccion podrás ver los planos clasificados por las distintas categorias exitentes en su planta.' },
          { name: 'keywords', content: 'Planos, electrónica, IoT, ingelsa chile' },
        ],
  htmlAttrs: { lang: 'es_CL' },
  link: [ { rel: 'canonical', href: `${useRuntimeConfig().siteUrl}${route.fullPath}`}]
})

const { plans } = useFile()
</script>
