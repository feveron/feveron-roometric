import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import Colors from '../../theme/colors';

type Props = {
  value: number;
  size?: number;
};

const CircularGradientProgress = ({ value, size = 200 }: Props) => {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (value / 100) * circumference;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={Colors.gradientHight}/>
            <Stop offset="50%" stopColor={Colors.gradientMedium} />
            <Stop offset="100%" stopColor={Colors.gradientLow} />
          </LinearGradient>
        </Defs>

        {/* Background circle */}
        <Circle
          cx={cx}
          cy={cy}
          r={radius}
          stroke={Colors.lightGrey}
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Gradient progress */}
        <Circle
          cx={cx}
          cy={cy}
          r={radius}
          stroke="url(#grad)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${progress}, ${circumference}`}
          strokeLinecap="round"
          fill="none"
          rotation="-90"
          origin={`${cx},${cy}`}
        />
      </Svg>

      {/* Centered text */}
      <View style={{ position: 'absolute', alignItems: 'center' }}>
        <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#fff' }}>{value}</Text>
        <Text style={{ fontSize: 16, color: '#fff' }}>Загальний стан</Text>
        <Text style={{ fontSize: 14, color: value > 85
        ? '#00ff88' // зелений
        : value > 60
        ? '#88ff00'
        : value > 45
        ? '#ffee00'
        : value > 25
        ? '#ff8800'
        : value > 10
        ? '#ff4400'
        : '#ff0000',}}>•{' '}
            {
            value > 85
            ? "Відмінно" 
            : value > 60 
            ? "Добре"    
            : value > 45
            ? "Помірно"
            : value > 25
            ? "Погано"
            : value > 10
            ? "Дуже погано"
            : value > 0
            ? "Критично"
            : "Ти вмер"
        }
      </Text>
      </View>
    </View>
  );
};

export default CircularGradientProgress;