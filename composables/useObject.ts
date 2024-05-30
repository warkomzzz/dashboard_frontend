import type { Camera, Scene, WebGLRenderer,
} from 'three'
import { BoxGeometry, Color, DoubleSide, EventDispatcher, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, PlaneGeometry, PointLight, Raycaster, ShaderMaterial, SphereGeometry, Sprite, SpriteMaterial, TextureLoader, Vector2, Vector3 } from 'three'

export default function useObject(renderer: WebGLRenderer, scene: Scene, camera: Camera) {
  const spriteLabels = ref<{ [key: string]: Sprite }>()
  function createWalls() {
    const loader = new TextureLoader()
    // metal
    const texture = loader.load('https://res.cloudinary.com/dwnzoup02/image/upload/v1706813405/Aqua-Chile_m6ityi.png')
    const spriteList = [
      {
        position: { x: 15.1, y: 2, z: 0 },
        rotation: { x: 0, y: Math.PI / 2, z: 0 },
      },
      {
        position: { x: -15.1, y: 2, z: 0 },
        rotation: { x: 0, y: -Math.PI / 2, z: 0 },
      },
    ]
    const spriteFanList = [
      {
        position: { x: -9.2, y: 2, z: 0 },
      },
      {
        position: { x: -3.2, y: 2, z: 0 },
      },
      {
        position: { x: 2.9, y: 2, z: 0 },
      },
      {
        position: { x: 8.9, y: 2, z: 0 },
      },
      {
        position: { x: 14.9, y: 2, z: 0 },
      }
    ]

    const textureFan = loader.load('https://res.cloudinary.com/dwnzoup02/image/upload/v1712261703/assets_project/svg_scada/fan_topview_ygtpox.svg')

    spriteFanList.forEach((sprite) => {
      const spriteFanMaterial = new MeshLambertMaterial({ map: textureFan, transparent: true })
      const spriteFanGeometry = new BoxGeometry(1, 1, 0.1)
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
          x: -12,
          y: 2,
          z: 6
        }
      },
      {
        position: {
          x: -6,
          y: 2,
          z: 6
        },
      },
      {
        position: {
          x: 0,
          y: 2,
          z: 6
        },
      },
      {
        position: {
          x: 6,
          y: 2,
          z: 6
        },
      },
      {
        position: {
          x: 12,
          y: 2,
          z: 6
        },
      },
      {
        position: {
          x: -12,
          y: 2,
          z: 5.8
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }

      },
      {
        position: {
          x: -6,
          y: 2,
          z: 5.8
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
          z: 5.8
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 6,
          y: 2,
          z: 5.8
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 12,
          y: 2,
          z: 5.8
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: -12,
          y: 2,
          z: -6
        },
      },
      {
        position: {
          x: -6,
          y: 2,
          z: -6
        },
      },
      {
        position: {
          x: 0,
          y: 2,
          z: -6
        },
      },
      {
        position: {
          x: 6,
          y: 2,
          z: -6
        },
      },
      {
        position: {
          x: 12,
          y: 2,
          z: -6
        },
      },
      {
        position: {
          x: -12,
          y: 2,
          z: -6.2
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: -6,
          y: 2,
          z: -6.2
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
          z: -6.2
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 6,
          y: 2,
          z: -6.2
        },
        rotation: {
          x: 0,
          y: Math.PI,
          z: 0
        }
      },
      {
        position: {
          x: 12,
          y: 2,
          z: -6.2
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
        position: { x: 0, y: -2, z: 8 },
        name: 'Pretúnel',
        size: 'big'
      },
      {
        position: { x: -12, y: -2, z: 0 },
        name: 'Túnel 1',
      },
      {
        position: { x: -6, y: -2, z: 0 },
        name: 'Túnel 2',
      },
      {
        position: { x: 0, y: -2, z: 0 },
        name: 'Túnel 3',
      },
      {
        position: { x: 6, y: -2, z: 0 },
        name: 'Túnel 4',
      },
      {
        position: { x: 12, y: -2, z: 0 },
        name: 'Túnel 5',
      },
      {
        position: { x: 0, y: -2, z: -8 },
        name: 'Postúnel',
        size: 'big'
      },

    ]

    roomName.forEach((room) => {
      addRoomName(new Vector3(room.position.x, room.position.y, room.position.z), room.name)
    })
    const WALLS = [
      {
        position: { x: 0, y: 2, z: 6 },
        size: { x: 30, y: 4, z: 0.1 },
      },
      {
        position: { x: 9, y: 2, z: 0 },
        size: { x: 0.1, y: 4, z: 12 },
      },
      {
        position: { x: 3, y: 2, z: 0 },
        size: { x: 0.1, y: 4, z: 12 },
      },
      {
        position: { x: -3, y: 2, z: 0 },
        size: { x: 0.1, y: 4, z: 12 },
      },
      {
        position: { x: -9, y: 2, z: 0 },
        size: { x: 0.1, y: 4, z: 12 },
      },
      {
        position: { x: 0, y: 2, z: -6 },
        size: { x: 30, y: 4, z: 0.1 },
      },
      {
        position: { x: -15, y: 2, z: 0 },
        size: { x: 0.1, y: 4, z: 20 },
      },
      {
        position: { x: 15, y: 2, z: 0 },
        size: { x: 0.1, y: 4, z: 20 },
      },
      {
        position: { x: -8.5, y: 2, z: 10 },
        size: { x: 13, y: 4, z: 0.1 },
      },
      {
        position: { x: 8.5, y: 2, z: 10 },
        size: { x: 13, y: 4, z: 0.1 },
      },
      {
        position: { x: -8.5, y: 2, z: -10 },
        size: { x: 13, y: 4, z: 0.1 },
      },
      {
        position: { x: 8.5, y: 2, z: -10 },
        size: { x: 13, y: 4, z: 0.1 },
      },
    ]

    WALLS.forEach((wall) => {
      const geometry = new BoxGeometry(wall.size.x, wall.size.y, wall.size.z)

      const material = new ShaderMaterial({
        uniforms: {
          color1: { value: new Color('gray') },
          color2: { value: new Color('#f5f5f5') },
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
    document.addEventListener('click', (event) => {
      event.preventDefault()
      const raycaster = new Raycaster()
      const mouse = new Vector2()
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1
      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(scene.children.filter(type => type.type === 'Sprite'), true)
      if (intersects.length > 0) {
        const object = intersects[0].object
        console.log(object)
      }
    })
  }
  function createFloor() {
    const floorGeometry = new PlaneGeometry(30, 20)
    const floorMaterial = new MeshLambertMaterial({ color: 0xffffff, side: DoubleSide })
    const floor = new Mesh(floorGeometry, floorMaterial)
    floor.rotation.x = Math.PI / 2
    floor.position.y += 0.1
    scene.add(floor)
  }

  function addTemperatureLabel(position: Vector3, temperature: number, variable: string, tag: string) {
    let color: string
    if (temperature > -22)
      color = '#FF0000'
    else if (temperature >= -24 && temperature <= -22)
      color = '#FFFF00'
    else
    color = '#00FF00'
    if (temperature === 0)
      color = '#000000'

    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context)
      return
    const fontSize = 55
    context.strokeStyle = color // Color del borde
    if (tag.includes('AM')) {
      context.strokeStyle = '#2F3A52'
    }
    context.textAlign = 'center'
    context.textBaseline = 'middle'

    // Ensanchar

    context.lineWidth = 10
    context.strokeRect(0, 0, canvas.width, canvas.height)

    // padding

    context.strokeRect(0, 0, canvas.width, canvas.height/2)
    // Center text
    context.font = `50px sans-serif`
    context.fillStyle = '#000000'
    context.fillText(tag, 150, 40)

    context.fillStyle = color // Color del texto
    // Bold
    context.font = `bold ${fontSize}px sans-serif`
    context.fillText(`${temperature} °C `, 160, 115)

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
    removeTemperatureLabel,
    addTemperatureLabel,
  }
}
