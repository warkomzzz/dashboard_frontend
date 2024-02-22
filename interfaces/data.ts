export interface HistoryData {
  data: TableData[]
  average: Average[]
}
export interface Average {
  id?: string | number
  dId: string
  plantId: string
  createdAt: string
  variable: string
  totalizator?: number
  unit: string
  value: number
  variableFullName: string
}

export interface Datum {
  value: number
  variable: string
  createdAt: string
  totalizator: number
}

export interface TableData {
  id?: string | number
  plantId?: string
  dId: string
  variable?: string
  variableFullName: string
  unit?: string
  value: number
  totalizator?: number
  createdAt: string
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
