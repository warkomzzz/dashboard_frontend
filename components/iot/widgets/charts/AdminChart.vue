<script setup lang="ts">
import Swal from 'sweetalert2';
import { Handler } from 'mitt';
import CardContainer from '@/components/shared/CardContainer.vue';
import eventBus from '@/utils/eventBus';
import LineChart from '@/components/iot/Chart/LineChart.vue';
import { fetchData } from '@/utils/dataProvider';
import { formatDate, getTimeAgo } from '@/utils/functions';
import { useHoursStore } from '@/store/hours';
import IconComponent from '@/components/iot/IconComponent.vue';

type Data = {
  x: string;
  y: number;
};

interface Props {
  config: {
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
    demo: boolean;
  };
}

const props = defineProps<Props>();
const value = ref(0);
const hour = computed(() => useHoursStore().hours);
const nowTime = ref(Date.now());
const time = ref(Date.now());
const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`,
);
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`;
  },
);
const datas = ref<Data[]>([]);
const Totalizator = ref();
const DATA_LENGTH = ref<number>(120);

onMounted(async () => {
  eventBus.on(topic.value, procesAdminReceivedData);
  await getUserData();
  getNow();
});
onUnmounted(() => {
  eventBus.off(topic.value);
});

watch(hour, async () => {
  DATA_LENGTH.value = hour.value * 2;
  await getUserData();
});

const getUserData = async () => {
  const params = {
    dId: props.config.selectedDevice.dId,
    variable: props.config.variable,
    chartTimeAgo: hour.value,
  };
  try {
    const { data } = await fetchData(params);
    Totalizator.value = data[data.length - 1].totalizator;
    const aux = data.slice(-5);
    const sum = aux.reduce((a: number, b: { value: number }) => a + b.value, 0);
    const promedio = sum / aux.length;
    value.value = +promedio.toFixed(2);
    if (
      props.config.selectedDevice.dId === 'SALMONESAYSEN_ROLLIZO' &&
      props.config.variable === 'NfH9f8fRSh'
    ) {
      value.value = aux[aux.length - 1]?.value;
    }
    datas.value = [];
    data.forEach((element) => {
      const aux = [];

      aux.push({
        x: new Intl.DateTimeFormat('es-CL', {
          timeStyle: 'medium'
        }).format(new Date(element.time)),
        y: +element.value.toFixed(2),
      });

      datas.value.push(...aux);
    });
  } catch (error) {
    console.log('Reconectando...');
  }
};

const procesAdminReceivedData: Handler = (data: any) => {
  time.value = Date.now();
  setTimeout(() => {
    if (data) {
      const aux = [];
      aux.push({
        x: new Intl.DateTimeFormat('es-CL', {
          timeStyle: 'medium'
        }).format(new Date(data.time)),
        y: +data.value.toFixed(2),
      });
      datas.value.push(...aux);
      if (datas.value.length > DATA_LENGTH.value) {
        datas.value.shift();
      }
      const auxAverage = datas.value.slice(-5);
      const sum = auxAverage.reduce(
        (a: number, b: { y: number }) => a + b.y,
        0,
      );
      const promedio = sum / auxAverage.length;
      value.value = +promedio.toFixed(2);
      if (
        props.config.selectedDevice.dId === 'SALMONESAYSEN_ROLLIZO' &&
        props.config.variable === 'NfH9f8fRSh'
      ) {
        value.value = data.value;
      }
      if (props.config.variableFullName.includes('CAUDAL')) {
        Totalizator.value = data.totalizator;
      }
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
      <div class="flex w-full justify-between px-2 items-center">
        <div class="flex items-center">
          <IconComponent
            :icon="props.config.icon"
            size="40"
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
      <LineChart :config="props.config" :datas="datas" />
      <div
        class="justify-between items-center w-full text-[#67748E] dark:text-slate-300 px-4 py-2"
        :class="
          props.config.variableFullName.includes('CAUDAL') ? 'flex' : 'hidden'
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
