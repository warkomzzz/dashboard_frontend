import { WebGLRenderer } from 'three'

export default function useRenderer(experienceRef: Ref<HTMLCanvasElement | null>, width: Ref<number>, height: Ref<number>) {
  const renderer = ref<WebGLRenderer>()

  function initRenderer() {
    if (!experienceRef.value)
      return
    renderer.value = new WebGLRenderer({
      canvas: experienceRef.value,
      antialias: true,
      alpha: true,
    })
    renderer.value.setSize(width.value, height.value)
    renderer.value.setPixelRatio(window.devicePixelRatio)
  }

  function updateRendererSize() {
    if (!renderer.value)
      return
    renderer.value.setSize(width.value, height.value)
    renderer.value.setPixelRatio(window.devicePixelRatio)
  }

  onMounted(() => {
    initRenderer()
  })

  onUnmounted(() => {
    if (renderer.value)
      renderer.value.dispose()
  })

  watch([width, height], () => {
    updateRendererSize()
  })

  return { renderer, updateRendererSize }
}
