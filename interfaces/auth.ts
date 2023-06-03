export interface Auth {
  token:    string;
  userData: UserData;
}

export interface UserData {
  _id:           string;
  recoveryToken: null;
  role:          string;
  name:          string;
  email:         string;
  cellphone:     number;
  clientId:      string;
  plantId:       string;
  clientName:    string;
  __v:           number;
}
