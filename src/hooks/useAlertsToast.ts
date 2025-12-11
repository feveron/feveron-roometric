import { useEffect, useRef } from "react";
import Toast from "react-native-toast-message";
import { useAlerts } from "./useAlerts";
import { AlertData } from "../types";
import Sound from "react-native-sound";

export const useAlertsToast = () => {
  const { alerts, loadAlerts } = useAlerts();

  const lastAlertId = useRef<string | null>(null);
  const alertsRef = useRef<AlertData[]>([]);

  // Ініціалізуємо звук
  const alertSound = useRef(
    new Sound('alert.mp3', Sound.MAIN_BUNDLE, (error) => {
      if (error) console.log("Failed to load sound", error);
    })
  );

  // Постійно синхронізуємо актуальні alerts у ref
  useEffect(() => {
    alertsRef.current = alerts;
  }, [alerts]);

  // Перший старт: завантажуємо останні 2
  useEffect(() => {
    loadAlerts(2, 0);
  }, [loadAlerts]);

  // Періодичне оновлення (інтервал запускається лише один раз)
  useEffect(() => {
  const interval = setInterval(async () => {
    const success = await loadAlerts(1, 0);
    console.log("loadAlerts success:", success);
    if (!success) return;

    const latestAlert = alertsRef.current?.[0];
    console.log("latestAlert:", latestAlert);
    if (!latestAlert) return;

    if (latestAlert._id !== lastAlertId.current) {
      lastAlertId.current = latestAlert._id;

      // Відтворюємо звук
        alertSound.current.play();

      Toast.show({
        type: "error",
        text1: `Увага (${latestAlert.sensorType})!`,
        text2: `${latestAlert.message} — ${latestAlert.value}`,
      });
    }
    else {
      console.log("Alert ID same as lastAlertId, no Toast shown");
    }
  }, 2000);

  return () => clearInterval(interval);
}, [loadAlerts]);

};
