import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

interface ScoreCardProps {
  label: string;
  score: number;
  icon?: string;
  size?: 'small' | 'large';
}

const ScoreCard: React.FC<ScoreCardProps> = ({ label, score, icon, size = 'small' }) => {
  const getScoreColor = (s: number) => {
    if (s >= 80) return theme.colors.success;
    if (s >= 60) return theme.colors.warning;
    return theme.colors.danger;
  };

  const color = getScoreColor(score);
  const isLarge = size === 'large';

  return (
    <View style={[styles.card, isLarge && styles.cardLarge]}>
      {icon && <Text style={styles.icon}>{icon}</Text>}
      <Text style={[styles.score, { color }, isLarge && styles.scoreLarge]}>
        {score}
      </Text>
      <Text style={styles.scoreLabel}>/ 100</Text>
      <Text style={[styles.label, isLarge && styles.labelLarge]}>{label}</Text>

      {/* Progress bar */}
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${score}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardLarge: {
    padding: theme.spacing.xl,
  },
  icon: {
    fontSize: 22,
    marginBottom: theme.spacing.xs,
  },
  score: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.extraBold,
  },
  scoreLarge: {
    fontSize: theme.fontSize.display,
  },
  scoreLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textMuted,
    marginTop: -2,
  },
  label: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
  labelLarge: {
    fontSize: theme.fontSize.md,
  },
  barBg: {
    width: '100%',
    height: 4,
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: 2,
    marginTop: theme.spacing.sm,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
  },
});

export default ScoreCard;
