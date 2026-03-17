import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { colors, spacing, borderRadius } from '../utils/theme';

interface ProgressBarProps {
  label: string;
  current: number;
  target: number;
  fillColor?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  current,
  target,
  fillColor = colors.accent,
}) => {
  const percentage = Math.min(100, Math.round((current / target) * 100));
  const displayFillColor = current > target ? colors.danger : fillColor;

  return (
    <View style={styles.progressRow}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.percentage}>{percentage}%</Text>
      </View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${percentage}%`,
              backgroundColor: displayFillColor,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  progressRow: {
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: 11,
    color: colors.muted,
    fontWeight: '500',
  },
  percentage: {
    fontSize: 11,
    color: colors.muted,
    fontWeight: '500',
  },
  track: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  },
});
