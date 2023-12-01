<script setup lang="ts">
import { Handler } from 'mitt';
import CardContainer from '@/components/shared/CardContainer.vue';
import IconComponent from '@/components/iot/IconComponent.vue';
import { SwitchComponent } from '~~/components/shared';
interface Props {
  config: {
    selectedDevice: {
      name: string;
      plantId: string;
      dId: string;
    };
    variable: string;
    variableFullName: string;
    fontColorDisable: string;
    fontColorEnable: string;
    widget: string;
    icon: string;
  };
}

const props = defineProps<Props>();

const send = ref(false);
const loading = ref(false);
const power = ref(false);
const { user } = useAuth();

const topic = ref(
  `${user.value.userData.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`,
);
watch(
  () => props.config,
  () => {
    topic.value = `${user.value.userData.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`;
  },
);

onMounted(async () => {
  eventBus.on(topic.value, procesAdminReceivedData);
  await getState(props.config.selectedDevice.dId, props.config.variable);
});
onUnmounted(() => {
  eventBus.off(topic.value);
});

const procesAdminReceivedData: Handler = (data: any) => {
  send.value = data?.value;
  power.value = data?.value;
  loading.value = false;
};

const getState = async (dId: string, variable: string) => {
  const state = await $fetch<{ value: number }>(
    `${config.BASE_URL_API}/datas/users/state?dId=${dId}&variable=${variable}`,
    {
      headers: {
        Authorization: `Bearer ${user.value.token}`,
      },
    },
  );
  power.value = state?.value === 1;
  send.value = state?.value === 1;
};

const sendValue = () => {
  loading.value = true;
  const data = {
    topic: `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/actdata`,
    payload: {
      value: send.value.toString(),
    },
  };
  eventBus.emit('mqtt-send', data);
};
</script>

<template>
  <CardContainer
    :title="props.config.variableFullName"
    :widget="true"
    class="h-min items-center py-1"
  >
    <template #main>
      <div class="flex justify-between px-4 items-center w-full">
        <IconComponent
          :icon="props.config.icon"
          size="25"
          :color="
            send
              ? props.config.fontColorEnable || '#08f0c1'
              : props.config.fontColorDisable || '#67748E'
          "
        />
        <SwitchComponent v-model="power" :loading="loading" @update:model-value="sendValue()" :dark-mode="false" color-on="bg-green-500" color-off="bg-red-500" size="sm" />
      </div>
    </template>
  </CardContainer>
</template>
