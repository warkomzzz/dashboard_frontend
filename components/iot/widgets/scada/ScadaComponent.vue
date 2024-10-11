<script setup lang="ts">
import { WebGLRenderer, AmbientLight, Scene, Vector3 } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import eventBus from '@/utils/eventBus'
import type { WidgetElement } from '@/interfaces/device'

// Main types and references
interface Props {
  config: WidgetElement[]
}
const props = defineProps<Props>()
const canvasRef = ref<HTMLCanvasElement | null>(null)
const { width, height } = useWindowSize()

// Calculate container width
const widthContainer = computed(() => width.value > 1280 ? width.value - 300 : width.value)
const scene = new Scene()
const { camera } = useCamera(widthContainer, height)
const { renderer } = useRenderer(canvasRef, widthContainer, height)
const { addTemperatureLabel, removeTemperatureLabel } = useObject(
  renderer.value as WebGLRenderer,
  scene,
  camera
);
let control: OrbitControls | null = null

// Object to store the last temperature by variable
const lastTemperature: Record<string, number> = {}

// Processes received data to update the temperature label
function onProcessedData(data: any) {
  const variable = data.variable
  const indicator = props.config.find(ind => ind.variable === variable)
  if (!indicator) return

  // Use a default value for tag if it's undefined
  const tag = indicator.tag ?? 'No Tag';
  
  // Update last temperature
  const temperatureValue = +data.value.toFixed(2);
  lastTemperature[variable] = temperatureValue;

  removeTemperatureLabel(variable);
  
  addTemperatureLabel(
    new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z),
    temperatureValue, 
    variable, 
    tag
  )
}

// Initializes the rendering loop
function loop() {
  if (renderer.value) {
    renderer.value.render(scene, camera)
    requestAnimationFrame(loop)
  }
}

// Fetch data from the server
async function getUserData(dId: string, variable: string) {
  const params = { dId, variable, chartTimeAgo: 60 }
  
  try {
    const { data } = await fetchSingleData(params)
    const indicator = props.config.find(ind => ind.variable === variable)
    if (!indicator) return

    const temperatureValue = data?.value ? +data.value.toFixed(2) : null
    
    if (temperatureValue !== null) {
      lastTemperature[variable] = temperatureValue; // Update last temperature
    }

    // Use the last temperature if there is no new data
    const displayTemperature = temperatureValue ?? lastTemperature[variable];
    if (displayTemperature === undefined) return

    removeTemperatureLabel(variable)
    
    // Ensure 'tag' has a default value here too
    const tag = indicator.tag ?? 'No Tag';

    addTemperatureLabel(
      new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z),
      displayTemperature, 
      variable, 
      tag
    )
  } catch (error) {
    const indicator = props.config.find(ind => ind.variable === variable)
    if (!indicator) return

    // Maintain the last temperature displayed in case of error
    const lastTemp = lastTemperature[variable]
    if (lastTemp !== undefined) {
      removeTemperatureLabel(variable)
      const tag = indicator.tag ?? 'No Tag'; 
      addTemperatureLabel(
        new Vector3(indicator.position?.x, indicator.position?.y, indicator.position?.z),
        lastTemp, 
        variable, 
        tag
      )
    }
  }
}

// Mounting configurations
onMounted(() => {
  const light = new AmbientLight(0xFFFFFF, 1)
  scene.add(light)
  
  if (renderer.value) {
    control = new OrbitControls(camera, renderer.value.domElement)
    control.enableDamping = true
    loop() // Ensures `loop` is only called if `renderer.value` exists
  }

  props.config.forEach(async (indicator) => {
    const topic = `${indicator.selectedDevice?.plantId}/${indicator.selectedDevice?.dId}/${indicator.variable}/sdata`
    eventBus.on(topic, onProcessedData)
    await getUserData(indicator.selectedDevice?.dId ?? '', indicator.variable ?? '')
  })
})

// Clean up events on unmount
onUnmounted(() => {
  if (control) control.dispose() // Remove controls when the component unmounts
  props.config.forEach((indicator) => {
    const topic = `${indicator.selectedDevice?.plantId}/${indicator.selectedDevice?.dId}/${indicator.variable}/sdata`
    eventBus.off(topic)
  })
})
</script>

<template>
  <div class="z-[9999]">
    <canvas ref="canvasRef" />
  </div>
</template>
