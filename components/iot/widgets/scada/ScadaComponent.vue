<script setup lang="ts">
import { AmbientLight, BoxGeometry, Color, DoubleSide, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PointLight, Scene, Sprite, SpriteMaterial, TextureLoader, Vector3, WebGLRenderer } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import eventBus from '@/utils/eventBus'

const experience = ref<HTMLCanvasElement | null>(null)
const { width, height } = useWindowSize()

const widthContainer = computed(() => width.value > 1280 ? width.value - 300 : width.value)
let rederer: WebGLRenderer
let control: OrbitControls
const aspectRatio = computed(() => widthContainer.value / height.value)
const camera = new PerspectiveCamera(80, aspectRatio.value, 0.1, 1000)
const scene = new Scene()
const spriteLabels = {}

camera.position.set(0, 10, 20)

const WALLS = [
  {
    position: { x: 0, y: 2, z: 4 },
    size: { x: 20, y: 4, z: 0.1 },
  },
  {
    position: { x: 6, y: 2, z: 0 },
    size: { x: 0.1, y: 4, z: 8 },
  },
  {
    position: { x: 2, y: 2, z: 0 },
    size: { x: 0.1, y: 4, z: 8 },
  },
  {
    position: { x: -2, y: 2, z: 0 },
    size: { x: 0.1, y: 4, z: 8 },
  },
  {
    position: { x: -6, y: 2, z: 0 },
    size: { x: 0.1, y: 4, z: 8 },
  },
  {
    position: { x: 0, y: 2, z: -4 },
    size: { x: 20, y: 4, z: 0.1 },
  },
  {
    position: { x: -10, y: 2, z: 0 },
    size: { x: 0.1, y: 4, z: 20 },
  },
  {
    position: { x: 10, y: 2, z: 0 },
    size: { x: 0.1, y: 4, z: 20 },
  },
  {
    position: { x: -6, y: 2, z: 10 },
    size: { x: 8, y: 4, z: 0.1 },
  },
  {
    position: { x: 6, y: 2, z: 10 },
    size: { x: 8, y: 4, z: 0.1 },
  },
  {
    position: { x: -6, y: 2, z: -10 },
    size: { x: 8, y: 4, z: 0.1 },
  },
  {
    position: { x: 6, y: 2, z: -10 },
    size: { x: 8, y: 4, z: 0.1 },
  },
]

WALLS.forEach((wall) => {
  const geometry = new BoxGeometry(wall.size.x, wall.size.y, wall.size.z)

  const material = new MeshStandardMaterial({ color: 0x555555 })

  const mesh = new Mesh(geometry, material)
  mesh.position.set(wall.position.x, wall.position.y, wall.position.z)
  scene.add(mesh)
})

function removeTemperatureLabel(idSensor: string) {
  const sprite = spriteLabels[idSensor]
  if (sprite) {
    scene.remove(sprite)
    sprite.material.dispose()
    sprite.geometry.dispose()
    delete spriteLabels[idSensor]
  }
}

function removeLighting(position: Vector3) {
  const lights = scene.children.filter(child => child instanceof PointLight) as PointLight[]
  const light = lights.find(light => light.position.equals(position))
  if (light)
    scene.remove(light)
}

const floorGeometry = new PlaneGeometry(20, 20)
const floorMaterial = new MeshLambertMaterial({ color: 0xFDFDDF, side: DoubleSide })
const floor = new Mesh(floorGeometry, floorMaterial)
floor.rotation.x = Math.PI / 2
floor.position.y += 0.1
scene.add(floor)

