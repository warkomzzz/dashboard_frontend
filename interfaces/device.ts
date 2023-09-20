/* eslint-disable no-use-before-define */

import { Client } from './client';

export interface Device {
  _id: string;
  createdTime: string;
  name: string;
  dId: string;
  password: string;
  plantId: string;
  client: Client;
  __v: number;
  template: Template;
}

export interface Template {
  _id: string;
  widgets: Widget[];
  name: string;
  description: string;
  createdTime: string;
  __v: number;
}

export interface Widget {
  selectedDevice: SelectedDevice;
  variableFullName: string;
  variable: string;
  variableType: string;
  variableSendFreq: string;
  unit: string;
  decimalPlaces: number;
  widget: string;
  icon: string;
  chartTimeAgo: number;
  demo: boolean;
  yAxismax: number;
  yAxismin: number;
  font: string;
  fontColor: string;
  width: string;
  multi?: boolean;
  array?: object[];
}

export interface SelectedDevice {
  name: string;
  dId: string;
}
