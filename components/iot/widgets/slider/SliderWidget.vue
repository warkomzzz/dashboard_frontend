<script setup lang="ts">
import { useAuth } from '@/composables/useAuth';
import CardContainer from '@/components/shared/CardContainer.vue';

interface Props {
  config: {
    selectedDevice: {
      dId: string;
    };
    variableFullName: string;
    variable: string;
    maxValue: number;
    minValue: number;
  };
}

const { user } = useAuth();

const props = defineProps<Props>();
const value = ref<number>();

const topic = ref(
  `${user.value.userData.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`,
);
watch(
  () => props.config,
  () => {
    topic.value = `${user.value.userData.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`;
  },
);

const handleSlider = (value: number) => {
  eventBus.emit('mqtt-send', value);
};
</script>

<template>
  <CardContainer
    :title="props.config.variableFullName"
    class="text-center py-1 px-8"
  >
    <template #main>
      <el-slider
        v-model="value"
        :max="props.config.maxValue"
        :min="props.config.minValue"
        @change="handleSlider"
      />
    </template>
  </CardContainer>
</template>
