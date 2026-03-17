import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { colors, spacing } from '../utils/theme';
import { formatDateLabel, todayKey, getPrevKey } from '../utils/storage';

interface DateTabsProps {
  currentDate: string;
  onDateChange: (date: string) => void;
  dates: string[];
}

export const DateTabs: React.FC<DateTabsProps> = ({ currentDate, onDateChange, dates }) => {
  const today = todayKey();

  const getTabLabel = (key: string): string => {
    if (key === today) return 'Bugün';
    if (key === getPrevKey(today, 1)) return 'Dün';
    return formatDateLabel(key);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {dates.map((date) => (
        <TouchableOpacity
          key={date}
          onPress={() => onDateChange(date)}
          style={[
            styles.tab,
            currentDate === date && styles.activeTab,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              currentDate === date && styles.activeTabText,
            ]}
          >
            {getTabLabel(date)}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  content: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  tabText: {
    fontSize: 11,
    color: colors.muted,
    fontWeight: '500',
  },
  activeTabText: {
    color: colors.bg,
    fontWeight: '600',
  },
});
