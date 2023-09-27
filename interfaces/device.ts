import { Client } from "./client";

export enum Font {
  TextLg = "text-lg",
}

export enum FontColor {
  A208F0 = "#a208f0",
  E14Dca = "#e14dca",
  F08A08 = "#f08a08",
  F0E208 = "#f0e208",
  The08F0C1 = "#08f0c1",
  The0A8Df0 = "#0a8df0",
}

export enum Icon {
  Bulb = "bulb",
  Circle = "circle",
  Ripple = "ripple",
  RulerMeasure = "ruler-measure",
  Temperature = "temperature",
  Wave = "wave",
  Wind = "wind",
  Windmill = "windmill",
}

export enum ArrayType {
  Alimentacion = "ALIMENTACION",
  Caudal = "CAUDAL",
  Multi = "MULTI",
  Nivel = "NIVEL",
  Potencia = "potencia",
  Presion = "PRESION",
  Temperatura = "TEMPERATURA",
  TypeNivel = "nivel",
}

export enum Unit {
  C = "°C",
  Empty = "%",
  HrsFunc = "Hrs Func",
  LS = "L/s",
  M = "m",
  Pa = "Pa",
  RPM = "RPM",
  UnitLS = "l/s",
}

export enum VariableType {
  Input = "input",
  Output = "output",
}

export enum WidgetEnum {
  Button = "button",
  Gauge = "gauge",
  Indicator = "indicator",
  Level = "level",
  Multinumberchart = "multinumberchart",
  Numberchart = "numberchart",
  Switch = "switch",
  Value = "value",
  Video = "video",
}

export enum ScreenType {
  Column = "column",
  Default = "default",
}


export interface ArrayElement {
  variableFullName: string;
  variable:         string;
  type?:            ArrayType;
  unit:             Unit;
  variableType:     VariableType;
  widget:           WidgetEnum;
  icon:             Icon;
  font:             Font;
  fontColor:        FontColor;
  variableSendFreq: string;
  yAxismin:         number;
  yAxismax:         number | string;
  width:            string;
  multi:            boolean;
}

export interface SelectedDevice {
  name:    string;
  dId:     string;
  plantId: string;
}

export interface WidgetElement {
  multi:             boolean;
  demo:              boolean;
  _id:               string;
  variableFullName:  string;
  variable:          string;
  variableType:      VariableType;
  variableSendFreq?: number;
  unit?:             Unit;
  widget:            WidgetEnum;
  icon?:             Icon;
  yAxismin?:         number;
  yAxismax?:         number;
  font?:             Font;
  fontColor?:        FontColor;
  selectedDevice?:   SelectedDevice;
  decimalPlaces?:    number;
  type?:             ArrayType;
  chartTimeAgo?:     number;
  width?:            string;
  array?:            ArrayElement[];
  messageOne?:       string;
  messageTwo?:       string;
  fontColorOne?:     FontColor;
  fontColorTwo?:     FontColor;
  textButtonOne?:    string;
  textButtonTwo?:    string;
  device?:           string;
}

export interface Screen {
  _id?:     string;
  name:    string;
  type:    ScreenType;
  widgets: WidgetElement[];
  value?:   string;
}

export interface Template {
  _id:         string;
  screens:     Screen[];
  name:        string;
  description: string;
  createdTime: number | string;
  __v:         number;
  createdAt:   string;
}

export interface Device {
  _id:         string;
  name:        string;
  dId:         string;
  plantId:     string;
  createdTime: number | string;
  password:    string;
  __v:         number;
  saverRule:   null;
  template:    Template;
  client:      Client;
}
