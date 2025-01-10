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
