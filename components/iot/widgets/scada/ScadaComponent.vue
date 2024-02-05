<script setup lang="ts">
import { AmbientLight, BoxGeometry, DoubleSide, Mesh, MeshBasicMaterial, MeshLambertMaterial, PerspectiveCamera, PlaneGeometry, Scene, SphereGeometry, WebGLRenderer } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

const experience = ref<HTMLCanvasElement | null>(null)
const { width, height } = useWindowSize()
let rederer: WebGLRenderer
let control: OrbitControls
const aspectRatio = computed(() => width.value / height.value)
const camera = new PerspectiveCamera(75, aspectRatio.value, 0.1, 1000)
const scene = new Scene()

camera.position.set(0, 10, 10)

const geometryFrontWall = new BoxGeometry(20, 4, 0.1)
const materialFrontWall = new MeshLambertMaterial({ color: 0x808080 }) // metal 0x808080
const frontWall = new Mesh(geometryFrontWall, materialFrontWall)
frontWall.position.set(0, 2, -2)
scene.add(frontWall)

const geometryBackWall = new BoxGeometry(20, 4, 0.1)
const materialBackWall = new MeshLambertMaterial({ color: 0x808080 }) // metal 0x808080
const backWall = new Mesh(geometryBackWall, materialBackWall)
backWall.position.set(0, 2, -10)
scene.add(backWall)

const geometryLeftWall = new BoxGeometry(0.1, 4, 20)
const materialLeftWall = new MeshLambertMaterial({ color: 0x808080 }) // metal 0x808080
const leftWall = new Mesh(geometryLeftWall, materialLeftWall)
leftWall.position.set(-10, 2, 0)
scene.add(leftWall)

const geometryRightWall = new BoxGeometry(0.1, 4, 20)
const materialRightWall = new MeshLambertMaterial({ color: 0x808080 }) // metal 0x808080
const rightWall = new Mesh(geometryRightWall, materialRightWall)
rightWall.position.set(10, 2, 0)
scene.add(rightWall)

const geometryOpenWallLeft = new BoxGeometry(8, 4, 0.1)
const materialOpenWallLeft = new MeshLambertMaterial({ color: 0x808080 }) // metal 0x808080
const openWallLeft = new Mesh(geometryOpenWallLeft, materialOpenWallLeft)
openWallLeft.position.set(-6, 2, 10)
scene.add(openWallLeft)

const floorGeometry = new PlaneGeometry(20, 20)
const floorMaterial = new MeshLambertMaterial({ color: 0xFDFDDF, side: DoubleSide })
const floor = new Mesh(floorGeometry, floorMaterial)
floor.rotation.x = Math.PI / 2
scene.add(floor)

const ambientLight = new AmbientLight(0xFFFFFF) // soft white light
scene.add(camera)
scene.add(ambientLight)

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
    antialias: true,
  })
  control = new OrbitControls(camera, rederer.domElement)
  control.enableDamping = true
  updateRenderer()
  updateCamera()
  loop()
})

function updateRenderer() {
  rederer.setSize(width.value, height.value)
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
