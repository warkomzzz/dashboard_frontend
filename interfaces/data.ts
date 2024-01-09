export interface HistoryData {
  data: TableData[]
  average: Average[]
}
export interface Average {
  _id: any
  dId: string
  variableFullName: string
  value: number
  unit: string
  totalizator?: number
  time: string
}

export interface Datum {
  value: number
  variable: string
  time: string
  totalizator: number
}

export interface TableData {
  _id: string | number
  dId: string
  variableFullName: string
  value: number
  unit: string
  variable: string
  totalizator?: number
  time: string
}

export interface Data {
  data: Datum[]
}

export interface SingleData {
  data: Datum
}

export interface DataChart {
  x: string
  y: number
}
