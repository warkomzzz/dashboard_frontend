<script setup lang="ts">
import {
  IconBolt,
  IconBulb,
  IconCircleFilled,
  IconCircuitAmmeter,
  IconCircuitMotor,
  IconCircuitVoltmeter,
  IconClockPlay,
  IconCloudRain,
  IconDropletFilled,
  IconRipple,
  IconRulerMeasure,
  IconSunHigh,
  IconTemperature,
  IconWind,
  IconWindmillFilled,
} from '@tabler/icons-vue'

interface Props {
  icon: string
  size: string
  color: string
}

const props = defineProps<Props>()
const icon = ref()

switch (props.icon) {
  case 'ruler-measure':
    icon.value = IconRulerMeasure
    break
  case 'droplet':
    icon.value = IconDropletFilled
    break
  case 'cloudrain':
    icon.value = IconCloudRain
    break
  case 'wind':
    icon.value = IconWind
    break
  case 'temperature':
    icon.value = IconTemperature
    break
  case 'sun':
    icon.value = IconSunHigh
    break
  case 'windmill':
    icon.value = IconWindmillFilled
    break
  case 'ripple':
    icon.value = IconRipple
    break
  case 'bulb':
    icon.value = IconBulb
    break
  case 'bolt':
    icon.value = IconBolt
    break
  case 'circle':
    icon.value = IconCircleFilled
    break
  case 'volt':
    icon.value = IconCircuitVoltmeter
    break
  case 'current':
    icon.value = IconCircuitAmmeter
    break
  case 'motor':
    icon.value = IconCircuitMotor
    break
  case 'hour':
    icon.value = IconClockPlay
    break
  case 'power':
    icon.value = IconBolt
    break
  default:
    break
}
</script>

<template>
  <component :is="icon" :size="props.size" :color="props.color" />
</template>
