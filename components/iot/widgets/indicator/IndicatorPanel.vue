<script setup lang="ts">
import CardContainer from '@/components/shared/CardContainer.vue';
interface Props {
  indicators: any[];
}

const props = defineProps<Props>();
</script>

<template>
  <CardContainer class="gap-1">
    <template #main>
      <div v-for="item in props.indicators" :key="item.variable">
        <IotWidgetsIndicatorWidget
          v-if="item.widget === 'indicator'"
          :config="item"
        />
        <IotWidgetsButtonSingleButton
          v-if="item.widget === 'singleButton'"
          :config="item"
        />
        <IotWidgetsValueIndicators
          v-if="item.widget === 'valueIndicator'"
          :config="item"
        />
      </div>
    </template>
  </CardContainer>
</template>
