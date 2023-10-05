<script setup lang="ts">
import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
} from '@headlessui/vue';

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
    fontColor: string;
    icon: string;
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
const isOpen = ref(false);

function closeModal() {
  isOpen.value = false;
}
function openModal() {
  isOpen.value = true;
}
</script>

<template>
  <div class="flex justify-between items-center">
    <span
      class="text-sm text-gray-700 dark:text-gray-300 uppercase truncate cursor-pointer hover:underline"
      @click="openModal"
    >
      {{ props.config.variableFullName }}
    </span>
    <span class="dark:text-gray-400 text-gray-500 text-sm font-bold">
      {{ value ?? '---' }} {{ props.config.unit }}
    </span>
    <TransitionRoot appear :show="isOpen" as="template">
      <Dialog as="div" @close="closeModal" class="relative z-10">
        <TransitionChild
          as="template"
          enter="duration-300 ease-out"
          enter-from="opacity-0"
          enter-to="opacity-100"
          leave="duration-200 ease-in"
          leave-from="opacity-100"
          leave-to="opacity-0"
        >
          <div class="fixed inset-0 bg-black bg-opacity-25" />
        </TransitionChild>

        <div class="fixed inset-0 overflow-y-auto">
          <div
            class="flex min-h-full items-center justify-center p-4 text-center"
          >
            <TransitionChild
              as="template"
              enter="duration-300 ease-out"
              enter-from="opacity-0 scale-95"
              enter-to="opacity-100 scale-100"
              leave="duration-200 ease-in"
              leave-from="opacity-100 scale-100"
              leave-to="opacity-0 scale-95"
            >
              <DialogPanel
                class="w-full max-w-2xl transform overflow-hidden rounded-md text-left align-middle transition-all"
              >
                <IotWidgetsChartsAdminChart :config="props.config" />
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </TransitionRoot>
  </div>
</template>
