<script setup lang="ts">
import { Handler } from 'mitt';

interface Props {
  config: {
    variable: string;
    variableFullName: string;
    selectedDevice: {
      dId: string;
      plantId: string;
    };
    unit: string;
  };
}

const props = defineProps<Props>();
const value = ref<number>();

const topic = ref(
  `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`,
);
watch(
  () => props.config,
  () => {
    topic.value = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`;
  },
);

onMounted(async () => {
  eventBus.on(topic.value, updateChart);
  await getUserData();
});

onUnmounted(() => {
  eventBus.off(topic.value);
});

const updateChart: Handler = (data: any) => {
  value.value = +data.value?.toFixed(2);
};

const getUserData = async () => {
  const params = {
    dId: props.config.selectedDevice.dId,
    variable: props.config.variable,
    chartTimeAgo: 60,
  };
  try {
    const { data } = await fetchSingleData(params);
    value.value = +data.value.toFixed(2);
  } catch (error) {
    console.log('Reconectando...');
  }
};
</script>

<template>
  <div class="flex justify-between items-center">
    <span class="text-sm text-gray-700 dark:text-gray-300 uppercase truncate">
      {{ props.config.variableFullName }}
    </span>
    <span class="text-[#67748E] text-sm font-bold">
      {{ value ?? '---' }} {{ props.config.unit }}
    </span>
  </div>
</template>
