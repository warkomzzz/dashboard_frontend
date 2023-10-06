<script setup lang="ts">
import ButtonWidget from './ButtonWidget.vue';
import IconComponent from '@/components/iot/IconComponent.vue';

interface Props {
  config: {
    SelectedDevice: {
      name: string;
      dId: string;
      plantId: string;
    };
    variableFullName: string;
    variable: string;
    widget: string;
    textButton: string;
    fontColor: string;
    icon: string;
  };
}

const props = defineProps<Props>();

const send = ref<boolean>(false);
const handleButton = () => {
  send.value = true;
  setTimeout(() => {
    send.value = false;
  }, 300);
};
</script>

<template>
  <div class="flex justify-between items-center">
    <ButtonWidget
      class="px-4 py-1 min-w-[75px]"
      :color="props.config.fontColor"
      @click="handleButton"
    >
      <template #name>
        <span>
          {{ props.config.textButton }}
        </span>
      </template>
    </ButtonWidget>
    <IconComponent
      icon="circle"
      size="25"
      :color="send ? '#08f0c1' : '#67748E'"
    />
  </div>
</template>
