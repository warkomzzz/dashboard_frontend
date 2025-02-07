export interface ProcessLogs {
  id:        string;
  client:    string;
  plantId:   string;
  dId:       string;
  tunnel:    string;
  day:       Day;
  state:     string;
  turn:      Turn;
  startTime: string;
  data:      Data;
  finished:  boolean;
  updatedAt: string;
  createdAt: string;
}

export interface Data {
  weight:       number;
  cart:         number;
  product:      Product;
  conservation: Conservation;
  time:         number;
  timeNominal:  number;
  averageWeight?: number; // promedio kilos
  averageCart?: number;   // promedio carros
}
export interface ProcessAverage {
  _id:                ID;
  state:              string;
  plantId:            string;
  turn:               string;
  client:             string;
  dId:                string;
  day:                string;
  __v:                number;
  averageTime:        number;
  averageTimeFreezed?: number;
  averageTimeFresh?:   number;
  createdAt:          AtedAt;
  efficiency:         number;
  freezedRate:        number;
  operations:         Operation;
  totalLogs:          number;
  updatedAt:          AtedAt;
}

export interface ID {
  $oid: string;
}

export interface AtedAt {
  $date: string;
}

export interface Operation {
  tunnels: {
    byProduct: {
      product:   string;
      totalDeshielos: number;
      totalCargas: number;
      promedio:   string | number;
    }[]
    tunnel:      string;
    general:     {
      totalDeshielos: number;
      totalCargas: number;
      promedio: number | string;
    }
  }[];
  generalByProduct: {
    totalDeshielos:  number;
    totalCargas:     number;
    promedio:        string | number;
    product:         string;
  }[];
  generalAllTunnelsTotals:  {
    totalDeshielos:  number;
    totalCargas:     number;
    promedio:        string | number;
  }
}

export enum Conservation {
  Congelado = "Congelado",
  Fresco = "Fresco",
}

export enum Product {
  Entero = "Entero",
  Filete = "Filete",
}

export enum Day {
  Jueves = "jueves",
}

export enum Turn {
  Noche = "noche",
}


export interface AverageTunnels {
  tunnel: string,
  logs: ProcessLogs[],
  averageWeightFilete: number,
  averageWeightEntero: number,
  averageCartsFilete: number,
  averageCartsEntero: number,
}

export interface ResultAverage {
  _id:          ID;
  totalLogs:    number;
  totalCarts?:  number;
  product:      string;
  tunnel:       string;
  average:      number;
  totalWeight?: number;
}

export interface ID {
  product: string;
  tunnel:  string;
}
