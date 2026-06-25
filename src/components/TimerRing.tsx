import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { theme } from '../theme/theme';

interface TimerRingProps {
  elapsed: number;   // seconds
  total: number;     // seconds
  size?: number;
}

const TimerRing: React.FC<TimerRingProps> = ({ elapsed, total, size = 220 }) => {
  const radius = (size - 24) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(elapsed / total, 1);
  const strokeDashoffset = circumference * (1 - progress);

  const remaining = Math.max(total - elapsed, 0);
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;

  const getColor = () => {
    if (progress < 0.7) return theme.colors.secondary;
    if (progress < 0.9) return theme.colors.warning;
    return theme.colors.danger;
  };

  const formatTime = (m: number, s: number) =>
    `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        {/* Background ring */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={theme.colors.border}
          strokeWidth={10}
          fill="none"
        />
        {/* Progress ring */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={getColor()}
          strokeWidth={10}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>

      <View style={styles.timeContainer}>
        <Text style={[styles.timeText, { color: getColor() }]}>
          {formatTime(mins, secs)}
        </Text>
        <Text style={styles.timeLabel}>remaining</Text>
        <Text style={styles.progressText}>
          {Math.round(progress * 100)}%
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: 2,
  },
  timeLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
    marginTop: 2,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  progressText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.xs,
  },
});

export default TimerRing;
