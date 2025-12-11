import React from 'react';
import { View, Text, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './StateCard.styles';
import Colors from '../../theme/colors';

import {
  getSensorStatus,
  getRecommendation,
  getStatusConfig,
  getProgress,
} from '../../utils/sensorLogic';

type Props = {
  value: number;
  type: 'light' | 'co2' | 'sound' | 'temperature' | 'humidity' | 'pressure';
};

const StateCard = ({ value, type }: Props) => {
  const typeToTitle = {
    light: "Світло",
    co2: "CO₂",
    sound: "Шум",
    temperature: "Температура",
    humidity: "Вологість",
    pressure: "Тиск",
  } as const;

  const sensorMap = {
    light: require('../../assets/icons/sunIcon.png'),
    co2: require('../../assets/icons/airIcon.png'),
    sound: require('../../assets/icons/noiseIcon.png'),
    temperature: require('../../assets/icons/termometrIcon.png'),
    humidity: require('../../assets/icons/humidityIcon.png'),
    pressure: require('../../assets/icons/pressureIcon.png'),
  } as const;

  const title = typeToTitle[type];

  const status = getSensorStatus(title, value);
  const recommendation = getRecommendation(title, value);
  const { label, color } = getStatusConfig(status);

  // Мінімальні та максимальні значення для сенсорів
  const sensorRanges: Record<typeof type, [number, number]> = {
    light: [0, 100],
    humidity: [0, 100],
    co2: [400, 1500],
    sound: [0, 120],
    temperature: [10, 30],
    pressure: [950, 1050],
  };

  const sensorUnits: Record<typeof type, string> = {
    light: '%',
    humidity: '%',
    co2: 'ppm',
    sound: 'dB',
    temperature: '°C',
    pressure: 'hPa',
  };

  const [min, max] = sensorRanges[type];
  const progress = getProgress(value, min, max);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.bgblock}>
          <Image source={sensorMap[type]} />
        </View>

        <View style={styles.wrapper}>
          <Text style={styles.label}>{title}</Text>
          <Text style={styles.level}>{recommendation}</Text>
        </View>
        <Text style={[styles.level, { color }]}>{label}</Text>
        <View style={styles.percentContainer}>
          <Text style={styles.percentNumber}>{value}</Text>
          <Text style={styles.percentUnit}>{sensorUnits[type]}</Text>
        </View>

      </View>

      <View style={styles.barBackground}>
        <LinearGradient
          colors={[Colors.gradientLow, Colors.gradientMedium, Colors.gradientHight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientFill}
        />
        <View style={[styles.barMask, { width: `${100 - progress}%` }]} />
      </View>
    </View>
  );
};

export default React.memo(StateCard);
