import type { Camera, Scene, WebGLRenderer,
} from 'three'
import { BoxGeometry, Color, DoubleSide, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, PlaneGeometry, PointLight, Raycaster, ShaderMaterial, SphereGeometry, Sprite, SpriteMaterial, TextureLoader, Vector2, Vector3 } from 'three'
import { InteractionManager } from 'three.interactive'

export default function useObject(renderer: WebGLRenderer, scene: Scene, camera: Camera) {
  const spriteLabels = ref<{ [key: string]: Sprite }>()
  function createWalls() {
    const loader = new TextureLoader()
    // metal
    const texture = loader.load('https://res.cloudinary.com/dwnzoup02/image/upload/v1706813405/Aqua-Chile_m6ityi.png')
    const spriteList = [
      {
        position: { x: 10.1, y: 2, z: 0 },
        rotation: { x: 0, y: Math.PI / 2, z: 0 },
      },
      {
        position: { x: -10.1, y: 2, z: 0 },
        rotation: { x: 0, y: -Math.PI / 2, z: 0 },
      },
    ]
    const spriteFanList = [
      {
        position: { x: -6.1, y: 2, z: 0 },
      },
      {
        position: { x: -2.1, y: 2, z: 0 },
      },
      {
        position: { x: 1.9, y: 2, z: 0 },
      },
      {
        position: { x: 5.9, y: 2, z: 0 },
      },
      {
        position: { x: 9.9, y: 2, z: 0 },
      }
    ]

    const textureFan = loader.load('https://res.cloudinary.com/dwnzoup02/image/upload/v1712086216/assets_project/svg_scada/fan_ehduv9.svg')

    spriteFanList.forEach((sprite) => {
      const spriteFanMaterial = new MeshLambertMaterial({ map: textureFan, transparent: true })
      const spriteFanGeometry = new PlaneGeometry(1, 1)
      const spriteFanMesh = new Mesh(spriteFanGeometry, spriteFanMaterial)
      spriteFanMesh.scale.set(3, 3, 2)
      spriteFanMesh.position.set(sprite.position.x, sprite.position.y, sprite.position.z)
      spriteFanMesh.rotation.set(0, -Math.PI / 2, 0)
      scene.add(spriteFanMesh)
    })

    spriteList.forEach((sprite) => {
      const spriteMaterial = new MeshLambertMaterial({ map: texture, transparent: true })
      const spriteGeometry = new PlaneGeometry(1, 1)
      const spriteMesh = new Mesh(spriteGeometry, spriteMaterial)

      spriteMesh.scale.set(3, 3, 2)
      spriteMesh.position.set(sprite.position.x, sprite.position.y, sprite.position.z)
      spriteMesh.rotation.set(sprite.rotation.x, sprite.rotation.y, sprite.rotation.z)
      spriteMesh.position.z += 0.1
      scene.add(spriteMesh)
    })

    const textureDoor = loader.load('https://res.cloudinary.com/dwnzoup02/image/upload/v1712088856/assets_project/svg_scada/enclosure_rectangle_closed_v2v13n.svg')

    const spriteDoorList = [
      {
        position: {
          x: -8,
          y: 2,
          z: 4
        }
      },
      {
        position: {
          x: -4,
          y: 2,
          z: 4
        },
      },
      {
        position: {
          x: 0,
          y: 2,
          z: 4
        },
      },
      {
        position: {
          x: 4,
          y: 2,
          z: 4
        },
      },
      {
        position: {
          x: 8,
          y: 2,
          z: 4
        },
      },
      {
        position: {
          x: -8,
          y: 2,
          z: 3.8
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }

      },
      {
        position: {
          x: -4,
          y: 2,
          z: 3.8
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 0,
          y: 2,
          z: 3.8
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 4,
          y: 2,
          z: 3.8
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 8,
          y: 2,
          z: 3.8
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: -8,
          y: 2,
          z: -4
        },
      },
      {
        position: {
          x: -4,
          y: 2,
          z: -4
        },
      },
      {
        position: {
          x: 0,
          y: 2,
          z: -4
        },
      },
      {
        position: {
          x: 4,
          y: 2,
          z: -4
        },
      },
      {
        position: {
          x: 8,
          y: 2,
          z: -4
        },
      },
      {
        position: {
          x: -8,
          y: 2,
          z: -4.2
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: -4,
          y: 2,
          z: -4.2
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 0,
          y: 2,
          z: -4.2
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 4,
          y: 2,
          z: -4.2
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 8,
          y: 2,
          z: -4.2
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },

    ]

    spriteDoorList.forEach((sprite) => {
      const spriteMaterial = new MeshLambertMaterial({ map: textureDoor, transparent: true })
      const spriteGeometry = new PlaneGeometry(1, 1)
      const spriteMesh = new Mesh(spriteGeometry, spriteMaterial)

      spriteMesh.scale.set(4, 4, 2)
      spriteMesh.position.set(sprite.position.x, sprite.position.y, sprite.position.z)
      spriteMesh.rotation.set(sprite.rotation?.x || 0, sprite.rotation?.y || 0, sprite.rotation?.z || 0)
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
      context.fillStyle = '#000000' // Color del texto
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
      // Add event click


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

      const material = new ShaderMaterial({
        uniforms: {
          color1: { value: new Color('gray') },
          color2: { value: new Color('white') },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 color1;
          uniform vec3 color2;
          varying vec2 vUv;
          void main() {
            gl_FragColor = vec4(mix(color1, color2, vUv.y), 1.0);
          }
        `,
        wireframe: false
      })

      const mesh = new Mesh(geometry, material)
      mesh.position.set(wall.position.x, wall.position.y, wall.position.z)
      scene.add(mesh)
    })
  }
  function createFloor() {
    const floorGeometry = new PlaneGeometry(20, 20)
    const floorMaterial = new MeshLambertMaterial({ color: 0xffffff, side: DoubleSide })
    const floor = new Mesh(floorGeometry, floorMaterial)
    floor.rotation.x = Math.PI / 2
    floor.position.y += 0.1
    scene.add(floor)
  }

  function addTag(position: Vector3, tag: string) {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context)
      return
    const fontSize = 40
    context.lineWidth = 5
    context.fillStyle = '#000000' // Color del texto
    context.strokeRect(0, 0, canvas.width, canvas.height)
    // Right align text
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.font = `bold ${fontSize}px sans-serif`
    context.fillText(tag, 140, 70)

    const texture = new TextureLoader().load(canvas.toDataURL())
    const material = new SpriteMaterial({ map: texture, transparent: true })
    const sprite = new Sprite(material)
    sprite.scale.set(2, 1, 1)
    sprite.position.copy(position).add(new Vector3(0, 2, 0))
    sprite.position.y += 1.5
    scene.add(sprite)
  }

  function addTemperatureLabel(position: Vector3, temperature: number, variable: string) {
    let color: string
    if (temperature > -24)
      color = '#FF0000'
    else if (temperature <= -24 && temperature > -25)
      color = '#FFFF00'
    else
      color = '#00FF00'

    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context)
      return
    const fontSize = 60
    context.fillStyle = color // Color del texto
    context.strokeStyle = color // Color del borde
    context.textAlign = 'center'
    context.textBaseline = 'middle'

    context.lineWidth = 20
    context.strokeRect(0, 0, canvas.width, canvas.height)
    // Center text

    // Bold
    context.font = `bold ${fontSize}px Arial`
    context.fillText(`${temperature} °C `, 160, 70)

    const texture = new TextureLoader().load(canvas.toDataURL())
    const material = new SpriteMaterial({ map: texture, transparent: true })
    const sprite = new Sprite(material)
    spriteLabels[variable] = sprite
    sprite.scale.set(2, 1, 1)
    sprite.position.copy(position).add(new Vector3(0, 2, 0))
    scene.add(sprite)
  }

  function removeTemperatureLabel(variable: string) {
    const sprite = spriteLabels[variable]
    if (sprite) {
      scene.remove(sprite)
      delete spriteLabels[variable]
    }
  }

  createWalls()
  createFloor()

  return {
    addTag,
    removeTemperatureLabel,
    addTemperatureLabel,
  }
}
