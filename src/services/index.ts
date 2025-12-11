// services/sensorService.ts
import axiosInstance from '../axios/axiosInstance';
import { SensorData } from '../types';

export const getLatestSensorData = () =>
  axiosInstance.get<SensorData>("/sensors/latest").then(r => r.data);

export const getSensorHistory = (mode: "live" | "day" | "week") =>
  axiosInstance.get<SensorData[]>(`/sensors?mode=${mode}`).then(r => r.data);

// export const getAlerts = (limit = 10, skip = 0) =>
//   axiosInstance.get<Alert[]>(`/alerts?limit=${limit}&skip=${skip}`).then(r => r.data);