<script setup lang="ts">
import type { WidgetElement } from '@/interfaces/device'
import { useDevice } from '@/composables/useDevice'
import {
  AdminChart,
  ButtonWidgetComponent,
  ControlPanel,
  GaugeWidget,
  IndicatorPanel,
  IndicatorWidget,
  LevelChart,
  MultiChart,
  SliderWidget,
  SwitchWidget,
  ValueWidget,
  VideoWidget,
} from '@/components/iot/widgets'

definePageMeta({
  layout: 'iot',
  middleware: ['auth', 'has-iot'],
})

useHead({
  title: 'IoT',
})

const { deviceSelected, screenSelected } = useDevice()
const array = ref<WidgetElement[]>()
const indicators = ref<WidgetElement[]>()
watchEffect(() => {
  array.value = screenSelected.value?.widgets
  array.value = array.value?.filter(w => !w.isMulti)
  indicators.value = array.value?.filter(
    widget =>
      widget.widget === 'indicator'
      || widget.widget === 'singleButton'
      || widget.widget === 'valueIndicator',
  )
})

const devices = computed(() => {
  return Array.from(
    new Set(array.value?.map((item: WidgetElement) => item.device)),
  )
})
function deviceFilter(index: number) {
  let device = array.value?.filter(
    (item: WidgetElement) => item.device === devices.value[index],
  )

  const indicatorTypes = Array.from(
    new Set(
      indicatorFilter(index)?.map((arr: WidgetElement[] | undefined) =>
        arr?.map((item: WidgetElement) => item.type),
      ),
    ),
  )
  indicatorTypes.forEach((type) => {
    const indicators = indicatorFilter(index)?.filter(
      (item: any) => item.type === type,
    )

    indicators.forEach((arr: WidgetElement[] | undefined) => {
      arr?.forEach((indicator: WidgetElement, index: number) => {
        if (index > 0) {
          device = device?.filter(
            (item: WidgetElement) => item.variable !== indicator.variable,
          )
        }
      })
    })
  })
  return device
}

function indicatorFilter(index: number) {
  const indicatorsFilter = indicators.value?.filter(
    (item: WidgetElement) => item.device === devices.value[index],
  )
  const indicatorTypes = Array.from(
    new Set(indicatorsFilter?.map((item: WidgetElement) => item.type)),
  )
  const indicatorFixed = indicatorsFilter?.map((type) => {
    return fixWidget(type)
  })
  const indicatorFixedType = indicatorTypes.map((item: any) => {
    return indicatorFixed?.filter((indicator: any) => indicator.type === item)
  })
  return indicatorFixedType
}

function fixWidget(widget: WidgetElement): WidgetElement {
  const widgetCopy = JSON.parse(JSON.stringify(widget))
  widgetCopy.selectedDevice = {}
  widgetCopy.selectedDevice.dId = deviceSelected.value?.dId
  widgetCopy.selectedDevice.name = deviceSelected.value?.name
  widgetCopy.selectedDevice.plantId = deviceSelected.value?.plantId
  if (
    widgetCopy.widget === 'numberchart'
    || widgetCopy.widget === 'multinumberchart'
  )
    widgetCopy.demo = false

  return widgetCopy
}

function fixListWidget(widgets: WidgetElement[]): WidgetElement[] {
  return widgets.map((widget) => {
    return fixWidget(widget)
  })
}
</script>

