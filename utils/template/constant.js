const widgetsTypes = [
  { label: 'Grafico de Linea', value: 'numberchart' },
  { label: 'Gauge', value: 'gaugechart' },
  { label: 'Indicador', value: 'indicator' },
  { label: 'Switch', value: 'switch' },
  { label: 'Botón', value: 'button' }
]
const icons = [
  { label: 'Temperatura', value: 'temperature' },
  { label: 'Sol', value: 'sun' },
  { label: 'Molino', value: 'windmill' },
  { label: 'Olas', value: 'ripple' },
  { label: 'Gota', value: 'droplet' },
  { label: 'Lluvia', value: 'cloudrain' }
]
const fontSizes = [
  { label: 'Pequeño', value: 'text-sm' },
  { label: 'Mediano', value: 'text-lg' },
  { label: 'Grande', value: 'text-2xl' }
]
const fontColors = [
  { label: 'Rojo', value: '#e14dca' },
  { label: 'Verde', value: '#08f0c1' },
  { label: 'Azul', value: '#0a8df0' }
]
const widgetSizes = [
  { label: 'Pequeño', value: 'w-[23.9%]' },
  { label: 'Mediano', value: 'w-[49%]' },
  { label: 'Grande', value: 'w-full' }
]

const nconfig = {
  variableFullName: '',
  variable: '',
  selectedDevice: {
    name: 'Office',
    dId: 'OFF_2023'
  },
  decimalPlaces: 2,
  unit: '°C',
  variableType: 'input',
  widget: 'numberchart',
  icon: 'temperature',
  font: 'text-lg',
  fontColor: '#e14dca',
  chartTimeAgo: 60,
  variableSendFreq: 60,
  yAxismin: 0,
  yAxismax: 100,
  width: 'w-full',
  demo: true
}
const indConfig = {
  variableFullName: '',
  variable: '',
  selectedDevice: {
    name: 'Office',
    dId: 'OFF_2023'
  },
  variableType: 'input',
  widget: 'indicator',
  icon: 'temperature',
  font: 'text-lg',
  fontColor: '#e14dca',
  width: 'w-full'
}
const swconfig = {
  variableFullName: '',
  variable: '',
  selectedDevice: {
    name: 'Office',
    dId: 'OFF_2023'
  },
  message: '',
  variableType: 'output',
  widget: 'switch',
  icon: 'temperature',
  font: 'text-lg',
  fontColor: '#e14dca',
  width: 'w-full'
}
const buconfig = {
  variableFullName: '',
  variable: '',
  selectedDevice: {
    name: 'Office',
    dId: 'OFF_2023'
  },
  message: '',
  variableType: 'output',
  widget: 'button',
  icon: 'temperature',
  font: 'text-lg',
  fontColor: '#e14dca',
  textButton: '',
  width: 'w-full'
}

export {
  widgetsTypes,
  icons,
  fontSizes,
  fontColors,
  widgetSizes,
  nconfig,
  indConfig,
  swconfig,
  buconfig
}
