<script setup lang="ts">
import CardContainer from '@/components/shared/CardContainer.vue'
import IconComponent from '@/components/iot/IconComponent.vue'
interface Props {
  config: {
    selectedDevice: {
      name: string
      plantId: string
      dId: string
    }
    variable: string
    variableFullName: string
    widget: string
    icon: string
    font: string
    fontColor: string
  }
}

const props = defineProps<Props>()

const send = ref(true)
</script>

<template>
  <CardContainer :title="config.variableFullName" :widget="true" class="h-min">
    <template #main>
      <div class="flex justify-between">
        <IconComponent
          :icon="props.config.icon"
          size="40"
          :color="props.config.fontColor"
        />
        <el-switch v-model="send" />
      </div>
    </template>
  </CardContainer>
</template>