<template>
  <div class="w-full flex flex-col">
    <!-- SCREEN column -->
    <div
      v-if="screenSelected?.type === 'column'"
      class="w-full grid grid-cols-4 sm:grid-cols-12 auto-rows-auto gap-4"
    >
      <div
        v-for="(deviceName, index) in devices"
        :key="deviceName"
        class="border-solid border-2 border-gray-300 dark:border-white rounded-xl p-2 px-4"
        :class="
          devices.length === 4
            ? 'col-span-4 sm:col-span-6 md:col-span-4 lg:col-span-3'
            : devices.length === 3
              ? 'col-span-4 sm:col-span-6 md:col-span-4'
              : devices.length === 2
                ? 'col-span-4 sm:col-span-6'
                : 'col-span-12'
        "
      >
        <h1
          class="text-lg font-bold text-gray-500 dark:text-white ml-4 text-center py-2"
        >
          {{ deviceName }}
        </h1>
        <!-- internal graphics -->
        <div>
          <div v-for="widget in deviceFilter(index)" :key="widget.variable">
            <div class="mb-2">
              <AdminChart
                v-if="widget.widget === 'numberchart'"
                :config="fixWidget(widget)"
              />
              <MultiChart
                v-if="widget.widget === 'multinumberchart'"
                :config="fixWidget(widget)"
                :widgets="widget.array"
              />
              <GaugeWidget
                v-if="widget.widget === 'gauge'"
                :config="fixWidget(widget)"
              />
              <LevelChart
                v-if="widget.widget === 'level'"
                :config="fixWidget(widget)"
              />
              <SliderWidget
                v-if="widget.widget === 'slider'"
                :config="fixWidget(widget)"
              />
              <ControlPanel
                v-if="widget.widget === 'ControlPanel'"
                :config="fixWidget(widget)"
              />
              <ValueWidget
                v-if="widget.widget === 'value'"
                :config="fixWidget(widget)"
              />
              <div v-for="(item, idx) in indicatorFilter(index)" :key="idx">
                <IndicatorPanel
                  v-if="widget.variable === item?.[0].variable"
                  :indicators="item ? item : []"
                />
              </div>
              <SwitchWidget
                v-if="widget.widget === 'switch'"
                :config="fixWidget(widget)"
              />
              <ButtonWidgetComponent
                v-if="widget.widget === 'button'"
                :config="fixWidget(widget)"
              />
              <VideoWidget
                v-if="widget.widget === 'video'"
                :config="fixWidget(widget)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-else
      class="w-full grid grid-cols-4 sm:grid-cols-12 auto-rows-auto gap-2"
    >
      <!-- SCREEN default? -->
      <div
        v-for="widget in array"
        :key="widget.variable"
        class="relative"
        :class="
          array!.length < 3 ? 'col-span-4 sm:col-span-6'
          : widget.widget === 'numberchart'
            || widget.widget === 'multinumberchart'
            ? 'col-span-4 sm:col-span-6 xl:col-span-4 row-span-3'
            : widget.widget === 'gauge' || widget.widget === 'level'
              ? 'col-span-4 sm:col-span-6  xl:col-span-4 row-span-2'
              : widget.widget === 'button'
                || widget.widget === 'value'
                || widget.widget === 'indicator'
                || widget.widget === 'switch'
                ? 'col-span-4 sm:col-span-3 xl:col-span-2 row-span-1'
                : widget.widget === 'video'
                  ? 'col-span-4 sm:col-span-9 xl:col-start-3 xl:col-span-8'
                  : null
        "
      >
        <AdminChart
          v-if="widget.widget === 'numberchart'"
          :config="fixWidget(widget)"
        />
        <MultiChart
          v-if="widget.widget === 'multinumberchart'"
          :config="fixWidget(widget)"
          :widgets="widget.array"
        />
        <GaugeWidget
          v-if="widget.widget === 'gauge'"
          :config="fixWidget(widget)"
        />
        <LevelChart
          v-if="widget.widget === 'level'"
          :config="fixWidget(widget)"
        />
        <IotWidgetsValueWidget
          v-if="widget.widget === 'value'"
          :config="fixWidget(widget)"
        />
        <IndicatorWidget
          v-if="widget.widget === 'indicator'"
          :config="fixWidget(widget)"
        />
        <SwitchWidget
          v-if="widget.widget === 'switch'"
          :config="fixWidget(widget)"
        />
        <ButtonWidgetComponent
          v-if="widget.widget === 'button'"
          class="h-full"
          :config="fixWidget(widget)"
        />
        <VideoWidget
          v-if="widget.widget === 'video'"
          :config="fixWidget(widget)"
        />
      </div>
      <IotWidgetsScadaComponent
        v-if="screenSelected?.widgets?.[0].widget === 'scada'"
        class="col-span-4 sm:col-span-12"
        :config="fixListWidget(array as WidgetElement[]) ?? []"
      />
    </div>
    <!-- SCREEN newType -->
    <div
      v-if="screenSelected?.type === 'newType'"
      class="w-full grid grid-cols-4 sm:grid-cols-12 auto-rows-auto gap-4"
    >
      <div
        v-for="(deviceName, index) in devices"
        :key="deviceName"
        class="border-solid border-2 border-gray-300 dark:border-white rounded-xl p-2 px-4"
        :class="
          devices.length === 4
            ? 'col-span-4 sm:col-span-6 md:col-span-4 lg:col-span-3'
            : devices.length === 3
              ? 'col-span-4 sm:col-span-6 md:col-span-4'
              : devices.length === 2
                ? 'col-span-4 sm:col-span-6'
                : 'col-span-12'
        "
      >
        <h1
          class="text-lg font-bold text-gray-500 dark:text-white ml-4 text-center py-2"
        >
          {{ deviceName }}
        </h1>
        <!-- internal graphics -->
        <div>
          <div v-for="widget in deviceFilter(index)" :key="widget.variable">
            <div class="mb-2">
              <AdminChart
                v-if="widget.widget === 'numberchart'"
                :config="fixWidget(widget)"
              />
              <MultiChart
                v-if="widget.widget === 'multinumberchart'"
                :config="fixWidget(widget)"
                :widgets="widget.array"
              />
              <GaugeWidget
                v-if="widget.widget === 'gauge'"
                :config="fixWidget(widget)"
              />
              <LevelChart
                v-if="widget.widget === 'level'"
                :config="fixWidget(widget)"
              />
              <SliderWidget
                v-if="widget.widget === 'slider'"
                :config="fixWidget(widget)"
              />
              <ControlPanel
                v-if="widget.widget === 'ControlPanel'"
                :config="fixWidget(widget)"
              />
              <ValueWidget
                v-if="widget.widget === 'value'"
                :config="fixWidget(widget)"
              />
              <div v-for="(item, idx) in indicatorFilter(index)" :key="idx">
                <IndicatorPanel
                  v-if="widget.variable === item?.[0].variable"
                  :indicators="item ? item : []"
                />
              </div>
              <SwitchWidget
                v-if="widget.widget === 'switch'"
                :config="fixWidget(widget)"
              />
              <ButtonWidgetComponent
                v-if="widget.widget === 'button'"
                :config="fixWidget(widget)"
              />
              <VideoWidget
                v-if="widget.widget === 'video'"
                :config="fixWidget(widget)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-else
      class="w-full grid grid-cols-4 sm:grid-cols-12 auto-rows-auto gap-2"
    ></div>

  </div>
</template>
