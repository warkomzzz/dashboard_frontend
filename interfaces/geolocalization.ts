export interface Geolocalization {
  ip: IP
  city: City
  country: Country
  continent: Continent
  capitals: Capital[]
  languages: Capital[]
  tlds: string[]
  airport: Airport
  coordinates: Coordinates
  timezone: string
}

export interface Airport {
  iata: string
  name: string
  latitude: number
  longitude: number
}

export interface Capital {
  name: string
  alpha2: string
  alpha3: string
  numeric?: string
}

export interface City {
  name: string
  postalCode: null
  metroCode: null
  alpha2: string
  alpha3: string
  numeric: string
}

export interface Continent {
  name: string
}

export interface Coordinates {
  latitude: string
  longitude: string
}

export interface Country {
  name: string
  flag: string
  phones: string[]
  alpha2: string
  alpha3: string
  numeric: string
  currencies: Currency[]
  eeaMember: boolean
  euMember: boolean
}

export interface Currency {
  code: string
  digits: number
  numeric: string
  name: string
  symbol: string
}

export interface IP {
  address: string
  v4: string
  v6: string
}
