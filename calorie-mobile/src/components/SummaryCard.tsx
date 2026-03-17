import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { colors, spacing, borderRadius } from '../utils/theme';

interface SummaryCardProps {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ label, value, sub, color = colors.accent }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color }]}>{value}</Text>
      {sub && <Text style={styles.sub}>{sub}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius,
    padding: spacing.lg,
    flex: 1,
  },
  label: {
    fontSize: 10,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
    marginBottom: spacing.sm,
    fontWeight: '500',
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  sub: {
    fontSize: 10,
    color: colors.muted,
    marginTop: spacing.xs,
  },
});
