<script setup lang="ts">
import Swal from 'sweetalert2';
import CardContainer from '@/components/shared/CardContainer.vue';
import eventBus from '@/utils/eventBus';
import MultiLineChart from '@/components/iot/Chart/MultiLineChart.vue';
import { fetchData } from '@/utils/dataProvider';
import { getTimeAgo } from '@/utils/functions';
import { useHoursStore } from '@/store/hours';
import IconComponent from '@/components/iot/IconComponent.vue';

type Data = {
  x: string;
  y: number;
};

interface Charts {
  ncconfig: {
    variable: string;
    variableFullName: string;
    fontColor: string;
    yAxismin: string;
    yAxismax: string;
    unit: string;
  };
  datas: Data[];
}
type Config = {
  selectedDevice: {
    dId: string;
    name: string;
    plantId: string;
  };
  variable: string;
  variableFullName: string;
  icon: string;
  font: string;
  fontColor: string;
  unit: string;
  decimalPlaces: number;
  yAxismin: string;
  yAxismax: string;
  demo: boolean;
};

interface Props {
  config: Config;
  widgets: Config[];
}

const props = defineProps<Props>();
const value = ref(0);
const DATA_LENGTH = ref<number>(120);
const hour = computed(() => useHoursStore().hours);
const isMounted = ref(true);
const nowTime = ref(Date.now());
const time = ref(Date.now());
const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/multi/sdata`,
);
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/multi/sdata`;
  },
);
const charts = ref<Charts[]>([]);
const Totalizator = ref();

onMounted(async () => {
  eventBus.on(topic.value, procesAdminReceivedData);
  props.widgets.forEach(async (_w, i) => {
    await getUserData(
      props.config.selectedDevice.dId,
      props.widgets[i].variable,
      hour.value,
    );
  });
  await getUserData(props.config.selectedDevice.dId, 'multi', hour.value);
  getNow();
});
onUnmounted(() => {
  eventBus.off(topic.value);
});

watch(hour, () => {
  props.widgets.forEach(async (w, i) => {
    await getUserData(
      props.config.selectedDevice.dId,
      props.widgets[i].variable,
      hour.value,
    );
  });
  DATA_LENGTH.value = hour.value * 2;
  getUserData(props.config.selectedDevice.dId, 'multi', hour.value);
});

props.widgets.forEach((w) => {
  charts.value.push({
    ncconfig: {
      variable: w.variable,
      variableFullName: w.variableFullName,
      fontColor: w.fontColor,
      yAxismin: w.yAxismin,
      yAxismax: w.yAxismax,
      unit: w.unit,
    },
    datas: [],
  });
});

charts.value.push({
  ncconfig: {
    variable: 'multi',
    variableFullName: props.config.variableFullName,
    fontColor: props.config.fontColor,
    yAxismin: props.config.yAxismin,
    yAxismax: props.config.yAxismax,
    unit: props.config.unit,
  },
  datas: [],
});

const getUserData = async (
  dId: string,
  variable: string,
  chartTimeAgo: number,
) => {
  const params = {
    dId,
    variable,
    chartTimeAgo,
  };
  try {
    const { data } = await fetchData(params);
    if (variable === 'multi') {
      Totalizator.value = data[data.length - 1].totalizator;
      const aux = data.slice(-5);
      const sum = aux.reduce(
        (a: number, b: { value: number }) => a + b.value,
        0,
      );
      const promedio = sum / aux.length;
      value.value = +promedio.toFixed(2);
    }

    const aux: any = [];
    data.forEach((element) => {
      aux.push({
        y: element.value,
        x: new Intl.DateTimeFormat('es-CL', {
          timeStyle: 'medium',
        }).format(new Date(element.time)),
      });
    });

    charts.value.forEach((chart) => {
      if (chart.ncconfig.variable === data[0]?.variable) {
        chart.datas = aux;
      }
    });
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'No se pudo obtener los datos del gráfico',
      footer: 'Por favor, autentiquese nuevamente',
    });
  }
};

const procesAdminReceivedData = (data: any[]) => {
  if (data.length === 0) return;
  time.value = Date.now();
  setTimeout(() => {
    if (data) {
      data.forEach((d) => {
        const aux = [];
        aux.push({
          x: new Intl.DateTimeFormat('es-CL', {
            timeStyle: 'medium',
          }).format(new Date(d.time)),
          y: +d.value.toFixed(2),
        });

        charts.value.forEach((chart) => {
          if (chart.ncconfig.variable === d.variable) {
            chart.datas.push(...aux);
            if (chart.datas.length > DATA_LENGTH.value) {
              chart.datas.shift();
            }
          }
          if (d.variable === 'multi') {
            Totalizator.value = d.totalizator;
            const aux = chart.datas.slice(-5);
            const sum = aux.reduce((a: number, b: { y: number }) => a + b.y, 0);
            const promedio = sum / aux.length;
            value.value = +promedio.toFixed(2);
          }
        });
      });
    }
  }, 1000);
};

const getNow = () => {
  nowTime.value = Date.now();
  setTimeout(() => {
    getNow();
  }, 1000);
};
</script>

<template>
  <CardContainer
    class="px-0 bg-slate-500 h-min flex flex-col items-center justify-center"
    :title="`${props.config.variableFullName}`"
  >
    <template #main>
      <div class="flex w-full justify-between px-4 items-center">
        <div class="flex items-center">
          <IconComponent
            :icon="props.config.icon"
            size="32"
            :color="props.config.fontColor"
          />
          <span
            class="text-[#67748E] dark:text-slate-300"
            :class="props.config.font"
          >
            {{
              props.config.variableFullName.slice(-8) === 'INACTIVO'
                ? '---'
                : value?.toFixed(2)
            }}
            {{ props.config.unit }}
          </span>
        </div>
        <span class="text-[12px] text-[#67748E] dark:text-slate-300">
          Hace {{ getTimeAgo((nowTime - time) / 1000) }}
        </span>
      </div>
      <MultiLineChart
        v-if="isMounted"
        :config="props.config"
        :charts="charts"
      />
      <div
        class="justify-between items-center w-full text-[#67748E] dark:text-slate-300 px-4 py-2"
        :class="
          props.config.variableFullName.includes('NIVEL') ||
          props.config.variableFullName.includes('TEMPERATURA') ||
          props.config.variableFullName.includes('HUMEDAD')
            ? 'hidden'
            : 'flex'
        "
      >
        <span>Totalizador</span>
        <span class="text-[#67748E] dark:text-slate-300"
          >{{ Totalizator?.toFixed(2) ?? '---' }} m<sup>3</sup></span
        >
      </div>
    </template>
  </CardContainer>
</template>
