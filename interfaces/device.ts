import type { Client } from './client'

export enum Font {
  TextLg = 'text-lg',
}

export enum FontColor {
  A208F0 = '#a208f0',
  E14Dca = '#e14dca',
  F08A08 = '#f08a08',
  F0E208 = '#f0e208',
  The08F0C1 = '#08f0c1',
  The0A8Df0 = '#0a8df0',
}

export enum Icon {
  Bulb = 'bulb',
  Circle = 'circle',
  Ripple = 'ripple',
  RulerMeasure = 'ruler-measure',
  Temperature = 'temperature',
  Wave = 'wave',
  Wind = 'wind',
  Windmill = 'windmill',
}

export enum ArrayType {
  Alimentacion = 'ALIMENTACION',
  Caudal = 'CAUDAL',
  Multi = 'MULTI',
  Nivel = 'NIVEL',
  Potencia = 'potencia',
  Presion = 'PRESION',
  Temperatura = 'TEMPERATURA',
  TypeNivel = 'nivel',
}

export enum Unit {
  C = '°C',
  Empty = '%',
  HrsFunc = 'Hrs Func',
  LS = 'L/s',
  M = 'm',
  Pa = 'Pa',
  RPM = 'RPM',
  UnitLS = 'l/s',
}

export type VariableType = 'input' | 'output'

export type WidgetEnum = 'button' | 'gauge' | 'indicator' | 'level' | 'multinumberchart' | 'numberchart' | 'switch' | 'value' | 'video' | 'singleButton' | 'slider' | 'valueIndicator' | 'ControlPanel' | 'scada' | 'heatmap'| 'kpi'

export type ScreenType = 'column' | 'default'

export interface ArrayElement {
  variableFullName: string
  variable: string
  type?: ArrayType
  unit: Unit
  variableType: VariableType
  widget: WidgetEnum
  icon: Icon
  font: Font
  fontColor: FontColor
  variableSendFreq: string
  yAxismin: number | string
  yAxismax: number | string
  width: string
  multi: boolean
}

export interface WidgetElement {
  device?: string
  variableFullName: string
  variable: string
  variableType?: string
  widget?: string
  font?: string
  fontColor?: string
  variableSendFreq?: number | string
  selectedDevice?: SelectedDevice
  unit?: string
  yAxismin?: number
  yAxismax?: number | string
  demo?: boolean
  isMulti?: boolean
  icon?: string
  type?: string
  fontColorEnable?: string
  fontColorDisable?: string
  fontColorOne?: string
  fontColorTwo?: string
  textButtonOne?: string
  textControlOne?: string
  textButtonTwo?: string
  textControlTwo?: string
  messageOne?: string
  messageTwo?: string
  maxValue?: number
  minValue?: number
  textButton?: string
  isInverted?: boolean
  position?: {
    x: number
    y: number
    z: number
  }
  array?: ArrayElement[]
  product?: string
  conservation?: string
  weight?: number
  carts?: number
  isFreezed?: boolean
  isWarmed?: boolean
  isLoadingTunnel?: boolean
  isUnloadingTunnel?: boolean
  criticalPoint?: number
  tag?: string;
}

export interface SelectedDevice {
  plantId: string
  dId: string
}
export interface Screen {
  name: string
  type: string
  widgets: WidgetElement[]
}

export interface Template {
  id: string
  name: string
  description: string
  screens: Screen[]
  createdAt: Date
}

export interface Device {
  id: string
  dId: string
  name: string
  password: string
  template: Template
  alarms: any[]
  client: Client
  plantId: string
}

export interface PanelProcess {
  type: string
  isWarmed: boolean
  isFreezed: boolean
  isLoadingTunnel: boolean
  isUnloadingTunnel: boolean
  carts: number
  weight: number
  product: string
  conservation: string
  criticalPoint: number
}

export interface TableData {
  tipo: string
  kilos: { tunnel: string, kilos: number }[]
  carros: number
}

export interface Gauge {
  title: string
  value: number
  min: number
  max: number
  label: string
  color: string
}

export interface Tunnel {
  type: string
  start: number
  end: number
  kilos: number
  carros: number
}

// export interface TableData {
//   tipo: string;
//   kilos: { tunnel: string; kilos: number }[];
//   carros: number;
//   averageWeight: number; // Promedio de kilos
//   averageCart: number; // Promedio de carros
// }