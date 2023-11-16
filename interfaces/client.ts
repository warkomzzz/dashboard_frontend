export interface Plant {
  _id: string;
  name: string;
  username: string;
  password: string;
  id: string;
}

export interface Client {
  plants: Plant[];
  _id: string;
  name: string;
  logoImageUrl: string;
  address: string;
  cellphone: number;
  users: any[];
}
