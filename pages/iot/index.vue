<script setup lang="ts">
import draggabble from 'vuedraggable';
import { IconDragDrop } from '@tabler/icons-vue';
import { Widget } from '@/interfaces/device';
import { useDevice } from '@/composables/useDevice';
import rtnumberchart from '@/components/iot/widgets/charts/AdminChart.vue';
import MultiChart from '@/components/iot/widgets/charts/MultiChart.vue';
import indicatorWidget from '@/components/iot/widgets/indicator/IndicatorWidget.vue';
import SwitchWidget from '@/components/iot/widgets/switch/SwitchWidget.vue';
import ButtonWidgetComponent from '@/components/iot/widgets/button/ButtonWidgetComponent.vue';
import { useAuth } from '@/composables/useAuth';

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

const { deviceSelected } = useDevice();
const array = ref<Widget[]>();
const { user } = useAuth();
watch(
  () => deviceSelected.value?.template?.widgets,
  () => {
    array.value = deviceSelected.value?.template.widgets.filter(
      (w) => !w.multi,
    );
  },
  { immediate: true },
);
const fixWidget = (widget: Widget) => {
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

const screens = [
  {
    name: 'Pantalla 1',
    value: '1',
  },
  {
    name: 'Pantalla 2',
    value: '2',
  },
  {
    name: 'Pantalla 3',
    value: '3',
  },
  {
    name: 'Pantalla 4',
    value: '4',
  },
];

const { socket } = useSocket();

onUnmounted(() => {
  socket.disconnect();
});
</script>

<template>
  <div class="w-full flex flex-col">
    <div
      v-if="user.userData.barco"
      class="bg-white dark:bg-darkCard mb-4 p-2 rounded-xl"
    >
      <el-select filterable placeholder="Seleccione Pantalla" class="w-full">
        <el-option
          v-for="item in screens"
          :key="item.value"
          :label="item.name"
          :value="item"
        />
      </el-select>
    </div>
    <draggabble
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
