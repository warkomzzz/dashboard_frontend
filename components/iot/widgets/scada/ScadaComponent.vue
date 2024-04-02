<script setup lang="ts">
import { AmbientLight, Scene, Vector3 } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import eventBus from '@/utils/eventBus'
import type { WidgetElement } from '@/interfaces/device'

interface Props {
  config: WidgetElement[]
}
const props = defineProps<Props>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const { width, height } = useWindowSize()

const widthContainer = computed(() => width.value > 1280 ? width.value - 300 : width.value)
const scene = new Scene()
const { camera } = useCamera(widthContainer, height)
const { renderer } = useRenderer(canvasRef, widthContainer, height)
const { addTemperatureLabel, removeTemperatureLabel, addTag } = useObject(renderer.value, scene, camera)
let control: OrbitControls

function onProcessedData(data: any) {
  const variable = data.variable
  const indicator = props.config.find(indicator => indicator.variable === variable)
  if (!indicator)
    return
  // removeLighting(new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z))
  removeTemperatureLabel(variable)
  addTag(new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z),'ST-CA2-T5');
  // adjustLightingBasedOnTemperature(new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z), +data.value.toFixed(2))
  addTemperatureLabel(new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z), +data.value.toFixed(2), variable)
}

scene.add(camera)

function loop() {
  renderer.value?.render(scene, camera)
  requestAnimationFrame(loop)
}

onMounted(() => {
  const light = new AmbientLight(0xFFFFFF, 1)
  scene.add(light)
  control = new OrbitControls(camera, renderer.value?.domElement)
  control.enableDamping = true
  loop()

  props.config.forEach(async (indicator) => {
    const topic = `${indicator.selectedDevice?.plantId}/${indicator.selectedDevice?.dId}/${indicator.variable}/sdata`
    eventBus.on(topic, onProcessedData)
    await getUserData(indicator.selectedDevice?.dId ?? '', indicator.variable ?? '')
  })
})

onUnmounted(() => {
  props.config.forEach((indicator) => {
    const topic = `${indicator.selectedDevice?.plantId}/${indicator.selectedDevice?.dId}/${indicator.variable}/sdata`
    eventBus.off(topic)
  })
})

async function getUserData(dId: string, variable: string) {
  const params = {
    dId,
    variable,
    chartTimeAgo: 60,
  }
  try {
    const { data } = await fetchSingleData(params)
    const indicator = props.config.find(indicator => indicator.variable === variable)
    if (!indicator)
      return
    // removeLighting(new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z))
    removeTemperatureLabel(variable)
    // adjustLightingBasedOnTemperature(new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z), +data.value.toFixed(2))
    addTag(new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z),'ST-CA2-T5');
    addTemperatureLabel(new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z), +data.value.toFixed(2), variable)
  }
  catch (error) {}
}
</script>

<template>
  <div class="z-[9999]">
    <canvas ref="canvasRef" />
  </div>
</template>
