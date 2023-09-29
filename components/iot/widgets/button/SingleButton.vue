<script setup lang="ts">
import ButtonWidget from './ButtonWidget.vue';

interface Props {
  config: {
    textButton: string
    fontColor: string



  }
}

const props = defineProps<Props>()

</script>

<template>
  <ButtonWidget>
    <template #name>
      <span>
        {{ props.config.textButton }}
      </span>
    </template>
  </ButtonWidget>
</template>
