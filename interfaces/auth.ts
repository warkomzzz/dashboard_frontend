import type { Client } from './client'

export interface Auth {
  token: string
  userData: UserData
}

export interface UserData {
  id: string
  role: string[]
  name: string
  plantId: string
  cellphone?: number
  hasIOT: boolean
  client: Client
  username: string
  hasStream?: boolean
  hasControl?: boolean
  isActive?: boolean
  hasERP?: boolean
  isShip?: boolean
  isDemo?: boolean
  hasML?: boolean
}

export interface UserForm {
  name: string
  username: string
  cellphone?: string
  password?: string
}

export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}
