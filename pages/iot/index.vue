<script setup lang="ts">
import draggabble from 'vuedraggable'
import { IconDragDrop } from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import { Widget } from '@/interfaces/device'
import { useDevice } from '@/composables/useDevice'
import rtnumberchart from '@/components/iot/widgets/charts/AdminChart.vue'
import MultiChart from '@/components/iot/widgets/charts/MultiChart.vue'
import indicatorWidget from '@/components/iot/widgets/indicator/IndicatorWidget.vue'
import SwitchWidget from '@/components/iot/widgets/switch/SwitchWidget.vue'
import ButtonWidgetComponent from '@/components/iot/widgets/button/ButtonWidgetComponent.vue'
import CardContainer from '@/components/shared/CardContainer.vue'


definePageMeta({
  layout: 'iot',
  middleware: ['authentication', 'has-iot'],
})

const width = ref('col-span-2')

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

const { deviceSelected } = useDevice()
const array = ref<Widget[]>()

watch(
  () => deviceSelected.value?.template?.widgets,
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

const { socket } = useSocket()

onUnmounted(() => {
  socket.disconnect()
})

</script>

<template>
  <div class="w-full flex flex-col">
    <CardContainer class="pt-1">
      <template #main>
        <h1
          class="text-2xl text-center text-gray-500 dark:text-white font-bold"
        >
          {{ deviceSelected?.client.plants[0].name }}
        </h1>
      </template>
    </CardContainer>
    <draggabble
      v-model="array"
      tag="div"
      class="w-full grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-6 gap-4 mt-4"
      item-key="variable"
      handle=".handle"
    >
      <template #item="{ element: widget }">
        <div
          class="relative"
          :class="
            widget.widget === 'numberchart' ||
            widget.widget === 'multinumberchart'
              ? width
              : widget.widget === 'button'
              ? 'col-span-2'
              : widget.widget === 'video'
              ? 'col-span-2 xl:col-start-2 xl:col-span-4'
              : null
          "
        >
          <IconDragDrop class="handle absolute top-3 left-3 z-50 cursor-move" />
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
          <IotWidgetsVideoWidget
            v-if="widget.widget === 'video'"
            :config="fixWidget(widget)"
          />
        </div>
      </template>
      >
    </draggabble>
  </div>
</template>
