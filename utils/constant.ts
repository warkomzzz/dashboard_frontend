import {
  CertificationIcon,
  ContactIcon,
  DemoIcon,
  DocumentIcon,
  IotIcon,
  MachineLearningIcon,
  ManualIcon,
  OrdenTrabajoIcon,
  PlansIcon,
  PlantIcon,
  RespaldoIcon,
} from '~~/components/assets/icons'

interface Hours {
  value: number
  label: string
}

interface Turns {
  value: string
  label: string
}

interface Menu {
  title: string
  icon: any
  route: string
  description?: string
  supervisor?: boolean
  erp?: boolean
}

export const MENUS: Menu[] = [
  {
    title: 'Manuales',
    icon: ManualIcon,
    route: '/manuales',
    description: 'Manuales de usuario y de instalación',
  },
  {
    title: 'Documentos',
    icon: DocumentIcon,
    route: '/documentos',
    description: 'Documentos de uso y de instalación',

  },
  {
    title: 'Planos',
    icon: PlansIcon,
    route: '/planos',
    description: 'Planos de instalación',
  },
  {
    title: 'Respaldo',
    icon: RespaldoIcon,
    route: '/respaldos',
    description: 'Respaldo de información',
  },
  {
    title: 'IoT',
    icon: IotIcon,
    route: '/iot',
    description: 'Plataforma de monitoreo de sensores y actuadores',
  },
  {
    title: 'Certificaciones',
    icon: CertificationIcon,
    route: '/certificaciones',
    description: 'Certificaciones de los equipos',
  },
  {
    title: 'Plantas',
    icon: PlantIcon,
    route: '/plantas',
    description: 'Plantas',
    supervisor: true,
  },
  {
    title: 'Orden de Trabajo',
    icon: OrdenTrabajoIcon,
    route: '/OT',
    description: 'Orden de Trabajo',
    supervisor: true,
    erp: true,
  },
  {
    title: 'Demos',
    icon: DemoIcon,
    route: '/demos',
    description: 'Demos de nuestros productos',
  },
  {
    title: 'Contacto',
    icon: ContactIcon,
    route: '/contacto',
    description: 'Contacto con el equipo de soporte',
  },
  {
    title: 'Machine Learning',
    icon: MachineLearningIcon,
    route: '/machine-learning',
    description: 'Sección de Machine Learning',
  },
]

export const HOURS: Hours[] = [
  { value: 60, label: '1 hora' },
  { value: 120, label: '2 horas' },
  { value: 180, label: '3 horas' },
  { value: 240, label: '4 horas' },
  { value: 300, label: '5 horas' },
  { value: 360, label: '6 horas' },
  { value: 420, label: '7 horas' },
  { value: 480, label: '8 horas' },
  { value: 540, label: '9 horas' },
  { value: 600, label: '10 horas' },
  { value: 660, label: '11 horas' },
  { value: 720, label: '12 horas' },
  { value: 780, label: '13 horas' },
  { value: 840, label: '14 horas' },
  { value: 900, label: '15 horas' },
  { value: 960, label: '16 horas' },
  { value: 1020, label: '17 horas' },
  { value: 1080, label: '18 horas' },
  { value: 1140, label: '19 horas' },
  { value: 1200, label: '20 horas' },
  { value: 1260, label: '21 horas' },
  { value: 1320, label: '22 horas' },
  { value: 1380, label: '23 horas' },
  { value: 1440, label: '24 horas' },
]

export const TURNS: Turns[] = [
  { value: 'todos', label: 'Todos los Turnos' },
  { value: 'dia', label: 'Turno Dia' },
  { value: 'tarde', label: 'Turno Tarde' },
  { value: 'noche', label: 'Turno Noche' },
]