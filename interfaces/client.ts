import type { UserData } from './auth'

export interface Plant {
  id: string
  name: string
  mqttUser: string
  mqttPassword: string
}

export interface Client {
  id: string
  name: string
  address: string
  plants: Plant[]
  logoImageUrl: string
  users?: UserData[]
}
