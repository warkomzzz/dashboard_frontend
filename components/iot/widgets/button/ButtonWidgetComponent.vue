<script setup lang="ts">
import { Handler } from 'mitt';
import ButtonWidget from './ButtonWidget.vue';
import eventBus from '~~/utils/eventBus';
import CardContainer from '@/components/shared/CardContainer.vue';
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
    textButtonOne: string;
    textButtonTwo: string;
    fontColorOne: string;
    fontColorTwo: string;
    messageOne: string;
    messageTwo: string;
  };
}

const send = ref<boolean | number>(false);
const props = defineProps<Props>();
const colorButtonOne = ref('green');
const colorButtonTwo = ref('red');
const { user } = useAuth();
switch (props.config.fontColorOne) {
  case '#e14dca':
    colorButtonOne.value = 'red';
    break;
  case '#08f0c1':
    colorButtonOne.value = 'green';
    break;
  case '#0a8df0':
    colorButtonOne.value = 'blue';
    break;
  case '#f08a08':
    colorButtonOne.value = 'orange';
    break;
  case '#f0e208':
    colorButtonOne.value = 'yellow';
    break;
  case '#a208f0':
    colorButtonOne.value = 'purple';
    break;
  default:
    break;
}
switch (props.config.fontColorTwo) {
  case '#e14dca':
    colorButtonTwo.value = 'red';
    break;
  case '#08f0c1':
    colorButtonTwo.value = 'green';
    break;
  case '#0a8df0':
    colorButtonTwo.value = 'blue';
    break;
  case '#f08a08':
    colorButtonTwo.value = 'orange';
    break;
  case '#f0e208':
    colorButtonTwo.value = 'yellow';
    break;
  case '#a208f0':
    colorButtonTwo.value = 'purple';
    break;
  default:
    break;
}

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
  eventBus.on(topic.value, procesAdminReceivedData);
  await getState(props.config.selectedDevice.dId, props.config.variable);
});
onUnmounted(() => {
  eventBus.off(topic.value);
});

const procesAdminReceivedData: Handler = (data: any) => {
  send.value = data?.value;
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
  send.value = state?.value;
};

const sendDataOne = () => {
  const toSend = {
    topic: `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/actdata`,
    payload: { value: props.config.messageOne },
  };
  eventBus.emit('mqtt-send', toSend);
};
const sendDataTwo = () => {
  const toSend = {
    topic: `${props.config.selectedDevice.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/actdata`,
    payload: { value: props.config.messageTwo },
  };
  eventBus.emit('mqtt-send', toSend);
};
</script>

<template>
  <CardContainer
    class="text-center"
    :title="props.config.variableFullName"
    :widget="true"
  >
    <template #main>
      <div class="flex items-center h-full"
        :class="!user.userData.control ? 'justify-center' : 'justify-between'"
      >
        <IconComponent
          :icon="props.config.icon"
          size="40"
          :color="send ? props.config.fontColorOne : '#67748E'"
        />
        <div v-if="user.userData.control" class="flex flex-col gap-2">
          <ButtonWidget
            class="px-3 py-2"
            :color="colorButtonOne"
            @click="sendDataOne"
          >
            <template #name>
              <span class="text-xs">{{ props.config.textButtonOne }}</span>
            </template>
          </ButtonWidget>
          <ButtonWidget
            class="px-3 py-2"
            :color="colorButtonTwo"
            @click="sendDataTwo"
          >
            <template #name>
              <span class="text-xs">{{ props.config.textButtonTwo }}</span>
            </template>
          </ButtonWidget>
        </div>
      </div>
    </template>
  </CardContainer>
</template>
