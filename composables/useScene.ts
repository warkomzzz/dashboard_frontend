import type { Object3D, Vector3 } from 'three'
import { Color, Scene } from 'three'

export function useScene() {
  const scene = ref(new Scene())

  scene.value.background = new Color(0xAAAAAA)

  function addObject(object: Object3D) {
    scene.value.add(object)
  }

  function removeObject(object: Object3D) {
    scene.value.remove(object)
  }
  return { scene: scene.value, addObject, removeObject }
}
