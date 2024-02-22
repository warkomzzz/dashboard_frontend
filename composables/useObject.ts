import type { Scene,
} from 'three'
import { BoxGeometry, Color, DoubleSide, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, PlaneGeometry, PointLight, Sprite, SpriteMaterial, TextureLoader, Vector3 } from 'three'

export default function useObject(scene: Scene) {
  const spriteLabels = ref<{ [key: string]: Sprite }>()

  function createWalls() {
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
  }
  function createFloor() {
    const floorGeometry = new PlaneGeometry(20, 20)
    const floorMaterial = new MeshLambertMaterial({ color: 0xFDFDDF, side: DoubleSide })
    const floor = new Mesh(floorGeometry, floorMaterial)
    floor.rotation.x = Math.PI / 2
    floor.position.y += 0.1
    scene.add(floor)
  }

  function addTemperatureLabel(position: Vector3, temperature: number, variable: string) {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context)
      return
    const fontSize = 85
    canvas.width = 400
    canvas.height = 200
    context.fillStyle = '#036888' // Color del texto

    context.font = `${fontSize}px Arial`
    context.fillText(`${temperature} °C`, 50, 75)

    const texture = new TextureLoader().load(canvas.toDataURL())
    const material = new SpriteMaterial({ map: texture, transparent: true })
    const sprite = new Sprite(material)
    spriteLabels[variable] = sprite
    sprite.scale.set(2, 1, 1)
    sprite.position.copy(position).add(new Vector3(0, 2, 0))

    scene.add(sprite)
  }

  function adjustLightingBasedOnTemperature(position: Vector3, temperature: number) {
    let color: Color
    const intensity = 10
    if (temperature <= 10 && temperature > 0)
      color = new Color(0xFF0000)
    else if (temperature <= 0 && temperature > -15)
      color = new Color(0xFFFF00)
    else
      color = new Color(0x00FF00)

    const light = new PointLight(color, intensity, 80)
    light.position.set(position.x, position.y, position.z)
    scene.add(light)
  }

  function removeTemperatureLabel(variable: string) {
    const sprite = spriteLabels[variable]
    if (sprite) {
      scene.remove(sprite)
      delete spriteLabels[variable]
    }
  }

  function removeLighting(position: Vector3) {
    const lights = scene.children.filter(child => child instanceof PointLight) as PointLight[]
    const light = lights.find(light => light.position.equals(position))
    if (light)
      scene.remove(light)
  }

  createWalls()
  createFloor()

  return {
    removeLighting,
    removeTemperatureLabel,
    addTemperatureLabel,
    adjustLightingBasedOnTemperature,
  }
}