const INDICATORS = [
  {
    position: { x: -8, y: 1, z: -3 },
    variable: 'm4M9PKXeoVU6JTetxJkc8M',
  },
  {
    position: { x: -8, y: 1, z: 3 },
    variable: '2G536ShZ7TPfch3J4Hc3nz',
  },
  {
    position: { x: -4, y: 1, z: -3 },
    variable: '2xvERttGfGfUNu9QJsSJpw',
  },
  {
    position: { x: -4, y: 1, z: 3 },
    variable: '3G536ShZ7TPfch3J4Hc3nz',
  },
  {
    position: { x: 0, y: 1, z: -3 },
    variable: '3xvERttGfGfUNu9QJsSJpw',
  },
  {
    position: { x: 0, y: 1, z: 3 },
    variable: '4G536ShZ7TPfch3J4Hc3nz',
  },
  {
    position: { x: 4, y: 1, z: -3 },
    variable: '4xvERttGfGfUNu9QJsSJpw',
  },
  {
    position: { x: 4, y: 1, z: 3 },
    variable: '5G536ShZ7TPfch3J4Hc3nz',
  },
  {
    position: { x: 8, y: 1, z: -3 },
    variable: '5xvERttGfGfUNu9QJsSJpw',
  },
  {
    position: { x: 8, y: 1, z: 3 },
    variable: '6G536ShZ7TPfch3J4Hc3nz',
  },
  {
    position: { x: 9, y: 1, z: -9 },
    variable: '5xvERttGfGfUNu9QJsSJpw',
  },
  {
    position: { x: -9, y: 1, z: -9 },
    variable: '6G536ShZ7TPfch3J4Hc3nz',
  },
  {
    position: { x: 9, y: 1, z: 9 },
    variable: '5xvERttGfGfUNu9QJsSJpw',
  },
  {
    position: { x: -9, y: 1, z: 9 },
    variable: '6G536ShZ7TPfch3J4Hc3nz',
  },
]

const roomName = [
  {
    position: { x: 0, y: -2, z: 7 },
    name: 'Pretunel',
  },
  {
    position: { x: -8, y: -2, z: 0 },
    name: 'Tunel 1',
  },
  {
    position: { x: -4, y: -2, z: 0 },
    name: 'Tunel 2',
  },
  {
    position: { x: 0, y: -2, z: 0 },
    name: 'Tunel 3',
  },
  {
    position: { x: 4, y: -2, z: 0 },
    name: 'Tunel 4',
  },
  {
    position: { x: 8, y: -2, z: 0 },
    name: 'Tunel 5',
  },
  {
    position: { x: 0, y: -2, z: -7 },
    name: 'Posttunel',
  },

]

roomName.forEach((room) => {
  addRoomName(new Vector3(room.position.x, room.position.y, room.position.z), room.name)
})

function addRoomName(position: Vector3, name: string) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context)
    return
  const fontSize = 112
  canvas.width = 600
  canvas.height = 300
  context.fillStyle = '#252E42' // Color del texto
  // Bold
  context.font = `bold ${fontSize}px Arial`
  context.fillText(name, 50, 75)

  const texture = new TextureLoader().load(canvas.toDataURL())
  const material = new MeshBasicMaterial({ map: texture, transparent: true })
  const spriteGeometry = new PlaneGeometry(1, 1)
  const spriteMesh = new Mesh(spriteGeometry, material)
  spriteMesh.scale.set(2, 1, 1)
  spriteMesh.position.copy(position).add(new Vector3(0, 2, 0))
  spriteMesh.position.y += 0.2
  spriteMesh.rotation.x = -Math.PI / 2

  scene.add(spriteMesh)
}

function addTemperatureLabel(position: Vector3, temperature: number, idSensor: string) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context)
    return
  const fontSize = 85
  canvas.width = 400
  canvas.height = 200
  context.fillStyle = '#036888' // Color del texto

  context.font = `${fontSize}px Arial`
  context.fillText(`-${temperature} °C`, 50, 75)

  const texture = new TextureLoader().load(canvas.toDataURL())
  const material = new SpriteMaterial({ map: texture, transparent: true })
  const sprite = new Sprite(material)
  spriteLabels[idSensor] = sprite
  sprite.scale.set(2, 1, 1)
  sprite.position.copy(position).add(new Vector3(0, 2, 0))

  scene.add(sprite)
}

