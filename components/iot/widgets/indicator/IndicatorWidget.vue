<script setup lang="ts">
import { Handler } from 'mitt';
import CardContainer from '@/components/shared/CardContainer.vue';
import eventBus from '~~/utils/eventBus';
import IconComponent from '@/components/iot/IconComponent.vue';

interface Props {
  config: {
    selectedDevice: {
      name: string;
      plantId: string;
      dId: string;
    };
    variable: string;
    variableFullName: string;
    widget: string;
    icon: string;
    font: string;
    fontColor: string;
  };
}

const props = defineProps<Props>();
const { user } = useAuth();
const topic = `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`;
const value = ref(false);
const handleEvent: Handler = (data: any) => {
  value.value = data?.value;
};

onMounted(async () => {
  eventBus.on(topic, handleEvent);
  await getState(props.config.selectedDevice.dId, props.config.variable);
});
onUnmounted(() => {
  eventBus.off(topic);
});
const getState = async (dId: string, variable: string) => {
  const state = await $fetch<{ value: number }>(
    `${config.BASE_URL_API}/datas/users/state?dId=${dId}&variable=${variable}`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );
  value.value = state?.value === 1;
};
</script>

<template>
  <div class="flex justify-between items-center">
    <span
      class="text-md text-gray-700 dark:text-gray-300 uppercase"
    >
      {{ props.config.variableFullName }}
    </span>
    <IconComponent
      :icon="props.config.icon"
      size="32"
      :color="value ? props.config.fontColor : '#67748E'"
    />
  </div>
</template>
