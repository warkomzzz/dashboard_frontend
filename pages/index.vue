<template>
  <div class="w-full flex flex-wrap gap-4 mt-4">
    <div
      v-if="pending"
      class="w-full h-[80vh] flex justify-center items-center"
    >
      <svg
        class="animate-spin-slow w-20 h-20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path
            d="M17.6566 12H21M3 12H6.34315M12 6.34342L12 3M12 21L12 17.6569"
            stroke="#ff9b29"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
          <path
            d="M16 8.00025L18.3642 5.63611M5.63629 18.364L8.00025 16M8.00022 8.00025L5.63608 5.63611M18.364 18.364L16 16"
            stroke="#0095FF"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
        </g>
      </svg>
    </div>
    <div v-else class="w-full flex-column">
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
import type { Widget } from '../interfaces/device'
import { useDevice } from '../composables/useDevice'
import rtnumberchart from '~/components/widgets/charts/AdminChart.vue'
import indicatorWidget from '~/components/widgets/indicator/IndicatorWidget.vue'
import switchwidget from '~/components/widgets/switch/index.vue'
import buttonwidget from '~/components/widgets/button/index.vue'

definePageMeta({
  title: 'Dashboard',
  description: 'Dashboard page',
  middleware: ['authentication'],
})
const { deviceSelected } = useDevice()
const array = ref<Widget[]>([])
const pending = ref(true)

setTimeout(() => {
  array.value = JSON.parse(
    JSON.stringify(deviceSelected.value?.template.widgets)
  )
  pending.value = false
}, 100)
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
