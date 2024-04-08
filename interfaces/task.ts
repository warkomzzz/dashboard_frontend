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
  id?: string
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
  id: string;
  name: string;
  workOrderId: string;
  assetId: string;
  userId: string;
  clientId: string;
  description: string;
  type: string;
  status: string;
  priority: string;
  createdAt: Date;
  updatedAt: Date;
  observation: string;
}

export interface ID {
  _id: string
  name: string
}

export interface WorkOrderID {
  _id: string
  orderNumber: string
}
