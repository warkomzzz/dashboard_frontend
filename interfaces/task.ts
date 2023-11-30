export enum TaskPriority {
  Low = 'Bajo',
  Medium = 'Medio',
  High = 'Alto',
  Critic = 'Crítico',
}

export enum TaskType {
  Inspection = 'Inspección',
  Maintenance = 'Mantenimiento',
  Repair = 'Reparación',
  Installation = 'Instalación',
}

export enum TaskStatus {
  Open = 'Abierta',
  InProgress = 'En progreso',
  Paused = 'Pausada',
  Closed = 'Cerrada',
}

export interface TaskForm {
  _id?: string
  name: string
  workOrderId: string
  assetId: string
  description: string
  userId: string
  status: TaskStatus | ''
  priority: TaskPriority | ''
  type: TaskType | ''
  observation: string
}

export interface Task {
  _id:         string;
  name:        string;
  workOrderId: WorkOrderID;
  assetId:     ID;
  userId:      ID;
  clientId:    string;
  description: string;
  type:        string;
  status:      string;
  priority:    string;
  observation: string;
  createdAt:   string;
  updatedAt:   string;
  __v:         number;
}

export interface ID {
  _id:  string;
  name: string;
}

export interface WorkOrderID {
  _id:         string;
  orderNumber: string;
}


