export interface SensorData {
  _id: string;
  temperature: number;
  humidity: number;
  pressure: number;
  co2: number;
  sound: number;
  light: number;
  status: number;
  timestamp: string;
  __v: number;
  comfortIndex: number;
}

export interface ChartSensorRecord {
  timestamp: string;
  temperature: number;
  humidity: number;
  co2?: number;
  pressure?: number;
}

export type AlertData = {
  _id: string;          
  sensorType: string;   
  message: string;
  value: number;
  timestamp: string;
  read?: boolean;       
};
