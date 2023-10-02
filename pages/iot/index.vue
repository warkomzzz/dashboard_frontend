<script setup lang="ts">
import draggabble from 'vuedraggable';
import { IconDragDrop } from '@tabler/icons-vue';
import { WidgetElement } from '@/interfaces/device';
import { useDevice } from '@/composables/useDevice';
import rtnumberchart from '@/components/iot/widgets/charts/AdminChart.vue';
import MultiChart from '@/components/iot/widgets/charts/MultiChart.vue';
import indicatorWidget from '@/components/iot/widgets/indicator/IndicatorWidget.vue';
import SwitchWidget from '@/components/iot/widgets/switch/SwitchWidget.vue';
import ButtonWidgetComponent from '@/components/iot/widgets/button/ButtonWidgetComponent.vue';

definePageMeta({
  layout: 'iot',
  middleware: ['authentication', 'has-iot'],
});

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
});

const { deviceSelected, screenSelected } = useDevice();
const array = ref<WidgetElement[]>();
const screens = ref<any[]>();
const indicators = ref<any[]>();

const devices = computed(() => {
  return Array.from(new Set(array.value?.map((item: any) => item.device)));
});
const deviceFilter = (index: number) => {
  let device = array.value?.filter(
    (item: any) => item.device === devices.value[index],
  );

  const indicatorTypes = Array.from(
    new Set(
      indicatorFilter(index)?.map((arr: any[]) =>
        arr.map((item: any) => item.type),
      ),
    ),
  );
  indicatorTypes.forEach((type) => {
    const indicators = indicatorFilter(index)?.filter(
      (item: any) => item.type === type,
    );

    indicators.forEach((arr: any[]) => {
      arr.forEach((indicator: any, index: number) => {
        if (index > 0) {
          device = device?.filter(
            (item: any) => item.variable !== indicator.variable,
          );
        }
      });
    });
  });
  return device;
};

const indicatorFilter = (index: number) => {
  const indicatorsFilter = indicators.value?.filter(
    (item: any) => item.device === devices.value[index],
  );
  const indicatorTypes = Array.from(
    new Set(indicatorsFilter?.map((item: any) => item.type)),
  );

  const indicatorFixed = indicatorsFilter.map((type) => {
    return fixWidget(type);
  });

  const indicatorFixedType = indicatorTypes.map((item: any) => {
    return indicatorFixed.filter((indicator: any) => indicator.type === item);
  });
  return indicatorFixedType;
};

watch(
  () => deviceSelected.value,
  () => {
    screens.value = deviceSelected.value?.template.screens.map((screen) => {
      return {
        name: screen.name,
        type: screen.type,
        widgets: screen.widgets.filter((widget) => !widget.multi),
        value: screen.name,
      };
    });
    array.value = screenSelected.value?.widgets;
    indicators.value = screenSelected.value?.widgets?.filter(
      (widget) => widget.widget === 'indicator' || widget.widget === 'singleButton' || widget.widget === 'valueIndicator',
    );
  },
  {
    immediate: true,
  },
);

watch(
  () => screenSelected.value,
  () => {
    const screen = deviceSelected.value?.template.screens.find(
      (screen) => screen.name === screenSelected.value.name,
    );
    array.value = screen?.widgets;
    array.value = array.value?.filter((w) => !w.multi);
    indicators.value = array.value?.filter(
      (widget) => widget.widget === 'indicator' || widget.widget === 'singleButton' || widget.widget === 'valueIndicator',
    );
  },
  { immediate: true },
);

const fixWidget = (widget: WidgetElement) => {
  const widgetCopy = JSON.parse(JSON.stringify(widget));
  widgetCopy.selectedDevice = {};
  widgetCopy.selectedDevice.dId = deviceSelected.value?.dId;
  widgetCopy.selectedDevice.name = deviceSelected.value?.name;
  widgetCopy.selectedDevice.plantId = deviceSelected.value?.plantId;
  if (
    widgetCopy.widget === 'numberchart' ||
    widgetCopy.widget === 'multinumberchart'
  ) {
    widgetCopy.demo = false;
  }

  return widgetCopy;
};

const { socket } = useSocket();

onUnmounted(() => {
  socket.disconnect();
});
</script>

<template>
  <div class="w-full flex flex-col">
    <div
      v-if="screens?.length > 1"
      class="bg-white dark:bg-darkCard mb-4 p-2 rounded-xl"
    >
      <el-select
        v-model="screenSelected"
        placeholder="Seleccione Pantalla"
        class="w-full"
      >
        <el-option
          v-for="item in screens"
          :key="item.name"
          :label="item.name"
          :value="item"
        />
      </el-select>
    </div>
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
        <div>
          <div v-for="widget in deviceFilter(index)" :key="widget.variable">
            <div class="mb-2">
              <rtnumberchart
                v-if="widget.widget === 'numberchart'"
                :config="fixWidget(widget)"
              />
              <MultiChart
                v-if="widget.widget === 'multinumberchart'"
                :config="fixWidget(widget)"
                :widgets="widget.array"
              />
              <IotWidgetsGaugeWidget
                v-if="widget.widget === 'gauge'"
                :config="fixWidget(widget)"
              />
              <IotWidgetsChartsLevelChart
                v-if="widget.widget === 'level'"
                :config="fixWidget(widget)"
              />
              <IotWidgetsSliderWidget
                v-if="widget.widget === 'slider'"
                :config="fixWidget(widget)"
              />
              <IotWidgetsValueWidget
                v-if="widget.widget === 'value'"
                :config="fixWidget(widget)"
              />
              <div v-for="(item, idx) in indicatorFilter(index)" :key="idx">
                <IotWidgetsIndicatorPanel
                  v-if="widget.variable === item[0].variable"
                  :indicators="item"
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
              <IotWidgetsVideoWidget
                v-if="widget.widget === 'video'"
                :config="fixWidget(widget)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <draggabble
      v-else
      v-model="array"
      tag="div"
      class="w-full grid grid-cols-4 sm:grid-cols-12 auto-rows-auto gap-4"
      item-key="variable"
      handle=".handle"
    >
      <template #item="{ element: widget }">
        <div
          class="relative"
          :class="
            widget.widget === 'numberchart' ||
            widget.widget === 'multinumberchart'
              ? 'col-span-4 sm:col-span-6 xl:col-span-4 row-span-3'
              : widget.widget === 'gauge' || widget.widget === 'level'
              ? 'col-span-4 sm:col-span-4  xl:col-span-3 row-span-2'
              : widget.widget === 'button' ||
                widget.widget === 'value' ||
                widget.widget === 'indicator' ||
                widget.widget === 'switch'
              ? 'col-span-4 sm:col-span-3 xl:col-span-2 row-span-1'
              : widget.widget === 'video'
              ? 'col-span-4 sm:col-span-9 xl:col-start-3 xl:col-span-8'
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
          <IotWidgetsGaugeWidget
            v-if="widget.widget === 'gauge'"
            :config="fixWidget(widget)"
          />
          <IotWidgetsChartsLevelChart
            v-if="widget.widget === 'level'"
            :config="fixWidget(widget)"
          />
          <IotWidgetsValueWidget
            v-if="widget.widget === 'value'"
            :config="fixWidget(widget)"
          />
          <indicatorWidget
            v-if="widget.widget === 'indicator'"
            :config="fixWidget(widget)"
          />
          <SwitchWidget
            v-if="widget.widget === 'switch'"
            :config="fixWidget(widget)"
          />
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
