// hooks/useAlerts.ts
import React from "react";
import { AlertData } from "../types";
import axiosInstance from "../axios/axiosInstance";

export const useAlerts = () => {
  const [alerts, setAlerts] = React.useState<AlertData[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(false);

  const loadAlerts = React.useCallback(async (limit = 10, skip = 0) => {
  try {
    setLoading(true);
    console.log("Fetching alerts...");
    const response = await axiosInstance.get(`/alerts?limit=${limit}&skip=${skip}`);
    console.log("Alerts fetched:", response.data);
    setAlerts(response.data.alerts || []);  // ← Звернення до .alerts
    setError(false);
    return true;
  } catch (e: any) {
    console.log("Failed to fetch alerts:", e.message);
    setError(true);
    return false;
  } finally {
    setLoading(false);
  }
}, []);


  React.useEffect(() => {
    loadAlerts();
  }, [loadAlerts]);

  return {
    alerts,
    loading,
    error,
    loadAlerts,
  };
};
