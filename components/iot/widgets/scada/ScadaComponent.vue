<script setup lang="ts">
import { AmbientLight, ArrowHelper, BoxGeometry, Color, DoubleSide, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshPhysicalMaterial, PerspectiveCamera, PlaneGeometry, PointLight, Scene, Sprite, SpriteMaterial, TextureLoader, Vector3, WebGLRenderer } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

const experience = ref<HTMLCanvasElement | null>(null)
const { width, height } = useWindowSize()

const widthContainer = computed(() => width.value > 1280 ? width.value - 300 : width.value)

let rederer: WebGLRenderer
let control: OrbitControls
const aspectRatio = computed(() => widthContainer.value / height.value)
const camera = new PerspectiveCamera(80, aspectRatio.value, 0.1, 1000)
const scene = new Scene()
/* const raycaster = new Raycaster()
const mouse = new Vector2() */

camera.position.set(0, 10, 20)

const WALLS = [
  {
    position: { x: 0, y: 2, z: -2 },
    size: { x: 20, y: 4, z: 0.1 },
  },
  {
    position: { x: 5, y: 2, z: -6 },
    size: { x: 0.1, y: 4, z: 8 },
  },
  {
    position: { x: 0, y: 2, z: -6 },
    size: { x: 0.1, y: 4, z: 8 },
  },
  {
    position: { x: -5, y: 2, z: -6 },
    size: { x: 0.1, y: 4, z: 8 },
  },
  {
    position: { x: 0, y: 2, z: -10 },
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
]

WALLS.forEach((wall) => {
  const geometry = new BoxGeometry(wall.size.x, wall.size.y, wall.size.z)
  // Color Metalizado

  const material = new MeshPhysicalMaterial({ color: 0xFDFDFD, metalness: 0.8, roughness: 0.3 })

  const mesh = new Mesh(geometry, material)
  mesh.position.set(wall.position.x, wall.position.y, wall.position.z)
  scene.add(mesh)
})

const floorGeometry = new PlaneGeometry(20, 20)
const floorMaterial = new MeshLambertMaterial({ color: 0xFDFDDF, side: DoubleSide })
const floor = new Mesh(floorGeometry, floorMaterial)
floor.rotation.x = Math.PI / 2
floor.position.y += 0.1
scene.add(floor)

const INDICATORS = [
  {
    position: { x: -9, y: 1, z: -9 },
    length: 6,
  },
  {
    position: { x: -6, y: 1, z: -3 },
    length: 4,
  },
  {
    position: { x: -4, y: 1, z: -9 },
    length: 6,
  },
  {
    position: { x: -1, y: 1, z: -3 },
    length: 4,
  },
  {
    position: { x: 1, y: 1, z: -9 },
    length: 6,
  },
  {
    position: { x: 4, y: 1, z: -3 },
    length: 4,
  },
  {
    position: { x: 6, y: 1, z: -9 },
    length: 6,
  },
  {
    position: { x: 9, y: 1, z: -3 },
    length: 4,
  },
  {
    position: { x: 9, y: 1, z: 9 },
    length: 6,
  },
  {
    position: { x: -9, y: 1, z: 9 },
    length: 6,
  },
]

function addTemperatureLabel(position: Vector3, temperature: number) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context)
    return

  const fontSize = 64 // Tamaño de la fuente para el texto
  canvas.width = 200
  canvas.height = 100
  context.fillStyle = '#036888' // Color del texto
  context.font = `${fontSize}px Arial`
  context.fillText(`${temperature} °C`, 50, 75)

  const texture = new TextureLoader().load(canvas.toDataURL())
  const material = new SpriteMaterial({ map: texture, transparent: true })
  const sprite = new Sprite(material)
  sprite.scale.set(2, 1, 1)
  sprite.position.copy(position).add(new Vector3(0, 2, 0)) // Ajusta la posición según necesites

  scene.add(sprite)
}

function adjustLightingBasedOnTemperature(position: Vector3, temperature: number) {
  let color: Color
  const intensity = 5 // Ajusta esto según las necesidades de tu escena

  // Define los rangos de temperatura y asigna colores
  if (temperature < 10)
    color = new Color(0x0000FF) // Azul para bajas temperaturas
  else if (temperature >= 10 && temperature < 20)
    color = new Color(0x00FF00) // Verde para temperaturas moderadas
  else if (temperature >= 20 && temperature < 30)
    color = new Color(0xFFFF00) // Amarillo para temperaturas cálidas
  else
    color = new Color(0xFF0000) // Rojo para temperaturas altas

  // Crea o ajusta la luz basada en la temperatura
  const light = new PointLight(color, intensity, 50)
  light.position.set(position.x, position.y, position.z)
  scene.add(light)
}

INDICATORS.forEach((indicator) => {
  const temperature = Math.floor(Math.random() * 40) + 1
  const direction = new Vector3(0, 1, 0)
  const origen = new Vector3().copy(indicator.position)
  const lenght = indicator.length
  const color = 0x555555
  const arrow = new ArrowHelper(direction, origen, lenght, color, 1)
  scene.add(arrow)
  addTemperatureLabel(new Vector3(indicator.position.x, indicator.position.y + indicator.length - 1, indicator.position.z), temperature)
  adjustLightingBasedOnTemperature(new Vector3(indicator.position.x, indicator.position.y, indicator.position.z), +temperature)
})

const loader = new TextureLoader()
// metal
const texture = loader.load('https://res.cloudinary.com/dwnzoup02/image/upload/v1706813405/Aqua-Chile_m6ityi.png')
const spriteList = [
  {
    position: { x: 0, y: 2, z: -2 },
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    position: { x: 10.1, y: 2, z: 0 },
    rotation: { x: 0, y: Math.PI / 2, z: 0 },
  },
  {
    position: { x: 0, y: 2, z: -10.2 },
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
