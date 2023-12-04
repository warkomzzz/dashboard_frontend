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
  RespaldoIcon,
  TrazabilidadIcon,
  IngelsaIcon,
} from '~~/components/assets/icons';

interface Hours {
  value: number;
  label: string;
}

interface Menu {
  title: string;
  icon: any;
  route: string;
}

export const MENUS: Menu[] = [
  {
    title: 'Manuales',
    icon: ManualIcon,
    route: '/manuales',
  },
  {
    title: 'Documentos',
    icon: DocumentIcon,
    route: '/documentos',
  },
  {
    title: 'Planos',
    icon: PlansIcon,
    route: '/planos',
  },
  {
    title: 'Respaldo',
    icon: RespaldoIcon,
    route: '/respaldos',
  },
  {
    title: 'IoT',
    icon: IotIcon,
    route: '/iot',
  },
  {
    title: 'Certificaciones',
    icon: CertificationIcon,
    route: '/certificaciones',
  },
  {
    title: 'Trazabilidad y Gestión de Activos',
    icon: TrazabilidadIcon,
    route: '/trazabilidad-y-gestion-activos',
  },
  {
    title: 'Ordenes de Trabajo',
    icon: OrdenTrabajoIcon,
    route: '/OT',
  },
  {
    title: 'Demos',
    icon: DemoIcon,
    route: '/demos',
  },
  {
    title: 'Contacto',
    icon: ContactIcon,
    route: '/contacto',
  },
  {
    title: 'Machine Learning',
    icon: MachineLearningIcon,
    route: '/machine-learning',
  },
  {
    title: 'Presentación',
    icon: IngelsaIcon,
    route: '/presentacion',
  }
];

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
];
