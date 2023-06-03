<template>
  <div
    class="w-full flex flex-wrap gap-4 mt-4"
  >
    <div v-if="!deviceSelected">
      Seleccione un dispositivo
    </div>
    <div class="w-full flex-column ">
      <Card class="pt-1">
        <template #main>
          <h1 class="text-2xl text-center text-gray-500 dark:text-white font-bold">
            {{ deviceSelected?.plantName }}
          </h1>
        </template>
      </Card>
      <div class="w-full flex flex-wrap gap-4 mt-4">
        <div
          v-for="widget in deviceSelected?.template.widgets"
          :key="widget.variable"
          class="min-w-[300px] flex-1"
          :class="widget.width"
        >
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
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Widget } from '../interfaces/device';
import { useDevice } from '../composables/useDevice';
import rtnumberchart from '~/components/widgets/charts/AdminChart.vue'
import indicatorWidget from '~/components/widgets/indicator/index.vue'
import switchwidget from '~/components/widgets/switch/index.vue'
import buttonwidget from '~/components/widgets/button/index.vue'

definePageMeta({
  title: 'Dashboard',
  description: 'Dashboard page',
  middleware: ['authentication']
})
const { deviceSelected } = useDevice()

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
