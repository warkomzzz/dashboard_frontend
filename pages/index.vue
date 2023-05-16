<template>
  <div
    class="w-full flex flex-wrap gap-4 mt-4"
  >
    <div v-if="!deviceStore.getSelectedUserDevice">
      {{ msg }} Seleccione un dispositivo
    </div>
    <div v-else class="w-full flex-column ">
      <Card class="pt-1">
        <template #main>
          <h1 class="text-2xl text-center text-gray-500 dark:text-white font-bold">
            {{ deviceStore.getSelectedUserDevice.plantName }}
          </h1>
        </template>
      </Card>
      <div class="w-full flex flex-wrap gap-4 mt-4">
        <div
          v-for="widget in deviceStore.getSelectedUserDevice.template.widgets"
          :key="widget"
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

<script setup>
import rtnumberchart from '~/components/widgets/charts/AdminChart.vue'
import indicatorWidget from '~/components/widgets/indicator/index.vue'
import switchwidget from '~/components/widgets/switch/index.vue'
import buttonwidget from '~/components/widgets/button/index.vue'
import { useDevicesStore } from '~~/store/devices'

const deviceStore = useDevicesStore()

definePageMeta({
  title: 'Dashboard',
  description: 'Dashboard page',
  middleware: ['authentication']
})

const fixWidget = (widget) => {
  const widgetCopy = JSON.parse(JSON.stringify(widget))
  widgetCopy.selectedDevice.dId = deviceStore.getSelectedUserDevice.dId
  widgetCopy.selectedDevice.name = deviceStore.getSelectedUserDevice.name
  widgetCopy.selectedDevice.plantId = deviceStore.getSelectedUserDevice.plantId

  if (widgetCopy.widget === 'numberchart') {
    widgetCopy.demo = false
  }

  return widgetCopy
}
</script>
