<script setup lang="ts">
import { Tab, TabGroup, TabList } from '@headlessui/vue';
import {CardContainer, SwitchComponent} from '@/components/shared';
import { useAuth } from '@/composables/useAuth';

interface Props {
  config: {
    variableFullName: string;
    variable: string;
    selectedDevice: {
      dId: string;
      plantId: string;
    };
    textControlOne: string;
    textControlTwo: string;
    textButtonOne: string;
    textButtonTwo: string;
  };
}
const { user } = useAuth();
const props = defineProps<Props>();
const control = ref<boolean>(false);
const value = ref<boolean>(false);

const selectedTab = ref(0);

function changeTab(index: number) {
  selectedTab.value = index;
}

const topic = ref(
  `${user.value.userData.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`,
);
watch(
  () => props.config,
  () => {
    topic.value = `${user.value.userData.plantId}/${props.config.selectedDevice.dId}/${props.config.variable}/sdata`;
  },
);
</script>

<template>
  <CardContainer
    :title="`Control en ${
      control ? props.config.textControlTwo : props.config.textControlOne
    }`"
    class="text-center"
  >
    <template #main>
      <SwitchComponent
        v-model="control"
        class="justify-center text-center"
        color-on="bg-green-500"
        color-off="bg-red-500"
        active-text="Puente"
        inactive-text="Sala de Maquinas"
        size="sm"
        :dark-mode="false"
      />
      <TabGroup class="mt-4" :selected-index="selectedTab" @change="changeTab">
        <TabList class="flex space-x-1 rounded-xl p-1">
          <Tab
            class="ui-selected:bg-red-600 ui-selected:text-white ui-not-selected:text-red-400 ui-not-selected:hover:bg-red-400 ui-not-selected:hover:text-white w-full rounded-lg py-2.5 text-sm font-medium leading-5 text-white bg-red-900/40 ring-white ring-opacity-60 ring-offset-2 ring-offset-red-400 focus:outline-none focus:ring-2"
          >
            <button>{{ props.config.textButtonOne }}</button>
          </Tab>
          <Tab
            class="ui-selected:bg-green-600 ui-selected:text-white ui-not-selected:text-green-400 ui-not-selected:hover:bg-green-400 ui-not-selected:hover:text-white w-full rounded-lg py-2.5 text-sm font-medium leading-5 text-white bg-green-900/40 ring-white ring-opacity-60 ring-offset-2 ring-offset-green-400 focus:outline-none focus:ring-2"
          >
            <button>{{ props.config.textButtonTwo }}</button>
          </Tab>
        </TabList>
      </TabGroup>
    </template>
  </CardContainer>
</template>
