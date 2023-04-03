<template>
  <div class="w-full flex flex-wrap gap-4 mt-4">
      <div
        v-for="(widget, index) in deviceStore.getSelectedDevice.template[0].widgets"
        :key="index" :class="[widget.width]">
        <rtnumberchart v-if="widget.widget === 'rtnumberchart'" :config="widget"/>
        <indicatorWidget v-if="widget.widget === 'indicator'" :config="widget"/>
        <switchwidget v-if="widget.widget === 'switch'" :config="widget"/>
        <buttonwidget v-if="widget.widget === 'button'" :config="widget"/>
      </div>
    </div>
</template>

<script setup>
import rtnumberchart from '~/components/widgets/charts/AdminChart.vue'
import indicatorWidget from '~/components/widgets/indicator/index.vue'
import switchwidget from '~/components/widgets/switch/index.vue'
import buttonwidget from '~/components/widgets/button/index.vue'
import { useDevicesStore } from '~~/store/devices'

const deviceStore = useDevicesStore()

</script>
