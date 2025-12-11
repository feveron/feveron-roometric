import React, { useState, useEffect } from "react";
import { View, Dimensions, Text, TouchableOpacity } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { useSensors } from "../../hooks/useSensors";
import Loader from "../Loader/Loader";
import ErrorLabel from "../ErrorLabel/ErrorLabel";
import Colors from "../../theme/colors";
import { ScrollView } from 'react-native';
import styles from "./LiveSensorChart.styles";

const screenWidth = Dimensions.get("window").width;

type Mode = "live" | "day" | "week";

const SensorChartRN = () => {
  const [mode, setMode] = useState<Mode>("live");
  const { history, loadHistory, loadingHistory, error } = useSensors();

  // Завантажуємо історію при зміні режиму
  useEffect(() => {
    loadHistory(mode);
  }, [mode, loadHistory]);

  if (loadingHistory) return <Loader />;
  if (error) return <ErrorLabel />;
  if (!history || history.length === 0)
    return (
      <Text style={{ textAlign: "center", marginTop: 20, color: Colors.white }}>
        Немає даних для графіка
      </Text>
    );

  // Форматуємо дані для графіка під обраний режим
  const formatData = () => {
    if (!history) return [];

    if (mode === "live") {
      // Останні 7 записів
      return history.slice(-7).map(r => ({
        name: new Date(r.timestamp).toLocaleTimeString("uk-UA", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        temperature: r.temperature,
        pressure: r.pressure,
        co2: r.co2,
      }));
    }

    if (mode === "day") {
      return history.map(r => ({
        name: `${(new Date(r.timestamp).getHours() ?? 0).toString().padStart(2, "0")}:00`,
        temperature: r.temperature,
        pressure: r.pressure,
        co2: r.co2,
      }));
    }

    if (mode === "week") {
      return history.map(r => ({
        name:
          r.timestamp ||
          new Date(r.timestamp).toLocaleDateString("uk-UA", {
            day: "2-digit",
            month: "2-digit",
          }),
        temperature: r.temperature,
        pressure: r.pressure,
        co2: r.co2,
      }));
    }

    return [];
  };

  const data = formatData();

  const chartConfig = {
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#ffffff",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
    labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
    style: { borderRadius: 16 },
    propsForDots: { r: "3", strokeWidth: "1" },
    fromZero: false,
  };

  const renderChart = (dataKey: "temperature" | "pressure" | "co2", color: string, label: string) => {
    return (
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontWeight: "bold", marginBottom: 6, color: Colors.white }}>{label}</Text>
        <LineChart
          data={{
            labels: data.map(d => d.name),
            datasets: [{ data: data.map(d => d[dataKey] ?? 0), color: (opacity = 1) => color, strokeWidth: 2 }],
          }}
          width={screenWidth - 32}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={{ borderRadius: 16 }}
        />
      </View>
    );
  };

  return (
    <View style={{ paddingHorizontal: 16 }}>
      {/* Кнопки режимів */}
      <View style={{ flexDirection: "row", justifyContent: "center", marginBottom: 12 }}>
        {(["live", "day", "week"] as Mode[]).map(m => (
          <TouchableOpacity
            key={m}
            onPress={() => setMode(m)}
            style={{
              marginHorizontal: 6,
              paddingVertical: 6,
              paddingHorizontal: 12,
              borderRadius: 6,
              backgroundColor: mode === m ? Colors.primary : "#555",
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>{m.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Графіки */}
      <ScrollView contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
        {renderChart("temperature", "rgba(255,165,0,1)", "Температура (°C)")}
        {renderChart("pressure", "rgba(130,202,157,1)", "Тиск (hPa)")}
        {renderChart("co2", "rgba(34,197,94,1)", "CO₂ (ppm)")}

        <Text style={{ fontSize: 12, color: "#888", textAlign: "center" }}>
            Записів: {history.length} | Режим: {mode}
        </Text>
      </ScrollView>
    </View>
  );
};

export default SensorChartRN;
