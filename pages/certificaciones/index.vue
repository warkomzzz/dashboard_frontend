<template>
  <FileComponent :files="certifications" title="Certificaciones"/>
</template>

<script lang="ts" setup>
import { useFile } from '@/composables/useFile';

definePageMeta({
  middleware: ['authentication'],
})

const route = useRoute()

useHead({
  title: 'Certificaciones',
  meta: [ { name: 'description', content: 'En esta seccion podrás ver las certificaciones clasificados por las distintas categorias exitentes en su planta.' },
          { name: 'keywords', content: 'Certificaciones, electrónica, IoT, ingelsa chile' },
        ],
  htmlAttrs: { lang: 'es_CL' },
  link: [ { rel: 'canonical', href: `${useRuntimeConfig().siteUrl}${route.fullPath}`}]
})

const { certifications } = useFile()
</script>
