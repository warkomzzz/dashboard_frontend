<script setup lang="ts">
import draggabble from 'vuedraggable'
import { IconDragDrop } from '@tabler/icons-vue'
import { Widget } from '~/interfaces/device'
import { useDevice } from '~/composables/useDevice'
import rtnumberchart from '~/components/iot/widgets/charts/AdminChart.vue'
import MultiChart from '~~/components/iot/widgets/charts/MultiChart.vue'
import indicatorWidget from '~/components/iot/widgets/indicator/IndicatorWidget.vue'
import SwitchWidget from '~/components/iot/widgets/switch/SwitchWidget.vue'
import ButtonWidgetComponent from '~/components/iot/widgets/button/ButtonWidgetComponent.vue'
import CardContainer from '@/components/shared/CardContainer.vue'
import { useMqtt } from '@/composables/useMqtt'

definePageMeta({
  layout: 'iot',
  middleware: ['authentication', 'has-iot'],
})

useHead({
  title: 'IoT',
  meta: [
    {
      name: 'description',
      content:
        'En esta pagina podrá visualizar su servicio de telemetria contratado en tiempo real',
    },
    {
      name: 'keywords',
      content: 'Telemetría, electrónica, IoT, ingelsa chile',
    },
  ],
})

const { startMqttClient, client } = useMqtt()

const { deviceSelected } = useDevice()
const array = ref<Widget[]>()

onMounted(() => {
  startMqttClient()
})

onUnmounted(() => {
  eventBus.off('mqtt-send')
  client.value!.end(false, () => {
    console.log('MQTT client disconnected')
  })
})

watch(
  () => deviceSelected.value?.template.widgets,
  () => {
    array.value = deviceSelected.value?.template.widgets.filter((w) => !w.multi)
  },
  { immediate: true }
)

const fixWidget = (widget: Widget) => {
  const widgetCopy = JSON.parse(JSON.stringify(widget))
  widgetCopy.selectedDevice.dId = deviceSelected.value?.dId
  widgetCopy.selectedDevice.name = deviceSelected.value?.name
  widgetCopy.selectedDevice.plantId = deviceSelected.value?.plantId

  if (
    widgetCopy.widget === 'numberchart' ||
    widgetCopy.widget === 'multinumberchart'
  ) {
    widgetCopy.demo = false
  }

  return widgetCopy
}
</script>

<template>
  <div class="w-full flex flex-wrap gap-4">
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
            <MultiChart
              v-if="widget.widget === 'multinumberchart'"
              :config="fixWidget(widget)"
              :widgets="widget.array"
            />
            <indicatorWidget
              v-if="widget.widget === 'indicator'"
              :config="fixWidget(widget)"
            />
            <SwitchWidget v-if="widget.widget === 'switch'" :config="widget" />
            <ButtonWidgetComponent
              v-if="widget.widget === 'button'"
              :config="fixWidget(widget)"
            />
          </div>
        </template>
      </draggabble>
    </div>
  </div>
</template>
