// hooks/useSensors.ts
import React from "react";
import { getLatestSensorData, getSensorHistory } from '../services/index';
import { SensorData } from "../types";

export const useSensors = () => {
  const [latest, setLatest] = React.useState<SensorData | null >(null);
  const [history, setHistory] = React.useState<SensorData[]>([]);
  const [loadingLatest, setLoadingLatest] = React.useState(false);
  const [loadingHistory, setLoadingHistory] = React.useState(false);
  const [error, setError] = React.useState<boolean>(false);

  const loadLatest = React.useCallback(async () => {
    try {
      setLoadingLatest(true);
      const data = await getLatestSensorData();
      setLatest(data);
      setError(false);
      return true;          
    } catch (e: any) {
        console.log("Backend offline:", e.message);
        setError(true);
        return false;
    } finally {
      setLoadingLatest(false);
    }
  }, []);

  const loadHistory = React.useCallback(async (mode: "live" | "day" | "week") => {
  try {
    setLoadingHistory(true);
    const data = await getSensorHistory(mode);
    console.log("Raw history data:", data);
    const cleaned = data.map(rec => ({
      timestamp: rec.timestamp,
      temperature: rec.temperature,
      humidity: rec.humidity,
      co2: rec.co2,
      pressure: rec.pressure,
    }));

    setHistory(cleaned as any);
    setError(false);
    return true;      
  } catch (e: any) {
      console.log("Backend offline:", e.message);
      setError(true);
      return false;
  } finally {
    setLoadingHistory(false);
  }
}, []);


  React.useEffect(() => {
    loadLatest();
  }, [loadLatest]);

  return {
    latest,
    history,
    loadingLatest,
    loadingHistory,
    loadLatest,
    loadHistory,
    error,
  };
};