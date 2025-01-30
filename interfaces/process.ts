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
  operations:         Operation[];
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
  product:      string;
  conservation: null;
  average:      string;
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
  resultAverageWeight: ResultAverage[];
  resultAverageCart:   ResultAverage[];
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
