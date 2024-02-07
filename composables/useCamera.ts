import type { Vector3 } from 'three'
import { PerspectiveCamera } from 'three'

export default function useCamera(width: Ref<number>, height: Ref<number>) {
  const aspectRatio = computed(() => width.value / height.value)

  const camera = ref(new PerspectiveCamera(80, aspectRatio.value, 0.1, 1000))
  camera.value.position.set(0, 10, 20)

  watch(aspectRatio, (newAspectRatio) => {
    if (camera.value) {
      camera.value.aspect = newAspectRatio
      camera.value.updateProjectionMatrix()
    }
  })

  function updateCameraPosition(position: Vector3) {
    camera.value.position.set(position.x, position.y, position.z)
  }

  return { camera: camera.value, updateCameraPosition }
}
