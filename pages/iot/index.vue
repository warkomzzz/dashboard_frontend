<template>
  <div class="w-full flex flex-wrap gap-4 mt-4">
    <div class="w-full flex-column">
      <CardContainer class="pt-1">
        <template #main>
          <h1
            class="text-2xl text-center text-gray-500 dark:text-white font-bold"
          >
            {{ deviceSelected?.plantName }}
          </h1>
        </template>
      </CardContainer>
      <draggabble
        v-model="array"
        tag="div"
        class="w-full flex flex-wrap gap-4 mt-4"
        item-key="variable"
        handle=".handle"
      >
        <template #item="{ element: widget }">
          <div class="min-w-[300px] flex-1 relative" :class="widget.width">
            <IconDragDrop
              class="handle absolute top-3 left-3 z-50 cursor-move"
            />
            <rtnumberchart
              v-if="widget.widget === 'numberchart'"
              :config="fixWidget(widget)"
            />
            <indicatorWidget
              v-if="widget.widget === 'indicator'"
              :config="fixWidget(widget)"
            />
            <switchwidget v-if="widget.widget === 'switch'" :config="widget" />
            <buttonwidget
              v-if="widget.widget === 'button'"
              :config="fixWidget(widget)"
            />
          </div>
        </template>
      </draggabble>
    </div>
  </div>
</template>

<script setup lang="ts">
import draggabble from 'vuedraggable'
import { IconDragDrop } from '@tabler/icons-vue'
import { Widget } from '~/interfaces/device'
import { useDevice } from '~/composables/useDevice'
import rtnumberchart from '~/components/iot/widgets/charts/AdminChart.vue'
import indicatorWidget from '~/components/iot/widgets/indicator/IndicatorWidget.vue'
import switchwidget from '~/components/iot/widgets/switch/index.vue'
import buttonwidget from '~/components/iot/widgets/button/index.vue'

definePageMeta({
  layout: 'iot',
  middleware: ['authentication', 'has-iot'],
})

const route = useRoute()

useHead({
  title: 'IoT',
  meta: [ { name: 'description', content: 'En esta pagina podrá visualizar su servicio de telemetria contratado en tiempo real' },
          { name: 'keywords', content: 'Telemetría, electrónica, IoT, ingelsa chile' },
        ],
  htmlAttrs: { lang: 'es_CL' },
  link: [ { rel: 'canonical', href: `${useRuntimeConfig().siteUrl}${route.fullPath}`}]
})

const { deviceSelected } = useDevice()
const array = ref<Widget[]>()

watch(
  () => deviceSelected.value?.template.widgets,
  () => {
    array.value = deviceSelected.value?.template.widgets
  },
  { immediate: true }
  )

const fixWidget = (widget: Widget) => {
  const widgetCopy = JSON.parse(JSON.stringify(widget))
  widgetCopy.selectedDevice.dId = deviceSelected.value?.dId
  widgetCopy.selectedDevice.name = deviceSelected.value?.name
  widgetCopy.selectedDevice.plantId = deviceSelected.value?.plantId

  if (widgetCopy.widget === 'numberchart') {
    widgetCopy.demo = false
  }

  return widgetCopy
}
</script>
