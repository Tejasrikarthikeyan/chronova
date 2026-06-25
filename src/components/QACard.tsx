import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { QAItem } from '../context/PresentationContext';
import { theme } from '../theme/theme';

interface QACardProps {
  item: QAItem;
  index: number;
}

const QACard: React.FC<QACardProps> = ({ item, index }) => (
  <View style={[styles.card, index % 2 === 0 ? styles.cardAlt : null]}>
    <View style={styles.header}>
      <Text style={styles.question}>{item.question}</Text>
      <Text style={styles.difficulty}>{item.difficulty.toUpperCase()}</Text>
    </View>
    <Text style={styles.answer}>{item.answer}</Text>
    <View style={styles.metaRow}>
      <Text style={styles.metaLabel}>Category</Text>
      <Text style={styles.metaValue}>{item.category}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  cardAlt: {
    backgroundColor: theme.colors.surfaceAlt,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  question: {
    flex: 1,
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.bold,
    marginRight: theme.spacing.sm,
  },
  difficulty: {
    color: theme.colors.secondary,
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.bold,
  },
  answer: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
    lineHeight: 20,
    marginBottom: theme.spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaLabel: {
    color: theme.colors.textDim,
    fontSize: theme.fontSize.xs,
  },
  metaValue: {
    color: theme.colors.text,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
  },
});

export default QACard;