function adjustLightingBasedOnTemperature(position: Vector3, temperature: number) {
  let color: Color
  const intensity = 10
  if (temperature < 10)
    color = new Color(0x0000FF)
  else if (temperature >= 10 && temperature < 20)
    color = new Color(0x00FF00)
  else if (temperature >= 20 && temperature < 30)
    color = new Color(0xFFFF00)
  else
    color = new Color(0xFF0000)

  const light = new PointLight(color, intensity, 80)
  light.position.set(position.x, position.y, position.z)
  scene.add(light)
}

function onProcessedData(data: any) {
  const temperature = data.value.toFixed(2)
  const variable = data.variable
  const indicator = INDICATORS.find(indicator => indicator.variable === variable)
  if (!indicator)
    return
  removeLighting(new Vector3(indicator.position.x, indicator.position.y, indicator.position.z))
  removeTemperatureLabel(variable)
  adjustLightingBasedOnTemperature(new Vector3(indicator.position.x, indicator.position.y, indicator.position.z), +temperature)
  addTemperatureLabel(new Vector3(indicator.position.x, indicator.position.y, indicator.position.z), temperature, variable)
}

const loader = new TextureLoader()
// metal
const texture = loader.load('https://res.cloudinary.com/dwnzoup02/image/upload/v1706813405/Aqua-Chile_m6ityi.png')
const spriteList = [
  {
    position: { x: 0, y: 2, z: 4 },
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    position: { x: 10.1, y: 2, z: 0 },
    rotation: { x: 0, y: Math.PI / 2, z: 0 },
  },
  {
    position: { x: 0, y: 2, z: -4.2 },
    rotation: { x: 0, y: Math.PI, z: 0 },
  },
  {
    position: { x: -10.1, y: 2, z: 0 },
    rotation: { x: 0, y: -Math.PI / 2, z: 0 },
  },
]
spriteList.forEach((sprite) => {
  const spriteMaterial = new MeshBasicMaterial({ map: texture, transparent: true })
  const spriteGeometry = new PlaneGeometry(1, 1)
  const spriteMesh = new Mesh(spriteGeometry, spriteMaterial)

  spriteMesh.scale.set(3, 3, 2)
  spriteMesh.position.set(sprite.position.x, sprite.position.y, sprite.position.z)
  spriteMesh.rotation.set(sprite.rotation.x, sprite.rotation.y, sprite.rotation.z)
  spriteMesh.position.z += 0.1
  scene.add(spriteMesh)
})

scene.add(camera)

function loop() {
  rederer.render(scene, camera)
  requestAnimationFrame(loop)
}
watch(aspectRatio, () => {
  updateCamera()
  updateRenderer()
})

onMounted(() => {
  rederer = new WebGLRenderer({
    canvas: experience.value as HTMLCanvasElement,
    alpha: true,
    antialias: true,
  })
  const light = new AmbientLight(0xFFFFFF, 1)
  scene.add(light)
  control = new OrbitControls(camera, rederer.domElement)
  control.enableDamping = true
  updateRenderer()
  updateCamera()
  loop()

  INDICATORS.forEach((indicator) => {
    const topic = `b7a3b581-003e-40f5-a7c7-21dbe9e0372e/SALMONESAYSEN_LOS_CANELOS/${indicator.variable}/sdata`
    eventBus.on(topic, onProcessedData)
  })
})

onUnmounted(() => {
  INDICATORS.forEach((indicator) => {
    const topic = `b7a3b581-003e-40f5-a7c7-21dbe9e0372e/SALMONESAYSEN_LOS_CANELOS/${indicator.variable}/sdata`
    eventBus.off(topic)
  })
})

function updateRenderer() {
  rederer.setSize(widthContainer.value, height.value)
  rederer.setPixelRatio(window.devicePixelRatio)
}

function updateCamera() {
  camera.aspect = aspectRatio.value
  camera.updateProjectionMatrix()
}
</script>

<template>
  <div class="z-[9999]">
    <canvas ref="experience" />
  </div>
</template>
